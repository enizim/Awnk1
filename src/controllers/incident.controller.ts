// src/controllers/incident.controller.ts
import type { Request, Response } from "express";
import { prisma } from "../lib/prisma.js";
import { SocketManager } from "../sockets/socket.manager.js";

export class IncidentController {
  private socketManager: SocketManager;

  constructor(socketManager: SocketManager) {
    this.socketManager = socketManager;
  }

  public createIncident = async (req: Request, res: Response) => {
    try {
      const { reporterId, emergencyType, latitude, longitude, description } = req.body;

      // 1. Create incident in Database
      const incident = await prisma.incident.create({
        data: {
          reporterId,
          emergencyType,
          latitude,
          longitude,
          description,
        },
      });

      // 2. Broadcast "Fazaa" (فزعة) alert via Socket.io
      this.socketManager.broadcastFazaa(incident);

      return res.status(201).json({
        success: true,
        message: "Emergency incident created and practitioners notified.",
        data: incident,
      });
    } catch (error) {
      console.error("Error creating incident:", error);
      return res.status(500).json({ success: false, message: "Internal Server Error" });
    }
  };
}
