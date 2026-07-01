# EaseGrow — AI Agency Website

A premium dark-mode SaaS website for an AI automation agency. Showcases AI agent demos, captures leads, and lets visitors book a demo.

## ✨ Features

- **Animated Hero** — mesh-gradient background, bold headline, dual CTA
- **AI Agent Showcase** — Meet Zara (AI Receptionist), Joe (WhatsApp Support), Ayna (Voice AI), and Liza (Custom AI) with avatars
- **Demo Videos** — interactive cards with agent avatars and lightbox player
- **How It Works** — 3-step animated flow (Connect → Train → Deploy)
- **Animated Stats** — counting numbers
- **Testimonials** — carousel
- **Pricing** — 3-tier cards (Starter / Growth / Enterprise)
- **Book a Demo** — Cal.com embed
- **Lead Capture** — contact form with FastAPI backend
- **Responsive** — fully mobile-responsive

## 🎨 Design

**"Digital Twilight"** theme:
- Void background `#07070A`, glassmorphism cards
- Accents: Holo Lilac `#B9A7FF`, Plasma Teal `#00F5D4`, Ion Gold `#FFD66B`, Indigo `#6366F1`

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite + TypeScript + Tailwind CSS + Framer Motion |
| Backend | FastAPI + Uvicorn (Python) |
| Proxy | Caddy |

## 🚀 Getting Started

### Frontend
```bash
cd frontend
npm install
npm run dev      # development at http://localhost:5173
npm run build    # production build to dist/
```

### Backend
```bash
cd backend
pip install -r requirements.txt
python -m uvicorn main:app --host 0.0.0.0 --port 8000
```

### Environment Variables

**Frontend** (`frontend/.env`):
- `VITE_API_URL` — Backend API URL (default: `/api`)
- `VITE_CALCOM_EMBED_URL` — Cal.com booking embed URL

**Backend** (`backend/.env`):
- `API_HOST` — FastAPI host (default: `0.0.0.0`)
- `API_PORT` — FastAPI port (default: `8000`)
- `CORS_ORIGINS` — Allowed CORS origins

## 📁 Structure

```
├── frontend/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── utils/          # Motion utilities
│   │   ├── App.tsx         # Main app
│   │   └── main.tsx        # Entry point
│   ├── public/
│   │   └── avatars/        # Agent avatar SVGs
│   ├── index.html
│   └── tailwind.config.js
├── backend/
│   ├── main.py             # FastAPI app
│   ├── requirements.txt
│   └── test_main.py
└── README.md
```

## 📄 License

MIT
