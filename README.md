# Chat App – Real-Time Messaging Application

A full-stack real-time messaging application built using the MERN stack. Chat App enables users to communicate through one-to-one conversations and group chats with real-time messaging, online presence, typing indicators, and message read receipts.

## Technology Stack

- **Frontend:** React 18
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Authentication:** JWT (JSON Web Tokens)
- **Password Encryption:** bcrypt
- **Real-Time Communication:** Socket.IO
- **Frontend Build Tool:** Vite
- **Package Manager:** npm

## Key Features

### 1. Authentication and Security
- User Registration and Login
- JWT-Based Authentication
- Secure Password Hashing using bcrypt
- Protected API Endpoints
- Token-Based Session Validation

### 2. Real-Time Messaging
- One-to-One Private Chat
- Group Chat Functionality
- Instant Message Delivery
- Persistent Message Storage
- Message History Retrieval
- Latest 100 Messages per Conversation

### 3. Real-Time User Interaction
- Online and Offline User Status
- Real-Time Typing Indicators
- Message Seen Status
- Multiple User Conversations
- Live Chat Updates

### 4. Database Management
- MongoDB Integration using Mongoose
- User Management
- Chat and Group Management
- Message Storage
- Read Receipt Tracking
- Persistent Database Storage

## Prerequisites

Make sure the following software is installed:

- Node.js 20 or later
- npm (Node Package Manager)
- MongoDB Community Server (running locally) or MongoDB Atlas

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/ushirkrushna70/mern-realtime-chat-app.git
cd mern-realtime-chat-app
```

### 2. Install Dependencies

Open the terminal in the project root directory and execute:

```bash
npm run install-all
```

This command installs the dependencies for the root project, backend server, and frontend client.

### 3. Configure Environment Variables

Navigate to the `server` directory and create a `.env` file using `.env.example` as a reference.

Configure the following variables:

```env
PORT=5001
MONGO_URI=mongodb://127.0.0.1:27017/chatdb
JWT_SECRET=your_long_random_secret
```

**MongoDB Configuration:**
- For local development, ensure MongoDB Community Server is running.
- For cloud database hosting, configure your MongoDB Atlas connection string in `MONGO_URI`.

**JWT Configuration:**
- Generate a strong, long, random secret.
- Assign it to `JWT_SECRET`.
- Never expose environment variables or database credentials publicly.

### 4. Start the Application

From the project root directory, run:

```bash
npm run dev
```

This command starts both the backend and frontend development servers concurrently.

### 5. Open the Application

Open your browser and navigate to:

**Frontend:** http://localhost:5174

**Backend API:** http://localhost:5001

## Testing the Application

Follow these steps to test real-time messaging:

1. Open the application in two separate browser tabs.
2. Register two different user accounts.
3. Log in using both accounts.
4. Start a one-to-one conversation.
5. Send messages between the two users.
6. Verify real-time message delivery.
7. Test online and offline status.
8. Verify typing indicators.
9. Check message seen status.
10. Create a group conversation and test group messaging.

## API Functionality

The backend provides API functionality for:

- User Registration
- User Authentication
- Fetching Users
- Creating Private and Group Chats
- Retrieving Chat History
- Real-Time Message Communication
- Typing Status Updates
- Message Read Receipts

## Real-Time Communication

Socket.IO powers the application's real-time communication system.

The application supports:

- Instant Message Broadcasting
- Real-Time Online Presence Updates
- Typing Event Notifications
- Message Read Receipt Updates
- Group Conversation Communication

## Security Best Practices

Before deploying the application:

1. Use a strong JWT secret.
2. Never commit the `.env` file to GitHub.
3. Keep MongoDB credentials private.
4. Use HTTPS in production.
5. Configure appropriate CORS settings.
6. Protect all sensitive API endpoints.
7. Configure production environment variables securely.

## Project Structure

```text
chat-app/
├── client/
│   ├── src/
│   │   ├── main.jsx
│   │   └── style.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── index.js
│   ├── .env.example
│   └── package.json
│
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Available Scripts

**Install all dependencies:**

```bash
npm run install-all
```

**Start frontend and backend:**

```bash
npm run dev
```

**Start backend independently:**

```bash
cd server
npm run dev
```

**Start frontend independently:**

```bash
cd client
npm run dev
```

**Create frontend production build:**

```bash
cd client
npm run build
```

## Author

**Ushir Krushna**

## License

This project is developed for educational, learning, and portfolio purposes.
