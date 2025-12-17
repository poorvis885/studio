# 🎥 Video Conferencing Web Application

A modern, full-stack **Video Conferencing App** built to enable seamless virtual meetings with real-time video/audio calling, chat, and screen sharing. This project is designed to showcase **full-stack development skills**, real-time communication using **WebRTC**, and scalable backend architecture.

> 🚀 **Getting Started**: Begin by exploring `src/app/page.tsx` – the main entry point for the application UI (Next.js App Router).

---

## ✨ Features

* 🔐 Secure authentication (JWT / Firebase Auth)
* 📹 Real-time video & audio calling using WebRTC
* 💬 Live in-meeting chat (WebSockets / Socket.IO)
* 🖥️ Screen sharing support
* 👥 Participant & meeting management
* 📁 Meeting data stored securely in database
* 📱 Fully responsive UI (desktop & mobile)

---

## 🛠️ Tech Stack

### Frontend

* Next.js (React)
* TypeScript
* HTML, CSS
* WebRTC APIs
* Socket.IO Client

### Backend

* Node.js
* Express.js
* Socket.IO (Signaling Server)
* REST APIs

### Database

* MongoDB / Firebase

### Deployment

* Vercel (Frontend)
* AWS / Firebase / DigitalOcean (Backend)

---

## 📂 Project Structure

```bash
video-conferencing-app/
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── page.tsx         # Main entry page
│   │   ├── layout.tsx
│   │   └── api/
│   ├── components/
│   ├── styles/
│   └── utils/
│
├── server/                  # Backend (Node + Express)
│   ├── controllers/
│   ├── routes/
│   ├── models/
│   ├── socket/
│   └── server.js
│
├── README.md
└── package.json
```

---

## ⚙️ Installation & Setup

### Prerequisites

* Node.js (v16 or above)
* MongoDB (local or cloud)
* Git

### Clone the Repository

```bash
git clone https://github.com/your-username/video-conferencing-app.git
cd video-conferencing-app
```

### Frontend Setup

```bash
npm install
npm run dev
```

### Backend Setup

```bash
cd server
npm install
npm start
```

---

## 🔑 Environment Variables

Create a `.env` file in the **server** directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

---

## 🔄 Application Flow

1. User signs up / logs in
2. User creates or joins a meeting via meeting ID
3. Signaling server establishes WebRTC connection
4. Peer-to-peer video/audio stream starts
5. Chat and controls handled via WebSockets
6. Meeting ends and metadata is saved

---

## 📸 Screenshots

<img width="1724" height="863" alt="Screenshot 2025-12-17 131530" src="https://github.com/user-attachments/assets/480e0ec0-5423-4b21-8f40-cce9f758b4f5" />

<img width="1742" height="848" alt="Screenshot 2025-12-17 131539" src="https://github.com/user-attachments/assets/096a2933-2459-4153-ad95-e7222704ce2b" />

<img width="1637" height="901" alt="Screenshot 2025-12-17 131556" src="https://github.com/user-attachments/assets/04305851-1b95-48af-b47c-976ca78436ca" />

<img width="1708" height="551" alt="Screenshot 2025-12-17 131626" src="https://github.com/user-attachments/assets/9a8472f1-a0ee-4c89-9b79-e9b1ac24eae7" />

---

## 🎯 Future Enhancements

* 📼 Meeting recording & playback
* 🎭 Virtual backgrounds
* 🔊 Noise suppression
* 🏠 Breakout rooms
* 📱 Mobile application

---

## 👩‍💻 Author

**Poorvi Shrivastava**
B.Tech IT | Full Stack Developer | WebRTC Enthusiast

---

## 📄 License

This project is licensed under the **MIT License**.

---

## ⭐ Support

If you found this project helpful, please ⭐ star the repository and share your feedback!

---

**Happy Coding 🚀**
