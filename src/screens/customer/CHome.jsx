import { Bell, Truck } from "lucide-react";
import DeliveryMap from "../../components/common/DeliveryMap";
import PageTransition from "../../components/common/PageTransition";

export default function CHome({ setView }) {
  return (
    <PageTransition>
      <div>
        <div className="bg-gray-950 text-white p-5 pt-safe-header">
          <div className="flex items-center justify-between mb-5">
            <div>
              <p className="text-gray-500 text-sm">مرحباً 👋</p>
              <h1 className="text-xl font-black">أحمد محمد</h1>
            </div>
            <div className="relative">
              <button className="w-10 h-10 bg-gray-800 rounded-xl flex items-center justify-center">
                <Bell size={18} />
              </button>
              <span className="absolute -top-1 -left-1 w-4 h-4 bg-red-500 rounded-full text-xs flex items-center justify-center font-bold">2</span>
            </div>
          </div>
          <div className="bg-gray-800 rounded-2xl p-5 animate-slide-up">
            <p className="text-gray-400 text-xs mb-1">خدمة التوصيل</p>
            <p className="font-black text-lg mb-4">وصّل أي شيء خلال دقائق 🏍️</p>
            <button onClick={() => setView("form")} className="w-full bg-white text-gray-950 py-3 rounded-xl font-black text-sm active:scale-95 transition-transform">
              + اطلب موتر الآن
            </button>
          </div>
        </div>
        <div className="p-4">
          <DeliveryMap progress={0.35} size={200} />
        </div>
        <div className="mx-4 mb-4 bg-blue-50 border border-blue-100 rounded-card p-4 flex items-center gap-3 animate-slide-up">
          <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
            <Truck size={17} className="text-blue-600" />
          </div>
          <div className="flex-1">
            <p className="font-black text-blue-900 text-sm">طلب نشط — ORD-002</p>
            <p className="text-blue-500 text-xs">السائق في الطريق إليك</p>
          </div>
          <button onClick={() => setView("tracking")} className="text-blue-600 text-xs font-black bg-blue-100 px-3 py-1.5 rounded-lg">تتبع</button>
        </div>
        <div className="px-4 pb-4">
          <p className="font-black text-gray-950 mb-3">اختر نوع التوصيل</p>
          <div className="grid grid-cols-3 gap-3">
            {[{ e: "📦", l: "طرد", d: "حتى 5 كغ" }, { e: "🍕", l: "طعام", d: "من المطعم" }, { e: "💊", l: "أدوية", d: "صيدليات" }].map(({ e, l, d }, i) => (
              <button
                key={l}
                onClick={() => setView("form")}
                style={{ animationDelay: `${i * 50}ms` }}
                className="bg-gray-50 border border-hairline rounded-card p-4 text-center active:scale-95 transition-transform animate-slide-up"
              >
                <div className="text-2xl mb-2">{e}</div>
                <div className="font-bold text-gray-950 text-sm">{l}</div>
                <div className="text-gray-400 text-xs">{d}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
