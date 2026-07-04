import { Phone, Navigation } from "lucide-react";
import DeliveryMap from "../../components/common/DeliveryMap";
import PageTransition from "../../components/common/PageTransition";

export default function DActive({ order, progress, setView, setActiveOrder }) {
  const done = progress >= 1;
  const eta = Math.max(1, Math.round((1 - progress) * 15));
  const finish = () => { setActiveOrder(null); setView("dashboard"); };
  return (
    <PageTransition>
      <div>
        <div className={`text-white p-5 pt-safe-header transition-colors ${done ? "bg-green-800" : "bg-gray-950"}`}>
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm opacity-60">جاري توصيل</p>
              <h2 className="text-xl font-black">{order.id}</h2>
            </div>
            <div className="text-left">
              <p className="text-3xl font-black">{done ? "✓" : eta}</p>
              <p className="text-xs opacity-50">{done ? "اكتمل" : "دقيقة"}</p>
            </div>
          </div>
        </div>
        <div className="p-4 space-y-4">
          <DeliveryMap progress={progress} size={240} showDriver={!done} />
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-gray-950 rounded-full transition-all duration-300" style={{ width: `${progress * 100}%` }} />
          </div>
          <div className="bg-white border border-hairline rounded-card p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center font-black text-gray-950 text-xl flex-shrink-0">
                {order.customer[0]}
              </div>
              <div className="flex-1">
                <p className="font-black text-gray-950">{order.customer}</p>
                <p className="text-gray-400 text-sm">{order.item}</p>
              </div>
              <button className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                <Phone size={17} className="text-gray-700" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm">
              {[["الاستلام", order.pickup], ["التسليم", order.dropoff]].map(([k, v]) => (
                <div key={k} className="bg-gray-50 rounded-xl p-3">
                  <p className="text-gray-400 text-xs">{k}</p>
                  <p className="font-bold text-gray-950">{v}</p>
                </div>
              ))}
            </div>
          </div>
          {done ? (
            <button onClick={finish} className="w-full bg-green-600 text-white py-4 rounded-xl font-black text-base active:scale-95 transition-transform">
              ✓ تأكيد إتمام التوصيل
            </button>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              <button className="bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold text-sm">الدعم الفني</button>
              <button className="bg-gray-950 text-white py-3 rounded-xl font-black text-sm flex items-center justify-center gap-2">
                <Navigation size={15} /> التنقل
              </button>
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
}
