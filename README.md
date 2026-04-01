# 🎵 Mood to Music — Emotion Based Playlist Generator
**Full Stack: React.js + Express.js (Node.js)**

Institute of Engineering and Management, Kolkata
Mentor: Prof. Bavrabi Ghosh
Students: Kahini Ghosh (CSE-AI, Roll 05) | Shatarupa Bera (CSE-B, Roll 138)

---

## 🛠️ Tech Stack
| Layer    | Technology          |
|----------|---------------------|
| Frontend | React.js            |
| Backend  | Node.js + Express.js|
| Styling  | CSS-in-JS (inline)  |
| API      | REST (JSON)         |
| Speech   | Web Speech API      |

---

## 🚀 Setup & Run (Step by Step)

### Prerequisites
- Node.js installed (https://nodejs.org) — v16 or above
- npm (comes with Node.js)

---

### Step 1 — Install Backend Dependencies
```bash
cd server
npm install
```

### Step 2 — Run the Express.js Backend
```bash
node index.js
```
You should see:
```
🎵 Mood to Music API running on http://localhost:5000
📡 POST /api/analyze
💚 GET  /api/health
```

---

### Step 3 — Install Frontend Dependencies (new terminal)
```bash
cd client
npm install
```

### Step 4 — Run the React Frontend
```bash
npm start
```
Browser opens automatically at: **http://localhost:3000**

---

## 📁 Project Structure
```
mood2music/
├── package.json             ← Root scripts
├── README.md
│
├── server/                  ← Express.js Backend
│   ├── package.json
│   └── index.js             ← API routes + Sentiment engine + Song DB
│
└── client/                  ← React Frontend
    ├── package.json
    ├── public/
    │   └── index.html
    └── src/
        ├── index.js         ← React entry point
        ├── index.css        ← Global styles
        └── App.js           ← Main React component (full UI)
```

---

## 📡 API Endpoints

| Method | Endpoint       | Description                     |
|--------|----------------|---------------------------------|
| POST   | /api/analyze   | Send mood text → get songs      |
| GET    | /api/moods     | List all supported moods        |
| GET    | /api/health    | Check if server is running      |

### Example API Call
```bash
curl -X POST http://localhost:5000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{"text": "I am feeling so happy and khush today!"}'
```

---

## 🎭 Supported Moods (8)
| Mood     | Hindi Keyword | Genre              |
|----------|---------------|--------------------|
| 😊 Happy   | Khush         | Pop / Dance        |
| 😢 Sad     | Udaas         | Acoustic / Ballad  |
| 😌 Calm    | Sukoon        | Sufi / Chill       |
| 😤 Stressed| Tension       | Instrumental       |
| 🤩 Excited | Josh          | EDM / Rock         |
| 💕 Romantic| Pyaar / Ishq  | Romantic / R&B     |
| 😠 Angry   | Gussa         | Power / Action     |
| 😐 Neutral | —             | Mixed / Pop        |

---

## ✨ Features
- Text input (English + Hindi keywords)
- 🎤 Voice input (Chrome Speech API, `en-IN` locale)
- Quick mood chips for instant demo
- 64 Bollywood songs (8 per mood) with movie, artist, BPM, genre
- ▶ Click any song → opens YouTube search
- Express REST API backend with CORS
- Cinematic dark UI with animated orbs
