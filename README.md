# Awnk (عونك) 🚑🇸🇦

**Emergency Response MVP: Connecting SCFHS-Licensed Practitioners to Critical Emergencies via SRCA Integration.**

Awnk (Arabic for "Your Help") is a life-saving platform designed to bridge the gap between an emergency report and the arrival of an official ambulance. It uses real-time WebSockets and AI-driven dispatch logic to alert the nearest qualified healthcare practitioners (doctors, nurses, paramedics) to provide immediate intervention during the "Golden Hour."

---

## 🌟 Core Features

### 📡 Real-Time "Fazaa" (فزعة) Engine
- **Instant Alerts:** Practitioners receive high-urgency pulsating alerts via Socket.io the moment an incident is reported.
- **GPS Streaming:** Live location tracking of the practitioner is streamed back to the SRCA (Saudi Red Crescent Authority) dispatch screen.
- **Status Tracking:** Granular monitoring of acceptance, arrival, and completion times.

### 🤖 AI-Powered Emergency Intelligence
- **Pre-Response AI:** Uses **Gemini 1.5 Flash** to evaluate and select the best responder based on distance, traffic, and medical specialty match.
- **During-Response AI:** Generates dynamic, Arabic-first life-saving instructions (e.g., CPR steps, bleeding control) tailored to the specific emergency type using LLMs.
- **Post-Response Analytics:** Calculates the "Time Saved" metric to demonstrate impact for SRCA dashboards.

### 🎮 SRCA Dispatch Simulator
- A dedicated "Control Room" interface for testing and demoing emergency scenarios without requiring a real SRCA integration.

---

## 🛠 Tech Stack

- **Frontend:** Next.js 15+ (App Router), React, Tailwind CSS, Lucide Icons.
- **Backend:** Node.js, Express, TypeScript, Socket.io.
- **Database:** Prisma ORM with SQLite (MVP) / PostgreSQL (Production).
- **AI Engine:** Google Gemini SDK (`gemini-1.5-flash`).
- **Real-time:** Socket.io-client for bi-directional communication.

---

## 📂 Project Structure

```text
├── prisma/               # Database schema and migrations
├── src/
│   ├── app/              # Next.js pages (Dashboard, Simulator)
│   ├── components/       # High-contrast, RTL-ready UI components
│   ├── hooks/            # Custom WebSocket hooks
│   ├── controllers/      # Express route logic
│   ├── services/         # AI and Business logic
│   ├── sockets/          # WebSocket Manager
│   ├── lib/              # Database and Shared Clients
│   └── index.ts          # Backend Entry Point
└── package.json          # Dependency management
```

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js (v18+)
- A Google Gemini API Key

### 2. Installation
```bash
npm install
```

### 3. Environment Setup
Create a `.env` file in the root directory:
```env
DATABASE_URL="file:./dev.db"
GEMINI_API_KEY="YOUR_GEMINI_API_KEY"
PORT=3000
NEXT_PUBLIC_SOCKET_URL="http://localhost:3000"
```

### 4. Database Initialization
```bash
npx prisma generate
npx prisma db push
```

### 5. Running the Project
```bash
# Start Backend
npm run dev:backend

# Start Frontend
npm run dev:frontend
```

---

## 📋 API Reference

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/api/incidents` | `POST` | Report a new emergency incident |
| `/api/test-dispatch` | `POST` | Simulate an SRCA dispatch for testing |
| `/api/ai-assist` | `POST` | Get AI medical instructions for a case |
| `/health` | `GET` | System health check |

---

## 🛡 Security & Ethics
- **Data Privacy:** Practitioner medical licenses must be verified via SCFHS before activation.
- **AI Safety:** AI instructions are designed as a supportive guide and do not replace official medical protocols.
- **Vibe Engineering:** High-contrast UI and RTL support ensure usability under extreme stress.

---

## 📜 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

Developed as a Prototype for the **Saudi Red Crescent Authority (SRCA)** Innovation Initiative.
