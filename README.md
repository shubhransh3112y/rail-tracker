# 🚂 Indian Railway Train Tracker

A full-stack application to track Indian Railway train status in real-time.

## Tech Stack

| Layer    | Technology                           |
|----------|--------------------------------------|
| Frontend | React 18 + Vite + Tailwind CSS       |
| Animations | Framer Motion                     |
| Backend  | Node.js + Express                    |
| API      | IRCTC API via RapidAPI               |

## Getting Started

### 1. Install dependencies

```bash
# Backend
cd backend && npm install

# Frontend
cd frontend && npm install
```

### 2. Configure API Key (optional — demo mode works without it)

1. Go to [RapidAPI IRCTC API](https://rapidapi.com/irctcapi/api/irctc1)
2. Sign up and subscribe to the free tier
3. Copy your API key
4. Open `backend/.env` and replace `YOUR_RAPIDAPI_KEY_HERE` with your key

### 3. Run the app

**Terminal 1 — Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm run dev
```

### 4. Open in browser

Visit **http://localhost:3000**

## Features

- 🔍 Search trains by number
- 📍 Live train status with current location
- 🗺️ Full route timeline with arrival/departure times
- ⏱️ Delay information per station
- 🎨 Beautiful animated UI with glassmorphism design
- 📱 Fully responsive
- 🎯 Demo mode (works without API key)

## Project Structure

```
Dashboard/
├── backend/
│   ├── server.js          # Express server with API routes
│   ├── .env               # API key configuration
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.jsx              # Main app component
│   │   ├── components/
│   │   │   ├── Header.jsx       # Animated header
│   │   │   ├── TrainSearch.jsx   # Search form with popular trains
│   │   │   ├── TrainStatus.jsx   # Status display cards
│   │   │   ├── StationTimeline.jsx # Route timeline visualization
│   │   │   ├── LoadingSpinner.jsx  # Loading animation
│   │   │   └── Background.jsx     # Animated background
│   │   ├── index.css            # Tailwind + custom styles
│   │   └── main.jsx             # Entry point
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── package.json
└── README.md
```
