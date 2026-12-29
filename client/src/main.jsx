import { createRoot } from 'react-dom/client';
import { useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import './style.css';

// sessionStorage lets you log in as a different user in each browser tab
const saved = () => { try { return JSON.parse(sessionStorage.getItem('chat')); } catch { return null; } };

async function api(url, token, body) {
  const res = await fetch('/api' + url, {
    method: body ? 'POST' : 'GET',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: body && JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Server not reachable');
  return data;
}

function Login({ onLogin }) {
  const [isNew, setNew] = useState(false);
  const [f, setF] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const submit = async (e) => {
    e.preventDefault();
    try { onLogin(await api(`/auth/${isNew ? 'register' : 'login'}`, '', f)); }
    catch (err) { setError(err.message); }
  };
  const input = (k, type) => <input required type={type} placeholder={k} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} />;
  return (
    <form className="box" onSubmit={submit}>
      <h2>{isNew ? 'Register' : 'Login'}</h2>
      {isNew && input('name', 'text')}{input('email', 'email')}{input('password', 'password')}
      {error && <p className="error">{error}</p>}
      <button>{isNew ? 'Create account' : 'Login'}</button>
      <a onClick={() => setNew(!isNew)}>{isNew ? 'I already have an account' : 'Create a new account'}</a>
    </form>
  );
}

function ChatApp({ token, user, onLogout }) {
  const [socket, setSocket] = useState(null);
  const [users, setUsers] = useState([]);
  const [chats, setChats] = useState([]);
  const [online, setOnline] = useState([]);
  const [active, setActive] = useState(null);
  const [messages, setMessages] = useState([]);
  const [typing, setTyping] = useState({});
  const [text, setText] = useState('');
  const [picked, setPicked] = useState([]);
  const [group, setGroup] = useState('');
  const [error, setError] = useState('');
  const activeRef = useRef(null);
  const timer = useRef(null);
  const end = useRef(null);

  const refresh = () => Promise.all([api('/users', token), api('/chats', token)])
    .then(([u, c]) => { setUsers(u); setChats(c); })
    .catch((e) => setError(e.message));

  useEffect(() => {
    const s = io({ auth: { token } });
    s.on('connect', refresh);
    s.on('connect_error', (e) => (e.message === 'unauthorized' ? onLogout() : setError('Connecting...')));
    s.on('online', (ids) => { setOnline(ids); api('/users', token).then(setUsers).catch(() => {}); });
    s.on('chats:changed', refresh);
    s.on('message', (m) => {
      if (m.chat === activeRef.current) {
        setMessages((list) => [...list, m]);
        if (m.sender._id !== user.id) s.emit('read', { chatId: m.chat });
      }
      refresh();
    });
    s.on('typing', (t) => setTyping((x) => ({ ...x, [t.chatId + t.userId]: t.typing ? t : null })));
    s.on('read', ({ chatId, userId }) => chatId === activeRef.current &&
      setMessages((list) => list.map((m) => (m.readBy.includes(userId) ? m : { ...m, readBy: [...m.readBy, userId] }))));
    setSocket(s);
    return () => s.disconnect();
  }, [token]);

  useEffect(() => { end.current?.scrollIntoView(); }, [messages]);

  const open = async (chatId) => {
    activeRef.current = chatId;
    setActive(chatId); setMessages([]); setText('');
    try {
      const list = await api(`/chats/${chatId}/messages`, token);
      if (activeRef.current !== chatId) return;
      setMessages(list);
      socket.emit('read', { chatId });
    } catch (e) { setError(e.message); }
  };
  const create = async (members, isGroup) => {
    try {
      const chat = await api('/chats', token, { members, isGroup, name: group });
      setPicked([]); setGroup(''); setError('');
      await refresh(); open(chat._id);
    } catch (e) { setError(e.message); }
  };
  const sendTyping = (value) => socket.emit('typing', { chatId: active, name: user.name, typing: value });
  const type = (e) => {
    setText(e.target.value);
    sendTyping(true);
    clearTimeout(timer.current);
    const chatId = active;
    timer.current = setTimeout(() => socket.emit('typing', { chatId, name: user.name, typing: false }), 1200);
  };
  const send = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    socket.emit('message', { chatId: active, text }, (r) => r?.error && setError(r.error));
    sendTyping(false); setText('');
  };

  const other = (c) => c.members.find((m) => m._id !== user.id);
  const title = (c) => (c.isGroup ? c.name : other(c)?.name);
  const chat = chats.find((c) => c._id === active);
  const typers = Object.values(typing).filter((t) => t && t.chatId === active).map((t) => t.name);

  return (
    <div className="app">
      <aside>
        <div className="head"><b>{user.name}</b><button onClick={onLogout}>Logout</button></div>
        <h4>Chats</h4>
        {chats.map((c) => (
          <div key={c._id} className={c._id === active ? 'item on' : 'item'} onClick={() => open(c._id)}>
            {title(c)} {!c.isGroup && online.includes(other(c)?._id) && <span className="dot" />}
          </div>
        ))}
        <h4>People (click a name to chat)</h4>
        {users.map((u) => (
          <div key={u._id} className="item">
            <input type="checkbox" checked={picked.includes(u._id)}
              onChange={() => setPicked(picked.includes(u._id) ? picked.filter((x) => x !== u._id) : [...picked, u._id])} />
            <span onClick={() => create([u._id], false)}>{u.name} {online.includes(u._id) && <span className="dot" />}</span>
          </div>
        ))}
        <input placeholder="Group name" value={group} onChange={(e) => setGroup(e.target.value)} />
        <button disabled={!picked.length || !group.trim()} onClick={() => create(picked, true)}>Create group</button>
        {error && <p className="error">{error}</p>}
      </aside>
      <section>
        {!chat ? <p className="empty">Select a chat</p> : (
          <>
            <div className="head">
              <b>{title(chat)}</b>
              <small>{chat.isGroup ? chat.members.map((m) => m.name).join(', ') : online.includes(other(chat)?._id) ? 'Online' : 'Offline'}</small>
            </div>
            <div className="messages">
              {messages.map((m) => {
                const mine = m.sender._id === user.id;
                const seen = chat.members.every((x) => m.readBy.includes(x._id));
                return (
                  <div key={m._id} className={mine ? 'msg mine' : 'msg'}>
                    {chat.isGroup && !mine && <small>{m.sender.name}</small>}
                    <div>{m.text}</div>
                    <small>{new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} {mine && (seen ? '✓✓ Seen' : '✓ Sent')}</small>
                  </div>
                );
              })}
              <div ref={end} />
            </div>
            <i className="typing">{typers.length ? `${typers.join(', ')} typing...` : ''}</i>
            <form onSubmit={send}><input value={text} onChange={type} placeholder="Type a message" maxLength={2000} /><button>Send</button></form>
          </>
        )}
      </section>
    </div>
  );
}

function Root() {
  const [data, setData] = useState(saved);
  const set = (d) => { d ? sessionStorage.setItem('chat', JSON.stringify(d)) : sessionStorage.removeItem('chat'); setData(d); };
  return data ? <ChatApp {...data} onLogout={() => set(null)} /> : <Login onLogin={set} />;
}

createRoot(document.getElementById('root')).render(<Root />);
