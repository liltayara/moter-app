import { Bike, User, Shield, ChevronRight } from "lucide-react";
import PageTransition from "../components/common/PageTransition";

export default function WelcomeScreen({ onSelect }) {
  const roles = [
    { r: "customer", Icon: User,  title: "عميل",  desc: "اطلب توصيل وتتبع طلبك لحظة بلحظة", dark: true },
    { r: "driver",   Icon: Bike,  title: "سائق",  desc: "استقبل الطلبات واكسب يومياً",        dark: false },
    { r: "admin",    Icon: Shield, title: "إدارة", desc: "تحكم كامل في المنصة والبيانات",     dark: false },
  ];

  return (
    <PageTransition>
      <div className="min-h-screen bg-white flex flex-col" dir="rtl">
        <div className="bg-gray-950 text-white flex flex-col items-center justify-center py-16 px-6 safe-top">
          <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center mb-5 shadow-lg animate-pop-in">
            <Bike size={36} className="text-gray-950" />
          </div>
          <h1 className="text-4xl font-black tracking-tight animate-fade-in">موتر</h1>
          <p className="text-gray-400 mt-2 text-sm font-medium animate-fade-in">توصيل فوري • بالموتوسيكل</p>
        </div>

        <div className="flex-1 px-5 py-8 flex flex-col gap-3">
          <p className="text-xs font-bold text-gray-400 text-center uppercase tracking-widest mb-2">اختر نوع حسابك</p>
          {roles.map(({ r, Icon, title, desc, dark }, i) => (
            <button
              key={r}
              onClick={() => onSelect(r)}
              style={{ borderColor: !dark ? "#E8E8E8" : undefined, animationDelay: `${i * 60}ms` }}
              className={`w-full p-5 rounded-card border-2 flex items-center gap-4 transition-all active:scale-95 animate-slide-up ${
                dark ? "bg-gray-950 border-gray-950 text-white" : "bg-white border-gray-150 text-gray-950"
              }`}
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${dark ? "bg-white/10" : "bg-gray-100"}`}>
                <Icon size={22} className={dark ? "text-white" : "text-gray-700"} />
              </div>
              <div className="flex-1 text-right">
                <div className="font-bold text-lg leading-tight">{title}</div>
                <div className={`text-sm mt-0.5 ${dark ? "text-gray-400" : "text-gray-500"}`}>{desc}</div>
              </div>
              <ChevronRight size={18} className={dark ? "text-gray-500" : "text-gray-300"} style={{ transform: "scaleX(-1)" }} />
            </button>
          ))}
        </div>
        <p className="text-center text-gray-300 text-xs pb-6 safe-bottom">موتر للتوصيل © 2026 — v1.0</p>
      </div>
    </PageTransition>
  );
}
