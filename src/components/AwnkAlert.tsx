// src/components/AwnkAlert.tsx
import React from 'react';
import { AlertCircle, MapPin, Navigation, X } from 'lucide-react';

interface AwnkAlertProps {
  emergencyType: string;
  distance: string;
  eta: string;
  caseNumber: string;
  onAccept: () => void;
  onDecline: () => void;
}

export const AwnkAlert: React.FC<AwnkAlertProps> = ({ 
  emergencyType, distance, eta, caseNumber, onAccept, onDecline 
}) => {
  return (
    <div className="fixed inset-0 z-50 bg-awnk-green/95 backdrop-blur-md flex flex-col items-center justify-center p-6 text-white text-center">
      {/* Urgent Pulsating Background */}
      <div className="absolute inset-0 z-[-1] animate-pulse-urgency bg-red-600"></div>

      <div className="bg-white/10 p-6 rounded-full mb-6 border border-white/20">
        <AlertCircle size={64} className="text-white animate-bounce" />
      </div>

      <h1 className="text-4xl font-black mb-2 tracking-tight">نداء عاجل!</h1>
      <p className="text-xl font-medium opacity-90 mb-10">إخطار فزعة جديد</p>

      {/* Incident Card */}
      <div className="w-full bg-white rounded-3xl p-6 shadow-2xl mb-12 text-slate-900 text-right">
        <div className="flex justify-between items-center mb-6">
          <span className="bg-red-100 text-red-700 px-4 py-1 rounded-full text-sm font-bold flex items-center gap-2">
            <div className="w-2 h-2 bg-red-600 rounded-full animate-ping" />
            حالة طارئة
          </span>
          <span className="text-slate-400 font-bold tracking-wider">#{caseNumber}</span>
        </div>

        <h2 className="text-3xl font-black text-awnk-green mb-2">{emergencyType}</h2>
        
        <div className="grid grid-cols-2 gap-4 mt-6">
          <div className="bg-slate-50 p-4 rounded-2xl flex flex-col items-center border border-slate-100">
            <MapPin size={24} className="text-awnk-green mb-2" />
            <span className="text-sm text-slate-500">المسافة</span>
            <span className="text-xl font-black">{distance}</span>
          </div>
          <div className="bg-slate-50 p-4 rounded-2xl flex flex-col items-center border border-slate-100">
            <Navigation size={24} className="text-awnk-green mb-2" />
            <span className="text-sm text-slate-500">الوقت المتوقع</span>
            <span className="text-xl font-black">{eta}</span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="w-full space-y-4">
        <button 
          onClick={onAccept}
          className="w-full bg-white text-awnk-green py-5 rounded-2xl text-2xl font-black shadow-xl active:scale-95 transition-all flex items-center justify-center gap-4 hover:bg-slate-50"
        >
          <span>قبول النداء</span>
          <Navigation className="rotate-90" />
        </button>
        
        <button 
          onClick={onDecline}
          className="w-full bg-transparent border-2 border-white/30 text-white/70 py-4 rounded-2xl text-lg font-bold active:scale-95 transition-all flex items-center justify-center gap-2"
        >
          <X size={20} />
          <span>تجاهل (الحالة بعيدة)</span>
        </button>
      </div>
    </div>
  );
};
