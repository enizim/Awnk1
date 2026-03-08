// src/components/ActiveMission.tsx
"use client";
import React, { useState } from 'react';
import { Phone, MapPin, ChevronUp, CheckCircle, BrainCircuit } from 'lucide-react';
import { AIAssistantOverlay } from "./AIAssistantOverlay";

interface ActiveMissionProps {
  onArrived: () => void;
  emergencyType: string;
}

export const ActiveMission: React.FC<ActiveMissionProps> = ({ onArrived, emergencyType }) => {
  const [aiText, setAiText] = useState<string | null>(null);
  const [isAILoading, setIsAILoading] = useState(false);
  const [isOverlayOpen, setIsOverlayOpen] = useState(false);

  const fetchAIInstructions = async () => {
    // 1. Turn ON the loading spinner and clear old text
    setIsAILoading(true);
    setAiText(null);
    
    try {
      // 2. Fetch from your permanent backend
      const response = await fetch("https://api.mosa.agency/api/ai-assist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ emergencyType: emergencyType }) // Fixed: now uses props directly
      });
  
      if (!response.ok) {
        throw new Error("Server rejected the request");
      }
  
      // 3. Parse the JSON from Gemini
      const data = await response.json();
      
      // 4. Set the text content (Matches your aiText state)
      setAiText(data.instructions);
  
    } catch (error) {
      console.error("AI Error:", error);
      setAiText("حدث خطأ في الاتصال بالذكاء الاصطناعي. يرجى اتباع البروتوكولات القياسية."); // Fixed function name
    } finally {
      // 5. Turn OFF the loading spinner
      setIsAILoading(false); 
    }
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      {/* Map Placeholder */}
      <div className="h-[45vh] bg-slate-200 relative">
        <div className="absolute inset-0 flex items-center justify-center text-slate-700 font-bold flex-col gap-2 p-4">
          <MapPin size={48} className="animate-bounce text-awnk-green" />
          <div className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded-xl shadow-sm text-center">
            📍 تم تحديد الموقع: حي العليا، الرياض
          </div>
        </div>
        
        {/* Urgent Stats Overlay */}
        <div className="absolute top-4 right-4 bg-awnk-green text-white p-3 rounded-2xl shadow-lg border border-white/20">
          <div className="text-xs opacity-80">الوقت المتبقي</div>
          <div className="text-2xl font-black">4:12</div>
        </div>
      </div>

      {/* Patient Details Section */}
      <div className="flex-1 bg-white rounded-t-[40px] -mt-10 z-10 p-6 shadow-2xl relative">
        <div className="flex justify-between items-start mb-6">
          <div className="text-right">
            <h2 className="text-2xl font-black text-slate-900 mb-1">خالد بن عبد الكريم</h2>
            <div className="flex items-center gap-2 text-awnk-green font-bold text-lg justify-end">
              <span>{emergencyType}</span>
              <span className="w-3 h-3 rounded-full bg-awnk-green animate-pulse"></span>
            </div>
          </div>
          <button className="bg-slate-100 p-4 rounded-full text-awnk-green active:scale-90 transition-all">
            <Phone size={24} />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-8" dir="rtl">
          <div className="bg-slate-50 p-4 rounded-2xl">
            <div className="text-xs text-slate-400 mb-1">العمر</div>
            <div className="text-xl font-bold">58 سنة</div>
          </div>
          <div className="bg-slate-50 p-4 rounded-2xl">
            <div className="text-xs text-slate-400 mb-1">فصيلة الدم</div>
            <div className="text-xl font-bold">O+</div>
          </div>
        </div>

        {/* AI Assistant Hook */}
        <button 
          onClick={() => {
            setIsOverlayOpen(true); 
            fetchAIInstructions(); 
          }}
          className="w-full bg-awnk-light text-awnk-green py-5 px-6 rounded-3xl flex justify-between items-center mb-10 group shadow-lg active:scale-95 transition-all"
        >
          <ChevronUp size={24} className="opacity-30" />
          <div className="flex items-center gap-4">
            <div className="text-right">
              <span className="font-black text-xl block leading-tight">دليل الذكاء الاصطناعي</span>
              <span className="text-xs font-bold opacity-70">تعليمات فورية للحالة الحالية</span>
            </div>
            <div className="bg-awnk-green text-white p-2.5 rounded-xl">
              <BrainCircuit size={24} className={isAILoading ? "animate-spin" : "animate-pulse"} />
            </div>
          </div>
        </button>

        {/* Arrival Action */}
        <button 
          onClick={onArrived}
          className="w-full bg-awnk-green text-white py-5 rounded-3xl text-2xl font-black shadow-xl active:scale-95 transition-all flex items-center justify-center gap-4 fixed bottom-6 left-0 right-0 max-w-sm mx-auto z-20"
        >
          <CheckCircle size={28} />
          <span>وصلت لموقع الحالة</span>
        </button>
      </div>

      <AIAssistantOverlay 
        isOpen={isOverlayOpen} 
        onClose={() => setIsOverlayOpen(false)} 
        isLoading={isAILoading}
        content={aiText}
      />
    </div>
  );
};