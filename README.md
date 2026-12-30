<<<<<<< HEAD
# chat-app

## Lagnare software
- Node.js 20 kiva navin
- MongoDB Community Server (local, chalu asava) kiva MongoDB Atlas

## Run kase karayche (ya folder madhe terminal ughda)
    npm run install-all

    npm run dev
Browser: http://localhost:5174

Atlas vapraycha asel tar server/.env madhla MONGO_URI badla.
server/.env madhla JWT_SECRET badlun swatacha lamb random text taka.

Test: don browser tabs ughda ani don vegle users register kara.

## Features
JWT + bcrypt login, one-to-one ani group chat, online status, typing indicator, seen status, MongoDB madhe history (shevatche 100 messages).
=======
# Chat App – Real-Time Messaging Application

A full-stack real-time messaging application built using the MERN stack. Chat App enables users to communicate through one-to-one conversations and group chats with real-time messaging, online presence, typing indicators, and message read receipts.

## Technology Stack

- **Frontend:** React 18
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Authentication:** JWT (JSON Web Tokens)
- **Password Encryption:** BCrypt
- **Real-Time Communication:** Socket.IO
- **Frontend Build Tool:** Vite
- **Package Manager:** npm

## Key Features

### Authentication and Security
- User Registration
- Secure User Login
- JWT-Based Authentication
- Password Hashing using BCrypt
- Protected API Endpoints
- Secure Session Token Validation

### Real-Time Messaging
- One-to-One Private Chat
- Group Chat Functionality
- Instant Message Delivery
- Persistent Message Storage
- Message History Retrieval
- Latest 100 Messages per Conversation

### Real-Time User Interaction
- Online and Offline User Status
- Real-Time Typing Indicators
- Message Seen Status
- Multiple User Conversations
- Real-Time Chat Updates

### Database Management
- MongoDB Integration using Mongoose
- User Management
- Chat and Group Management
- Message Storage
- Read Receipt Tracking
- Database Persistence

## Prerequisites

Make sure the following software is installed:

- Node.js 20 or later
- npm (Node Package Manager)
- MongoDB Community Server (running locally) or MongoDB Atlas

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY_NAME.git
cd YOUR_REPOSITORY_NAME
```

### 2. Install Project Dependencies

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

- For local development, make sure MongoDB Community Server is running.
- For cloud database hosting, configure your MongoDB Atlas connection string in `MONGO_URI`.

**JWT Configuration:**

Generate a strong, long, random secret and assign it to `JWT_SECRET`.

Never expose your environment variables or database credentials publicly.

### 4. Start the Application

From the project root directory, run:

```bash
npm run dev
```

This command starts both the backend server and frontend development server concurrently.

### 5. Open the Application

Open your browser and navigate to:

http://localhost:5174

The backend API runs at:

http://localhost:5001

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

The backend provides API endpoints for:

- User Registration
- User Authentication
- Fetching Users
- Creating Private and Group Chats
- Retrieving Chat History
- Real-Time Message Communication
- Typing Status Updates
- Message Read Receipts

## Real-Time Communication

Socket.IO is used to provide real-time communication between connected users.

The application supports:

- Instant message broadcasting
- Real-time online presence updates
- Typing event notifications
- Message read receipt updates
- Group conversation communication

## Security Best Practices

Before deploying the application:

1. Use a strong JWT secret.
2. Never commit the `.env` file to GitHub.
3. Keep MongoDB credentials private.
4. Use HTTPS in production.
5. Configure appropriate CORS settings.
6. Protect all sensitive API endpoints.
7. Use secure production environment variables.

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
>>>>>>> bcb377c3d4ed99886afdf80f831927df5d34245c
