# Real-Time Chat Application

A high-performance real-time chat application built with React, Vite, Node.js, Express, Socket.io, and SQLite.

---

## Features

- **Username Login**: Simple dummy authentication stored in `localStorage`.
- **Real-Time Messaging**: Instant bi-directional messaging powered by Socket.io.
- **Message Persistence**: All chat messages are stored permanently in local SQLite database (`backend/data/chat.db`).
- **REST APIs**: Endpoints to fetch history (`GET /api/messages`) and submit messages (`POST /api/messages`).
- **Live User Tracking**: Real-time connected user counter and active user list broadcasted via `user_online` and `user_offline` events.
- **Typing Indicator**: Real-time typing status notifications ("User is typing...").
- **Deduplication Safeguards**: Prevents duplicate message rendering on both sender and receiver clients.
- **Responsive Modern UI**: Sleek chat bubbles with right-side alignment for currentUser and left-side for incoming messages, auto-scroll to latest message, loading, and error states.

---

## Technology Stack

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite
- **Language**: JavaScript (ES Modules)
- **HTTP Client**: Axios
- **Real-time Client**: `socket.io-client`
- **Routing**: React Router DOM v6

### Backend
- **Runtime**: Node.js
- **Framework**: Express
- **Real-time Engine**: Socket.io
- **Database**: SQLite (`better-sqlite3`)
- **Environment Management**: dotenv
- **CORS Management**: cors

### Database
- **Storage**: SQLite Database file (`backend/data/chat.db`)


---

## Project Structure

```
real-time-chat-application/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js          # MongoDB Mongoose connection
│   │   ├── controllers/
│   │   │   └── messageController.js # REST API request handlers
│   │   ├── middleware/
│   │   │   └── errorHandler.js     # Express error handling middleware
│   │   ├── models/
│   │   │   └── Message.js          # Mongoose Message schema
│   │   ├── routes/
│   │   │   └── messageRoutes.js    # Express routes for /api/messages
│   │   ├── services/
│   │   │   └── messageService.js   # Database queries & formatting
│   │   ├── sockets/
│   │   │   └── chatSocket.js       # Socket.io event handlers
│   │   ├── app.js                   # Express app setup and middleware
│   │   └── server.js                # HTTP server & Socket.io initialization
│   ├── .env                         # Backend environment variables
│   ├── .env.example                 # Template for environment variables
│   ├── .gitignore                   # Backend git ignore rules
│   └── package.json                 # Backend dependencies & scripts
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ChatHeader.jsx       # Header bar with user info & status
│   │   │   ├── MessageBubble.jsx    # Individual message bubble component
│   │   │   ├── MessageInput.jsx     # Input form with typing detection
│   │   │   ├── MessageList.jsx      # Message history container
│   │   │   └── TypingIndicator.jsx  # Typing indicator overlay
│   │   ├── hooks/
│   │   │   └── useSocket.js         # Socket connection custom hook
│   │   ├── pages/
│   │   │   ├── Chat.jsx             # Main chat room page
│   │   │   └── Login.jsx            # Username entry page
│   │   ├── services/
│   │   │   ├── api.js               # Axios REST API services
│   │   │   └── socket.js            # Socket.io client instance
│   │   ├── styles/
│   │   │   └── global.css           # Application design system
│   │   ├── App.jsx                  # Main router setup
│   │   └── main.jsx                 # React root renderer
│   ├── index.html                   # HTML template
│   ├── package.json                 # Frontend dependencies & scripts
│   └── vite.config.js               # Vite configuration
├── README.md                        # Documentation
└── .gitignore                       # Root git ignore rules
```

---

## Prerequisites

- **Node.js**: `v18.0.0` or higher
- **npm**: `v9.0.0` or higher
- **MongoDB Atlas**: Account and active cluster connection string

---

## Environment Variables

### Backend (`backend/.env`)

Create a `backend/.env` file with the following variables:

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/<database>?retryWrites=true&w=majority
CLIENT_URL=http://localhost:5173
```

> **Security Note**: Never commit `backend/.env` or expose your real MongoDB credentials. `backend/.env.example` contains placeholders only.

---

## MongoDB Atlas Setup

1. Log in to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Create a Database Deployment (Cluster).
3. Under **Database Access**, create a user with read/write permissions to your database.
4. Under **Network Access**, add your IP address (or `0.0.0.0/0` for development access).
5. Click **Connect** -> **Drivers** to get your MongoDB connection string.
6. Paste the connection string as `MONGO_URI` in `backend/.env`, replacing `<username>`, `<password>`, `<cluster-url>`, and `<database>` with your actual credentials.

---

## Installation & Setup

### 1. Backend Setup

```bash
cd backend
npm install
```

### 2. Frontend Setup

```bash
cd frontend
npm install
```

---

## How to Run

### 1. Start Backend Server

```bash
cd backend
npm run dev
```

Expected terminal output:
```text
MongoDB connected successfully
Server running on port 5000
```

### 2. Start Frontend App

In a separate terminal:

```bash
cd frontend
npm run dev
```

Expected terminal output:
```text
  VITE v5.4.x  ready in ... ms

  ➜  Local:   http://localhost:5173/
