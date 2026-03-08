// src/app/simulator/page.tsx
"use client";
import React, { useState } from "react";
import { Send, AlertTriangle, MapPin, Clock, Hash, CheckCircle, XCircle } from "lucide-react";

const SIMULATOR_URL = "https://api.mosa.agency/api/test-dispatch";


export default function SRCASimulator() {
  const [formData, setFormData] = useState({
    emergencyType: "نوبة قلبية (Cardiac Arrest)",
    distance: "1.2 كم",
    eta: "3 دقائق",
    caseNumber: "997-882",
    severity: "CRITICAL"
  });

  const [status, setStatus] = useState<{ type: 'success' | 'error' | null, message: string }>({ type: null, message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: null, message: "" });

    try {
      const response = await fetch(SIMULATOR_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus({ type: 'success', message: "تم إرسال بلاغ الفزعة بنجاح لجميع المسعفين المتصلين." });
      } else {
        throw new Error("Failed to send dispatch");
      }
    } catch (err) {
      setStatus({ type: 'error', message: "خطأ في الاتصال بنظام الإرسال. تأكد من تشغيل التفق (Tunnel)." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 font-sans" dir="rtl">
      {/* Header */}
      <header className="max-w-4xl mx-auto mb-10 flex items-center justify-between border-b border-slate-800 pb-6">
        <div className="flex items-center gap-4">
          <div className="bg-red-600 p-3 rounded-xl shadow-lg shadow-red-900/20 animate-pulse">
            <AlertTriangle size={32} className="text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-black tracking-tight">غرفة عمليات الهلال الأحمر</h1>
            <p className="text-slate-500 font-bold uppercase tracking-widest text-xs mt-1">SRCA Emergency Dispatch Simulator</p>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-2 bg-slate-900 px-4 py-2 rounded-full border border-slate-800">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-ping"></div>
          <span className="text-xs font-bold text-slate-400 uppercase">System Online</span>
        </div>
      </header>

      <main className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8">
        {/* Simulator Form */}
        <div className="md:col-span-2 bg-slate-900/50 rounded-3xl p-8 border border-slate-800 shadow-2xl backdrop-blur-sm">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Emergency Type */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-400 flex items-center gap-2">
                  <AlertTriangle size={16} className="text-red-500" /> نوع البلاغ
                </label>
                <select 
                  value={formData.emergencyType}
                  onChange={(e) => setFormData({...formData, emergencyType: e.target.value})}
                  className="w-full bg-slate-800 border-2 border-slate-700 rounded-2xl p-4 font-bold focus:border-red-500 focus:ring-0 transition-all text-white outline-none"
                >
                  <option>نوبة قلبية (Cardiac Arrest)</option>
                  <option>حادث مروري (Traffic Accident)</option>
                  <option>نزيف حاد (Severe Bleeding)</option>
                  <option>ضيق تنفس (Shortness of Breath)</option>
                  <option>إغماء (Unconsciousness)</option>
                </select>
              </div>

              {/* Case Number */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-400 flex items-center gap-2">
                  <Hash size={16} className="text-blue-500" /> رقم الحالة
                </label>
                <input 
                  type="text" 
                  value={formData.caseNumber}
                  onChange={(e) => setFormData({...formData, caseNumber: e.target.value})}
                  className="w-full bg-slate-800 border-2 border-slate-700 rounded-2xl p-4 font-bold focus:border-blue-500 focus:ring-0 transition-all outline-none"
                  placeholder="997-xxx"
                />
              </div>

              {/* Distance */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-400 flex items-center gap-2">
                  <MapPin size={16} className="text-green-500" /> المسافة
                </label>
                <input 
                  type="text" 
                  value={formData.distance}
                  onChange={(e) => setFormData({...formData, distance: e.target.value})}
                  className="w-full bg-slate-800 border-2 border-slate-700 rounded-2xl p-4 font-bold focus:border-green-500 focus:ring-0 transition-all outline-none"
                />
              </div>

              {/* ETA */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-400 flex items-center gap-2">
                  <Clock size={16} className="text-yellow-500" /> الوقت المتوقع لسيارة الإسعاف
                </label>
                <input 
                  type="text" 
                  value={formData.eta}
                  onChange={(e) => setFormData({...formData, eta: e.target.value})}
                  className="w-full bg-slate-800 border-2 border-slate-700 rounded-2xl p-4 font-bold focus:border-yellow-500 focus:ring-0 transition-all outline-none"
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className={`w-full py-6 rounded-3xl text-2xl font-black flex items-center justify-center gap-4 transition-all shadow-xl active:scale-95 ${
                loading ? "bg-slate-700" : "bg-red-600 hover:bg-red-500 shadow-red-900/20"
              }`}
            >
              {loading ? "جاري الإرسال..." : (
                <>
                  <span>إرسال النداء (إخطار فزعة)</span>
                  <Send size={24} />
                </>
              )}
            </button>
          </form>

          {/* Feedback Status */}
          {status.type && (
            <div className={`mt-8 p-5 rounded-2xl flex items-center gap-4 animate-in slide-in-from-top-4 duration-300 ${
              status.type === 'success' ? "bg-green-500/10 border border-green-500/50 text-green-400" : "bg-red-500/10 border border-red-500/50 text-red-400"
            }`}>
              {status.type === 'success' ? <CheckCircle size={24} /> : <XCircle size={24} />}
              <p className="font-bold">{status.message}</p>
            </div>
          )}
        </div>

        {/* Info Column */}
        <div className="space-y-6">
          <div className="bg-slate-900/50 rounded-3xl p-6 border border-slate-800">
            <h3 className="text-lg font-black mb-4">كيف يعمل المحاكي؟</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              هذه الواحدة تحاكي نظام إرسال البلاغات في مركز عمليات الهلال الأحمر السعودي. عند الضغط على الزر:
            </p>
            <ul className="text-sm text-slate-300 space-y-3">
              <li className="flex gap-2">
                <div className="bg-slate-800 p-1 rounded h-fit text-slate-500 font-mono">1</div>
                <span>يتم إرسال طلب POST إلى الخادم.</span>
              </li>
              <li className="flex gap-2">
                <div className="bg-slate-800 p-1 rounded h-fit text-slate-500 font-mono">2</div>
                <span>يقوم الخادم بتوزيع البلاغ عبر Socket.io.</span>
              </li>
              <li className="flex gap-2">
                <div className="bg-slate-800 p-1 rounded h-fit text-slate-500 font-mono">3</div>
                <span>يظهر البلاغ فوراً في واجهة الممارسين.</span>
              </li>
            </ul>
          </div>

          <div className="bg-slate-900/50 rounded-3xl p-6 border border-slate-800 border-dashed border-red-900/30">
            <div className="flex items-center gap-3 text-red-400 mb-2 font-bold">
              <AlertTriangle size={18} />
              <span>تحذير الاستخدام</span>
            </div>
            <p className="text-slate-500 text-xs italic leading-relaxed">
              هذا المحاكي مخصص لغايات التجربة والنموذج الأولي فقط (MVP). لا ترسل بلاغات وهمية في بيئة الإنتاج الحقيقية.
            </p>
          </div>
        </div>
      </main>

      <footer className="max-w-4xl mx-auto mt-12 text-center text-slate-700 text-xs font-bold uppercase tracking-widest">
        Awnk (عونك) | SRCA Prototype 2026
      </footer>
    </div>
  );
}
