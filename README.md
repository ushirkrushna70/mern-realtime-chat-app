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
