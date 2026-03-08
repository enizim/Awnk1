// src/app/page.tsx
"use client";
import React, { useState } from "react";
import { AwnkAlert } from "../components/AwnkAlert";
import { ActiveMission } from "../components/ActiveMission";
import { AIAssistantOverlay } from "../components/AIAssistantOverlay";
import { useAwnkSocket } from "../hooks/useAwnkSocket";
import { Settings, User, Bell, Map as MapIcon, Wifi, WifiOff } from "lucide-react";

type AppState = "IDLE" | "ACTIVE_MISSION";

export default function PractitionerDashboard() {
  const [appState, setAppState] = useState<AppState>("IDLE");
  const [isAIOpen, setIsAIOpen] = useState(false);
  
  // Real-time Socket Integration
  const { 
    isConnected, 
    dispatchData, 
    acceptDispatch, 
    declineDispatch, 
    clearDispatch 
  } = useAwnkSocket();

  const handleAccept = () => {
    if (dispatchData) {
      acceptDispatch(dispatchData.incidentId);
      setAppState("ACTIVE_MISSION");
      clearDispatch();
    }
  };

  const handleDecline = () => {
    if (dispatchData) {
      declineDispatch(dispatchData.incidentId);
    }
  };

  const handleArrived = () => {
    alert("الحمد لله على السلامة. جاري إبلاغ الهلال الأحمر بوصولك.");
    setAppState("IDLE");
  };

  const aiInstructions = [
    "تأكد من سلامة الموقع أولاً.",
    "تحقق من التنفس والنبض.",
    "ابدأ بإنعاش قلبي رئوي (30 ضغطة : 2 تنفس).",
    "استخدم جهاز الصدمات (AED) فور وصوله."
  ];

  return (
    <main className="flex-1 relative">
      {/* 1. IDLE DASHBOARD STATE */}
      {appState === "IDLE" && (
        <div className="p-6">
          <header className="flex justify-between items-center mb-10 mt-4">
            <div className="bg-slate-100 p-3 rounded-full relative">
              <User className="text-slate-600" />
              <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${isConnected ? 'bg-green-500' : 'bg-red-500'}`} />
            </div>
            <h1 className="text-2xl font-black text-awnk-green">عونك | عون</h1>
            <div className="bg-slate-100 p-3 rounded-full"><Bell className="text-slate-600" /></div>
          </header>

          {/* Status Card */}
          <div className="bg-awnk-green p-8 rounded-[40px] text-white shadow-xl mb-10 relative overflow-hidden">
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
            <div className="relative z-10">
              <div className="flex items-center gap-2 bg-white/20 px-4 py-1 rounded-full text-xs font-bold mb-4 w-fit">
                {isConnected ? <Wifi size={14} /> : <WifiOff size={14} />}
                {isConnected ? "متصل الآن" : "جاري الاتصال..."}
              </div>
              <h2 className="text-4xl font-black mb-2 leading-tight">جاهز للمساعدة؟</h2>
              <p className="opacity-80 font-medium">أنت تغطي حالياً منطقة: العليا، الرياض</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-10">
            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 text-center">
              <div className="text-4xl font-black text-awnk-green mb-1">12</div>
              <div className="text-xs text-slate-400 font-bold">حالات تمت مباشرتها</div>
            </div>
            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 text-center">
              <div className="text-4xl font-black text-awnk-green mb-1">48</div>
              <div className="text-xs text-slate-400 font-bold">دقيقة وفرتها للهلال الأحمر</div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-black text-slate-900 px-2">الإعدادات السريعة</h3>
            <button className="w-full bg-slate-50 p-5 rounded-3xl flex justify-between items-center font-bold text-slate-700">
              <div className="flex items-center gap-4"><MapIcon size={20} /><span>تغيير منطقة التغطية</span></div>
              <Settings size={18} className="text-slate-400" />
            </button>
          </div>
          
          <div className="mt-12 text-center text-slate-300 font-medium">
            <p>{isConnected ? "في انتظار بلاغات الفزعة..." : "برجاء التأكد من اتصال الإنترنت"}</p>
          </div>
        </div>
      )}

      {/* 2. DYNAMIC INCOMING ALERT STATE */}
      {appState === "IDLE" && dispatchData && (
        <AwnkAlert 
          emergencyType={dispatchData.emergencyType}
          distance={dispatchData.distance}
          eta={dispatchData.eta}
          caseNumber={dispatchData.caseNumber}
          onAccept={handleAccept} 
          onDecline={handleDecline} 
        />
      )}

      {/* 3. ACTIVE MISSION STATE */}
      {appState === "ACTIVE_MISSION" && (
        <ActiveMission 
          onArrived={handleArrived} 
          onOpenAI={() => setIsAIOpen(true)} 
        />
      )}

      {/* GLOBAL AI OVERLAY */}
      <AIAssistantOverlay 
        isOpen={isAIOpen} 
        onClose={() => setIsAIOpen(false)} 
        instructions={aiInstructions} 
      />
    </main>
  );
}
