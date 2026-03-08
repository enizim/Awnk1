// src/index.ts
import "dotenv/config";
import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import { SocketManager } from "./sockets/socket.manager.js";
import { IncidentController } from "./controllers/incident.controller.js";
import { AIService } from "./services/ai.service.js";

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*", // Adjust for production security
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

// Initialize Real-time Socket Manager
const socketManager = new SocketManager(io);

// Initialize Controllers & Services
const incidentController = new IncidentController(socketManager);
const aiService = new AIService();

// API Routes
app.post("/api/incidents", incidentController.createIncident);

// TEST DISPATCH ENDPOINT (SRCA Simulation)
app.post("/api/test-dispatch", (req, res) => {
  const { emergencyType, distance, eta, caseNumber, incidentId } = req.body;

  const payload = {
    incidentId: incidentId || `inc_${Math.floor(Math.random() * 1000)}`,
    emergencyType: emergencyType || "Cardiac Arrest (نوبة قلبية)",
    distance: distance || "1.2 كم",
    eta: eta || "3 دقائق",
    caseNumber: caseNumber || "997-882"
  };

  console.log("[SRCA Simulator] Dispatching incident:", payload.caseNumber);
  socketManager.emitNewIncident(payload);
  
  res.status(200).json({
    success: true,
    message: "Test dispatch emitted successfully.",
    payload
  });
});

// AI ASSIST ENDPOINT
app.post("/api/ai-assist", async (req, res) => {
  const { emergencyType } = req.body;
  if (!emergencyType) return res.status(400).json({ error: "Missing emergency type" });

  const instructions = await aiService.getAIAssistInstructions(emergencyType);
  res.json({ instructions });
});

app.get("/api/ai/instructions/:type", async (req, res) => {
  const instructions = await aiService.getRealTimeInstructions(req.params.type);
  res.json({ instructions });
});

app.get("/health", (req, res) => {
  res.status(200).send("Awnk Backend is healthy and running 🚑");
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`
  🚀 Awnk (عونك) Backend MVP is live!
  📡 Real-time Fazaa Engine: Running
  🛠 Database ORM: Prisma
  🤖 AI Integration: Placeholders Ready
  🌍 Port: ${PORT}
  `);
});
