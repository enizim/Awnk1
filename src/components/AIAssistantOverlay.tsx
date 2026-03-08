// src/components/AIAssistantOverlay.tsx
import React from 'react';
import { ShieldCheck, BrainCircuit, CheckCircle2, Loader2 } from 'lucide-react';

interface AIAssistantOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  isLoading: boolean;
  content: string | null;
}

export const AIAssistantOverlay: React.FC<AIAssistantOverlayProps> = ({ 
  isOpen, onClose, isLoading, content 
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/60 backdrop-blur-md animate-in fade-in transition-all">
      <div className="bg-white w-full max-w-md rounded-t-[40px] p-8 shadow-[0_-20px_50px_rgba(0,0,0,0.2)] animate-in slide-in-from-bottom duration-300">
        
        {/* Handle */}
        <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-8 cursor-pointer" onClick={onClose}></div>

        <div className="flex items-center gap-4 mb-8">
          <div className="bg-awnk-green text-white p-3 rounded-2xl shadow-lg shadow-awnk-green/20">
            <BrainCircuit size={32} className={isLoading ? "animate-spin" : ""} />
          </div>
          <div>
            <h3 className="text-2xl font-black text-slate-900 leading-tight">دليل الذكاء الاصطناعي</h3>
            <p className="text-awnk-green font-bold text-sm uppercase tracking-tighter">بروتوكولات الهلال الأحمر - مدعوم بـ Gemini</p>
          </div>
        </div>

        {/* AI Content Area */}
        <div className="min-h-[250px] mb-10 overflow-y-auto">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center h-[200px] text-awnk-green gap-4">
              <Loader2 size={48} className="animate-spin" />
              <p className="font-black text-xl animate-pulse">جاري تحليل الحالة الطبية بالذكاء الاصطناعي...</p>
            </div>
          ) : (
            <div className="bg-slate-50 border-2 border-awnk-green/10 rounded-3xl p-6 text-slate-800 shadow-inner">
              <div className="whitespace-pre-wrap text-xl font-bold leading-relaxed tracking-tight">
                {content}
              </div>
            </div>
          )}
        </div>

        <button 
          onClick={onClose}
          className="w-full bg-awnk-green text-white py-5 rounded-3xl text-xl font-black shadow-xl flex items-center justify-center gap-3 active:scale-95 transition-all mb-4"
        >
          <CheckCircle2 size={24} />
          <span>تم، فهمت الخطوات</span>
        </button>
      </div>
    </div>
  );
};
