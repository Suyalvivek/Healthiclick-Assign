# Diet FAQ Chatbot — Healthiclick Assignment

A full-stack diet-related FAQ chatbot built as part of the **Healthiclick Frontend Developer Internship — Round 2 Assignment**.

Users can log in using Google, ask diet questions, and get AI-powered answers referencing a comprehensive FAQ database.

---

## ✨ Features

### 🔐 Google Authentication
- Secure Google Login using Firebase Auth
- Redirects users to chat screen after login
- Displays user profile photo + name inside the chat UI

### 💬 Chatbot Interface
- Clean, modern, mobile-responsive UI using TailwindCSS
- User & Bot message bubbles
- Auto-scrolling chat window
- "Bot is typing…" indicator
- Prevents sending messages while the bot is responding

### 🤖 LLM Integration
- Backend uses Google Gemini 2.5 Flash
- Finds the closest matching FAQ using similarity scoring
- Feeds FAQ as context to the LLM
- Response includes:
  ```
  Answer text
  (Ref: Question #X)
  ```

### 💾 Database
- MongoDB with 50 diet FAQ questions & answers
- `/faqs` endpoint to fetch all FAQs
- `/query` endpoint to process user queries

### 🚀 Deployment
- **Frontend:** Vercel
- **Backend:** Render
---

## 🌐 Live Demo Links

| Service | URL |
|---------|-----|
| **Frontend** (Vercel) | [https://healthiclick-assign.vercel.app/](https://healthiclick-assign.vercel.app/) |
| **Backend** (Render) | [https://healthiclick-assign.onrender.com/](https://healthiclick-assign.onrender.com/) |
| **Demo Video** (Youtube) | [https://www.youtube.com/watch?v=9Obs-Ud8KuI](https://www.youtube.com/watch?v=9Obs-Ud8KuI) |

---

## 🧠 Tech Stack

### Frontend
- React + Vite
- TailwindCSS
- Firebase Auth
- Context API
- Axios

### Backend
- Node.js + Express
- MongoDB + Mongoose
- Firebase Admin SDK
- Google Gemini API
- Dotenv

---

## 🔧 Setup Instructions

### 📥 Clone Repository

```bash
git clone https://github.com/Suyalvivek/Healthiclick-Assign
cd Healthiclick-Assign
```

### 🖥️ Backend Setup

**1. Install dependencies**

```bash
cd backend
npm install
```

**2. Create `.env` file**

```env
PORT=7777
MONGO_URI=your_mongodb_url
GEMINI_API_KEY=your_gemini_key
GOOGLE_SERVICE_ACCOUNT_KEY=your_firebase_admin_json_string
```

**3. Run Backend**

```bash
npm run dev
```

Backend will run on: `http://localhost:7777`

---

### 💻 Frontend Setup

**1. Install dependencies**

```bash
cd frontend
npm install
```

**2. Create `.env` file**

```env
VITE_API_URL=https://healthiclick-assign.onrender.com
VITE_FIREBASE_API_KEY=xxxx
VITE_FIREBASE_AUTH_DOMAIN=xxxx
VITE_FIREBASE_PROJECT_ID=xxxx
VITE_FIREBASE_STORAGE_BUCKET=xxxx
VITE_FIREBASE_MESSAGING_SENDER_ID=xxxx
VITE_FIREBASE_APP_ID=xxxx
```

**3. Run Frontend**

```bash
npm run dev
```

Frontend will run on: `http://localhost:5173`

---

## 🔗 API Routes

### `GET /faqs`

Returns all diet FAQs.

**Response:**

```json
[
  {
    "id": 1,
    "question": "What is a balanced diet?",
    "answer": "A balanced diet includes..."
  }
]
```

---

### `POST /query`

Process user diet-related questions.

**Request:**

```json
{
  "question": "How many calories should I eat?"
}
```

**Response:**

```json
{
  "answer": "Most adults need 1600–2500 calories depending on age and activity. (Ref: Question #3)"
}
```
---
## 👨‍💻 Developer

**Vivek Suyal**

- GitHub: [@Suyalvivek](https://github.com/Suyalvivek)
- Project: [Healthiclick-Assign](https://github.com/Suyalvivek/Healthiclick-Assign)

---