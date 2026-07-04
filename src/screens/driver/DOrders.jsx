import { Package } from "lucide-react";
import PageTransition from "../../components/common/PageTransition";
import { EmptyState } from "../../components/common/StateViews";

export default function DOrders({ pending, setView, setActiveOrder, setDelProgress }) {
  const accept = (o) => { setActiveOrder(o); setDelProgress(0); setView("delivery"); };
  return (
    <PageTransition>
      <div>
        <div className="bg-gray-950 text-white p-5 pt-safe-header">
          <h2 className="text-xl font-black">الطلبات المتاحة</h2>
          <p className="text-gray-400 text-sm mt-1">{pending.length} طلبات في منطقتك الآن</p>
        </div>
        <div className="p-4 space-y-4">
          {pending.length === 0 && (
            <EmptyState icon={Package} title="لا توجد طلبات متاحة حاليًا" subtitle="سنعلمك فور توفر طلب جديد في منطقتك" />
          )}
          {pending.map((o, i) => (
            <div
              key={o.id}
              className="bg-white border-2 border-hairline rounded-card overflow-hidden animate-slide-up"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className="p-4">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="font-black text-gray-950 text-base">{o.customer}</p>
                    <p className="text-gray-400 text-xs">{o.item}</p>
                  </div>
                  <div className="text-left">
                    <p className="text-2xl font-black text-gray-950">{o.price}</p>
                    <p className="text-xs text-gray-400">جنيه سوداني</p>
                  </div>
                </div>
                <div className="space-y-2.5 py-3 border-y border-hairline-soft">
                  <div className="flex items-center gap-2.5">
                    <div className="w-2.5 h-2.5 bg-gray-950 rounded-full flex-shrink-0" />
                    <p className="text-sm font-semibold text-gray-950">{o.pickup}</p>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <div className="w-2.5 h-2.5 bg-gray-400 rounded-sm flex-shrink-0" />
                    <p className="text-sm text-gray-500">{o.dropoff}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-3 text-xs text-gray-400">
                  <span>📍 {o.distance} كم</span>
                  <span>⏱ ~{Math.round(o.distance * 4)} دقيقة</span>
                  <span>🕐 {o.time}</span>
                </div>
              </div>
              <div className="grid grid-cols-2 border-t border-hairline">
                <button className="py-3.5 text-gray-400 font-semibold text-sm border-l border-hairline active:bg-gray-50">
                  تجاهل
                </button>
                <button onClick={() => accept(o)} className="py-3.5 bg-gray-950 text-white font-black text-sm active:bg-gray-800 transition-colors">
                  قبول الطلب
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
