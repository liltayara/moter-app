import { Package, Star, Bell, Settings, LogOut, ChevronRight } from "lucide-react";
import PageTransition from "../../components/common/PageTransition";

export default function CProfile({ onLogout }) {
  const items = [
    { Icon: Package, label: "طلباتي", sub: "12 طلب" },
    { Icon: Star, label: "تقييماتي", sub: "4.8 ★" },
    { Icon: Bell, label: "الإشعارات", sub: "" },
    { Icon: Settings, label: "الإعدادات", sub: "" },
  ];
  return (
    <PageTransition>
      <div>
        <div className="bg-gray-950 text-white p-8 pt-safe-header text-center">
          <div className="w-20 h-20 bg-white text-gray-950 rounded-3xl flex items-center justify-center text-3xl font-black mx-auto mb-3">أ</div>
          <h2 className="text-xl font-black">أحمد محمد</h2>
          <p className="text-gray-500 text-sm">ahmed@mail.com</p>
        </div>
        <div className="p-5 space-y-3">
          {items.map(({ Icon: Ic, label, sub }) => (
            <button key={label} className="w-full bg-white border border-hairline rounded-xl p-4 flex items-center gap-3 active:bg-gray-50">
              <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center"><Ic size={17} className="text-gray-700" /></div>
              <span className="font-bold text-gray-950 flex-1 text-right">{label}</span>
              {sub && <span className="text-gray-400 text-sm">{sub}</span>}
              <ChevronRight size={15} className="text-gray-300" style={{ transform: "scaleX(-1)" }} />
            </button>
          ))}
          <button onClick={onLogout} className="w-full bg-red-50 border border-red-100 rounded-xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center"><LogOut size={17} className="text-red-500" /></div>
            <span className="font-bold text-red-600 flex-1 text-right">تسجيل الخروج</span>
          </button>
        </div>
      </div>
    </PageTransition>
  );
}