```

Open `http://localhost:5173` in your browser.

---

## REST API Documentation

### GET `/api/messages`
Retrieves chat history from MongoDB sorted chronologically by creation time.

- **Method**: `GET`
- **URL**: `http://localhost:5000/api/messages`
- **Response**: `200 OK`
```json
[
  {
    "_id": "66bc8d1f2a4b8c0012345678",
    "id": "66bc8d1f2a4b8c0012345678",
    "username": "Vijay",
    "message": "Hello Rahul!",
    "createdAt": "2026-08-11T18:00:00.000Z"
  }
]
```

### POST `/api/messages`
Saves a new chat message to MongoDB.

- **Method**: `POST`
- **URL**: `http://localhost:5000/api/messages`
- **Header**: `Content-Type: application/json`
- **Request Body**:
```json
{
  "username": "Vijay",
  "message": "Hello Rahul!"
}
```
- **Response**: `201 Created`
```json
{
  "_id": "66bc8d1f2a4b8c0012345678",
  "id": "66bc8d1f2a4b8c0012345678",
  "username": "Vijay",
  "message": "Hello Rahul!",
  "createdAt": "2026-08-11T18:00:00.000Z"
}
```
- **Error Response (`400 Bad Request`)**:
```json
{
  "error": "Username and message are required."
}
```

---

## Socket.io Architecture & Events

The application uses Socket.io over an HTTP server (`http.Server`) created with Express.

```
Client A (Vijay) ──[ send_message ]──> Node.js Backend ──[ save ]──> MongoDB Atlas
                                            │
                                  [ receive_message ]
                                            │
                   ┌────────────────────────┴────────────────────────┐
                   ▼                                                 ▼
          Client A (Vijay)                                   Client B (Rahul)
    (Renders message immediately)                      (Renders message immediately)
```

### Socket.io Events Summary

| Event | Direction | Description | Payload |
|---|---|---|---|
| `connection` | Client -> Server | Established on initial Socket connection | N/A |
| `join_chat` | Client -> Server | Registers user session and adds to online map | `username` (string) |
| `send_message` | Client -> Server | Sends message to server for persistence and broadcast | `{ username, message }` |
| `receive_message` | Server -> All Clients | Broadcasts saved message object from database | `{ id, _id, username, message, createdAt }` |
| `user_online` | Server -> All Clients | Notifies clients of new active connection & online count | `{ username, onlineCount, users }` |
| `user_offline` | Server -> All Clients | Notifies clients of disconnected user & online count | `{ username, onlineCount, users }` |
| `typing_start` | Client -> Server -> Others | Broadcasts typing start notification | `{ username }` |
| `typing_stop` | Client -> Server -> Others | Broadcasts typing stop notification | `{ username }` |
| `disconnect` | Client -> Server | Triggered when client closes window or drops connection | N/A |

---

## Design Decisions

1. **Separation of REST and WebSocket**: REST handles initial message history loading (`GET /api/messages`), while Socket.io handles instant real-time message delivery and presence updates.
2. **MongoDB Atlas Persistence**: Messages are stored in cloud database to prevent data loss on page refreshes or server restarts.
3. **No Polling**: Completely event-driven architecture using Socket.io websockets to guarantee zero polling overhead.
4. **Deduplication Logic**: Server saves the message, generates a unique ID, and broadcasts `receive_message` to all clients. Client verifies ID before appending to state, eliminating duplicate messages.
5. **Clean Architecture**: Standard MVC-inspired layout (`config`, `models`, `routes`, `controllers`, `services`, `sockets`).

---

## Assumptions

- Dummy username login stores the chosen handle in `localStorage` (`username`).
- All connected users participate in a shared public chat room.
- MongoDB Atlas cluster URL is configured via `backend/.env`.

---

## Testing Instructions (Two Browser Windows)

1. Ensure the backend is running (`cd backend && npm run dev`) and connected to MongoDB Atlas.
2. Ensure the frontend is running (`cd frontend && npm run dev`).
3. Open **Window 1** (`http://localhost:5173`):
   - Enter username: `Vijay`
   - Click **Continue**.
4. Open **Window 2** (`http://localhost:5173` in Incognito or second browser):
   - Enter username: `Rahul`
   - Click **Continue**.
5. Observe the online status header:
   - Both windows display `Connected` status and `Users online: 2`.
6. Test Real-time Messaging:
   - In Window 1, Vijay types `Hello Rahul` and presses **Enter**.
   - Window 2 (Rahul) receives `Hello Rahul` **instantly without page refresh**.
   - Window 1 displays Vijay's message on the **RIGHT side** (`own`).
   - Window 2 displays Vijay's message on the **LEFT side** (`others`).
   - In Window 2, Rahul replies `Hello Vijay`.
   - Window 1 receives `Hello Vijay` **instantly without page refresh**.
7. Test History Persistence:
   - Refresh both browser windows.
   - All previous messages load from MongoDB Atlas via `GET /api/messages` and remain fully visible.

---

## Future Improvements

- JWT-based authentication and user profiles.
- Private 1-on-1 direct messaging and custom chat rooms.
- File and image attachment support.
- Message read receipts and delivery indicators.
- Dark mode toggle and custom themes.

