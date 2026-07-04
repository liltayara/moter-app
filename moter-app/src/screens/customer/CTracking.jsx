import { useState } from "react";
import { Star, Phone } from "lucide-react";
import DeliveryMap from "../../components/common/DeliveryMap";
import PageTransition from "../../components/common/PageTransition";

export default function CTracking({ setView, progress }) {
  const eta = Math.max(1, Math.round((1 - progress) * 15));
  const done = progress >= 1;
  const [rating, setRating] = useState(0);
  return (
    <PageTransition>
      <div>
        <div className={`text-white p-5 pt-safe-header transition-colors ${done ? "bg-green-800" : "bg-gray-950"}`}>
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-black">{done ? "تم التوصيل! ✅" : "جاري التوصيل"}</h2>
              <p className="text-sm mt-1 opacity-60">{done ? "شكراً لاستخدامك موتر" : `الوصول خلال ~${eta} دقيقة`}</p>
            </div>
            {!done && <div className="text-right"><p className="text-3xl font-black">{eta}</p><p className="text-xs opacity-50">دقيقة</p></div>}
          </div>
        </div>
        <div className="p-4 space-y-4">
          <DeliveryMap progress={progress} size={240} showDriver={!done} />
          {!done && (
            <div>
              <div className="flex justify-between text-xs text-gray-400 mb-1.5"><span>نقطة الاستلام</span><span>نقطة التسليم</span></div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-gray-950 rounded-full transition-all duration-300" style={{ width: `${progress * 100}%` }} />
              </div>
            </div>
          )}
          {!done ? (
            <div className="bg-white border border-hairline rounded-card p-4 flex items-center gap-3">
              <div className="w-14 h-14 bg-gray-950 text-white rounded-2xl flex items-center justify-center text-2xl font-black flex-shrink-0">م</div>
              <div className="flex-1">
                <div className="font-black text-gray-950">محمود حسن</div>
                <div className="flex items-center gap-1 mt-0.5">
                  <Star size={12} className="text-amber-400 fill-amber-400" />
                  <span className="text-sm text-gray-500">4.6 • Honda Wave</span>
                </div>
              </div>
              <button className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                <Phone size={17} className="text-gray-700" />
              </button>
            </div>
          ) : (
            <div className="text-center py-6 bg-white border border-hairline rounded-card animate-pop-in">
              <div className="text-5xl mb-4">🎉</div>
              <p className="font-black text-gray-950 text-lg mb-1">تم توصيل طلبك!</p>
              <p className="text-gray-400 text-sm mb-5">قيّم تجربتك مع السائق محمود</p>
              <div className="flex justify-center gap-2 mb-5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button key={s} onClick={() => setRating(s)} className="text-3xl transition-transform active:scale-110">
                    {s <= rating ? "⭐" : "☆"}
                  </button>
                ))}
              </div>
              <button onClick={() => setView("home")} className="bg-gray-950 text-white px-8 py-3 rounded-xl font-black">
                العودة للرئيسية
              </button>
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
}
