// src/sockets/socket.manager.ts
import { Server, Socket } from "socket.io";

export class SocketManager {
  private io: Server;

  constructor(io: Server) {
    this.io = io;
    this.setupHandlers();
  }

  private setupHandlers() {
    this.io.on("connection", (socket: Socket) => {
      console.log(`New connection: ${socket.id}`);

      // 1. Join Practitioner Room
      socket.on("register_practitioner", (practitionerId: string) => {
        socket.join("practitioners_room");
        socket.join(`practitioner_${practitionerId}`);
        console.log(`Practitioner registered: ${practitionerId}`);
      });

      // 2. Stream GPS Location back to SRCA
      socket.on("update_location", (data: { practitionerId: string; lat: number; lng: number }) => {
        console.log(`Location update for ${data.practitionerId}: ${data.lat}, ${data.lng}`);
        // In production, we'd emit this to a specific "dispatch" room monitored by SRCA
        this.io.to("dispatch_room").emit("practitioner_location_update", data);
      });

      // 3. Status Transitions
      socket.on("arrived_at_scene", (data: { practitionerId: string; incidentId: string }) => {
        console.log(`Practitioner ${data.practitionerId} arrived at incident ${data.incidentId}`);
        this.io.to("dispatch_room").emit("practitioner_arrived", data);
      });

      socket.on("disconnect", () => {
        console.log(`Socket disconnected: ${socket.id}`);
      });
    });
  }

  // 4. Broadcast "Fazaa" (فزعة) alert
  public broadcastFazaa(incident: any) {
    console.log("Broadcasting FAZAA alert for incident:", incident.id);
    // Eventually, we will only broadcast to practitioners within a specific radius
    this.io.to("practitioners_room").emit("fazaa_alert", {
      incidentId: incident.id,
      emergencyType: incident.emergencyType,
      latitude: incident.latitude,
      longitude: incident.longitude,
      timestamp: new Date().toISOString()
    });
  }

  // 5. Explicitly emit a new incident dispatch (for testing and MVP)
  public emitNewIncident(payload: any) {
    console.log("Emitting new_incident_dispatch to all connected practitioners");
    this.io.emit("new_incident_dispatch", payload);
  }
}
