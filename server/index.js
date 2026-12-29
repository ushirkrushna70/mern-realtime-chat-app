import 'dotenv/config';
import http from 'http';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { Server } from 'socket.io';

const { Schema, model } = mongoose;
const id = { type: Schema.Types.ObjectId, ref: 'User' };
const User = model('User', new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
}));
const Chat = model('Chat', new Schema({ name: String, isGroup: Boolean, members: [id] }, { timestamps: true }));
const Message = model('Message', new Schema({
  chat: { type: Schema.Types.ObjectId, ref: 'Chat', index: true },
  sender: id,
  text: { type: String, required: true, maxlength: 2000 },
  readBy: [id],
}, { timestamps: true }));

const app = express();
app.use(cors(), express.json());
const server = http.createServer(app);
const io = new Server(server);

const h = (fn) => (req, res, next) => fn(req, res, next).catch(next);
const fail = (res, code, message) => res.status(code).json({ message });
const session = (u) => ({ token: jwt.sign({ id: u._id }, process.env.JWT_SECRET, { expiresIn: '7d' }), user: { id: u._id, name: u.name } });
const auth = (req, res, next) => {
  try {
    req.userId = jwt.verify(req.headers.authorization?.split(' ')[1], process.env.JWT_SECRET).id;
    next();
  } catch { fail(res, 401, 'Please log in again'); }
};

app.post('/api/auth/register', h(async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password || password.length < 6) return fail(res, 400, 'Name, email and 6+ character password required');
  if (await User.findOne({ email: String(email).toLowerCase() })) return fail(res, 409, 'Email already registered');
  res.status(201).json(session(await User.create({ name, email, password: await bcrypt.hash(password, 10) })));
}));
app.post('/api/auth/login', h(async (req, res) => {
  const u = await User.findOne({ email: String(req.body.email).toLowerCase() });
  if (!u || !(await bcrypt.compare(String(req.body.password), u.password))) return fail(res, 401, 'Wrong email or password');
  res.json(session(u));
}));
app.get('/api/users', auth, h(async (req, res) => res.json(await User.find({ _id: { $ne: req.userId } }, 'name'))));
app.get('/api/chats', auth, h(async (req, res) =>
  res.json(await Chat.find({ members: req.userId }).populate('members', 'name').sort({ updatedAt: -1 }))));
app.post('/api/chats', auth, h(async (req, res) => {
  const others = [...new Set(req.body.members || [])].filter((m) => m !== req.userId);
  const isGroup = Boolean(req.body.isGroup);
  if (!others.length || (!isGroup && others.length !== 1)) return fail(res, 400, 'Select members');
  if (isGroup && !req.body.name?.trim()) return fail(res, 400, 'Group name required');
  const members = [req.userId, ...others];
  let chat = !isGroup && (await Chat.findOne({ isGroup: false, members: { $all: members } }));
  if (!chat) chat = await Chat.create({ isGroup, name: req.body.name, members });
  members.forEach((m) => io.to(m).socketsJoin(String(chat._id)));
  io.to(String(chat._id)).emit('chats:changed');
  res.status(201).json(await chat.populate('members', 'name'));
}));
app.get('/api/chats/:id/messages', auth, h(async (req, res) => {
  if (!(await Chat.exists({ _id: req.params.id, members: req.userId }))) return fail(res, 403, 'Not a member');
  const list = await Message.find({ chat: req.params.id }).sort({ createdAt: -1 }).limit(100).populate('sender', 'name');
  res.json(list.reverse());
}));
app.use((err, req, res, next) => fail(res, ['CastError', 'ValidationError'].includes(err.name) ? 400 : 500, err.message));

io.use((socket, next) => {
  try {
    socket.userId = jwt.verify(socket.handshake.auth.token, process.env.JWT_SECRET).id;
    next();
  } catch { next(new Error('unauthorized')); }
});

const online = new Map(); // userId -> number of open tabs
const sendOnline = () => io.emit('online', [...online.keys()]);
const isMember = (chatId, userId) => mongoose.isValidObjectId(chatId) && Chat.exists({ _id: chatId, members: userId });

io.on('connection', (socket) => {
  const me = socket.userId;
  // Handlers are attached before any await so that no early event is lost
  socket.on('message', async ({ chatId, text } = {}, ack) => {
    try {
      if (!String(text || '').trim() || !(await isMember(chatId, me))) return ack?.({ error: 'Not allowed' });
      let msg = await Message.create({ chat: chatId, sender: me, text: String(text).trim(), readBy: [me] });
      msg = await msg.populate('sender', 'name');
      await Chat.updateOne({ _id: chatId }, { updatedAt: new Date() });
      io.to(chatId).emit('message', msg);
      ack?.({ ok: true });
    } catch (e) { ack?.({ error: e.message }); }
  });
  socket.on('typing', async ({ chatId, name, typing } = {}) => {
    if (await isMember(chatId, me)) socket.to(chatId).emit('typing', { chatId, userId: me, name, typing });
  });
  socket.on('read', async ({ chatId } = {}) => {
    if (!(await isMember(chatId, me))) return;
    await Message.updateMany({ chat: chatId, readBy: { $ne: me } }, { $addToSet: { readBy: me } });
    io.to(chatId).emit('read', { chatId, userId: me });
  });
  socket.on('disconnect', () => {
    const n = online.get(me) - 1;
    n ? online.set(me, n) : online.delete(me);
    sendOnline();
  });

  socket.join(me);
  online.set(me, (online.get(me) || 0) + 1);
  sendOnline();
  Chat.find({ members: me }, '_id')
    .then((chats) => chats.forEach((c) => socket.join(String(c._id))))
    .catch((e) => console.error(e.message));
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => server.listen(process.env.PORT, () => console.log(`API on http://localhost:${process.env.PORT}`)))
  .catch((e) => { console.error('MongoDB connection failed:', e.message); process.exit(1); });
