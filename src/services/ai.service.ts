// src/services/ai.service.ts
import { prisma } from "../lib/prisma.js";
import { GoogleGenerativeAI } from "@google/generative-ai";

// 1. Initialize Gemini once with your API key
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

// 2. Setup models for different tasks
const jsonModel = genAI.getGenerativeModel({
  model: "gemini-1.5-flash",
  generationConfig: { responseMimeType: "application/json" }
});

const textModel = genAI.getGenerativeModel({
  model: "gemini-1.5-flash"
});

export interface IncidentData {
  emergencyType: string;
  severity: "CRITICAL" | "MODERATE" | "LOW";
  latitude: number;
  longitude: number;
}

export interface PractitionerData {
  id: string;
  specialty: string;
  experienceLevel: "SENIOR" | "INTERMEDIATE" | "JUNIOR";
  latitude: number;
  longitude: number;
  trafficETA: number; 
}

export class AIService {
  /**
   * PRE-RESPONSE AI: Logic for selecting the best responder
   */
  public async calculateBestResponder(incidentData: IncidentData, availablePractitioners: PractitionerData[]) {
    if (!availablePractitioners || availablePractitioners.length === 0) {
      return { selectedPractitionerId: null, reasoning: "No practitioners available." };
    }

    try {
      const prompt = `Act as SRCA Dispatcher. Pick the best ID from this list: ${JSON.stringify(availablePractitioners)}. Incident: ${incidentData.emergencyType}. Return JSON: { "selectedPractitionerId": "id", "reasoning": "..." }`;
      
      const aiResponse = await Promise.race([
        jsonModel.generateContent(prompt),
        new Promise((_, reject) => setTimeout(() => reject(new Error("AI_TIMEOUT")), 2500))
      ]) as any;

      return JSON.parse(aiResponse.response.text());
    } catch (error) {
      const fallback = availablePractitioners.sort((a, b) => a.trafficETA - b.trafficETA)[0];
      return { selectedPractitionerId: fallback.id, reasoning: "Fallback: Nearest selected." };
    }
  }

  /**
   * DURING-RESPONSE AI: Generates the 3 Arabic medical steps
   */
  public async getAIAssistInstructions(emergencyType: string) {
    console.log(`[AI Assist] Calling Gemini for: ${emergencyType}`);

    try {
      const prompt = `أنت مساعد طبي طارئ ذكي تابع للهلال الأحمر السعودي. 
      أعطني 3 خطوات إسعافية أولية فقط، قصيرة ومباشرة جداً باللغة العربية للتعامل مع حالة: [${emergencyType}]. 
      ابدأ بالنقاط مباشرة ولا تذكر أي مقدمات. استخدم تنسيق النقاط الواضحة.`;

      const result = await textModel.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error("[AI Assist] Gemini Error:", error);
      return "1. حافظ على هدوء المصاب.\n2. اتصل بـ 997 فوراً.\n3. ابقَ مع المصاب حتى وصول المسعفين.";
    }
  }

  /**
   * Analytics logic for SRCA Dashboard
   */
  public async calculateTimeSavedMetric(dispatchId: string) {
    const dispatch = await prisma.dispatch.findUnique({
      where: { id: dispatchId },
      include: { incident: true }
    });
    if (!dispatch?.incident || !dispatch.arrivedAt || !dispatch.notificationSentAt) return 0;
    const arrivalSeconds = (dispatch.arrivedAt.getTime() - dispatch.notificationSentAt.getTime()) / 1000;
    return Math.max(0, 600 - arrivalSeconds);
  }
}