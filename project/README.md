# DetectAI: AI-Powered Deepfake & Misinformation Detection System

## Overview

DetectAI is a full-stack web application designed to identify deepfake content and misinformation in images, videos, and audio files. Built for defense and security use cases, it features a modern React frontend and a Python Flask backend with simulated AI analysis.

---

## Features

- **Multi-format Upload:** Analyze images, videos, and audio files.
- **AI-Powered Detection:** Simulated backend logic flags deepfakes and anomalies.
- **Detailed Results:** Confidence scores, anomaly details, and downloadable reports.
- **Analysis History:** Track, export, and manage previous analyses.
- **Responsive UI:** Beautiful, production-ready interface using Tailwind CSS.
- **Team & Mission:** About page with team and project details.

---

## Tech Stack

### Frontend ([project](project))
- React 18 + TypeScript
- Tailwind CSS
- React Router
- Lucide React Icons
- Vite

### Backend ([backend](backend))
- Python 3
- Flask
- Flask-CORS

---

## Getting Started

### Prerequisites

- Node.js (v16+)
- Python (v3.8+)
- Git

### Clone the Repository

```sh
git clone https://github.com/your-username/detectai.git
cd detectai
```

---

### Frontend Setup

```sh
cd project
npm install
npm run dev
```
Visit [http://localhost:5173](http://localhost:5173) in your browser.

---

### Backend Setup

```sh
cd backend
pip install flask flask-cors
python backend.py
```
Backend runs at [http://localhost:5000](http://localhost:5000).

---

## Usage

1. **Upload Media:** Go to "Upload" and select a file.
2. **Analyze:** Click "Analyze Now" to process with AI detection.
3. **View Results:** See confidence scores and anomaly details.
4. **Download Report:** Export results as a text file.
5. **History:** Review and export previous analyses.

---

## API Endpoints

- `POST /api/analyze` — Analyze uploaded media (simulated logic).
- `GET /api/history` — Retrieve all analysis history.

---

## Project Structure

```
Detect Ai/
├── backend/
│   └── backend.py
├── project/
│   ├── src/
│   │   ├── components/
│   │   │   └── Navbar.tsx
│   │   ├── pages/
│   │   │   ├── AboutPage.tsx
│   │   │   ├── HistoryPage.tsx
│   │   │   ├── LandingPage.tsx
│   │   │   ├── ResultsPage.tsx
│   │   │   └── UploadPage.tsx
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   └── ... (config files)
└── README.md
```

---

## Team

- Mohamed Fayez (Team Leader)
- Isaac Prince (AI Engineer)
- Sadaam Hussain (Developer)

---

## License

MIT License

---

**Built for Trinetra'25 Hackathon — Protecting Our Digital Future**