import { Star, Bike, Wallet, Package, Settings, LogOut, ChevronRight } from "lucide-react";
import PageTransition from "../../components/common/PageTransition";
import { DRIVERS } from "../../data/mock-data";

export default function DProfile({ onLogout, online, setOnline }) {
  const d = DRIVERS[0];
  return (
    <PageTransition>
      <div>
        <div className="bg-gray-950 text-white p-8 pt-safe-header text-center">
          <div className="w-20 h-20 bg-white text-gray-950 rounded-3xl flex items-center justify-center text-3xl font-black mx-auto mb-3">{d.av}</div>
          <h2 className="text-xl font-black">{d.name}</h2>
          <p className="text-gray-500 text-sm" dir="ltr">{d.phone}</p>
          <div className="flex justify-center items-center gap-1 mt-2">
            <Star size={14} className="text-amber-400 fill-amber-400" />
            <span className="text-amber-400 font-black">{d.rating}</span>
            <span className="text-gray-500 text-sm">({d.deliveries} رحلة)</span>
          </div>
        </div>
        <div className="p-5 space-y-3">
          <div className="bg-white border border-hairline rounded-xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center"><Bike size={17} className="text-gray-700" /></div>
              <span className="font-bold text-gray-950">الحالة</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-400">{online ? "متصل" : "غير متصل"}</span>
              <button onClick={() => setOnline(!online)} className={`relative w-12 h-6 rounded-full transition-colors ${online ? "bg-green-500" : "bg-gray-200"}`}>
                <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all ${online ? "left-6" : "left-0.5"}`} />
              </button>
            </div>
          </div>
          {[{ Icon: Wallet, l: "أرباحي الإجمالية", s: "18,240 ج.س" }, { Icon: Package, l: "إجمالي الرحلات", s: `${d.deliveries} رحلة` }, { Icon: Settings, l: "الإعدادات", s: "" }].map(({ Icon: Ic, l, s }) => (
            <button key={l} className="w-full bg-white border border-hairline rounded-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center"><Ic size={17} className="text-gray-700" /></div>
              <span className="font-bold text-gray-950 flex-1 text-right">{l}</span>
              {s && <span className="text-gray-500 font-bold text-sm">{s}</span>}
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
