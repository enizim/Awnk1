// src/hooks/useAwnkSocket.ts
"use client";
import { useEffect, useState, useRef, useCallback } from "react";
import { io, Socket } from "socket.io-client";

const SOCKET_URL = "https://api.mosa.agency";
export interface DispatchData {
  incidentId: string;
  emergencyType: string;
  distance: string;
  eta: string;
  caseNumber: string;
}

export const useAwnkSocket = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [dispatchData, setDispatchData] = useState<DispatchData | null>(null);
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    // 1. Establish connection to Backend (Assuming localhost:3000 as configured in index.ts)
    const socket = io(SOCKET_URL, {
      transports: ["websocket"],
      autoConnect: true,
    });

    socketRef.current = socket;

    socket.on("connect", () => {
      console.log("Connected to Awnk Socket Engine 📡");
      setIsConnected(true);
      
      // Mock: In production, we'd register the practitioner ID here
      socket.emit("register_practitioner", "prac_999");
    });

    socket.on("disconnect", () => {
      console.log("Disconnected from Awnk Socket Engine");
      setIsConnected(false);
    });

    // 2. Listen for Real-Time "Fazaa" Alerts
    socket.on("new_incident_dispatch", (payload: DispatchData) => {
      console.log("URGENT: New Incident Dispatch Received", payload);
      setDispatchData(payload);
    });

    // Cleanup on unmount
    return () => {
      socket.disconnect();
    };
  }, []);

  // 3. Emit Actions back to Server
  const acceptDispatch = useCallback((incidentId: string) => {
    if (socketRef.current) {
      socketRef.current.emit("accept_dispatch", {
        practitionerId: "prac_999", // Mock ID
        incidentId,
        timestamp: new Date().toISOString()
      });
      console.log(`Accepted dispatch: ${incidentId}`);
    }
  }, []);

  const declineDispatch = useCallback((incidentId: string) => {
    if (socketRef.current) {
      socketRef.current.emit("decline_dispatch", {
        practitionerId: "prac_999",
        incidentId
      });
      setDispatchData(null); // Clear from UI
    }
  }, []);

  const clearDispatch = () => setDispatchData(null);

  return {
    isConnected,
    dispatchData,
    acceptDispatch,
    declineDispatch,
    clearDispatch
  };
};
