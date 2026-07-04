import { CheckCircle, History } from "lucide-react";
import Badge from "../../components/common/Badge";
import DeliveryMap from "../../components/common/DeliveryMap";
import PageTransition from "../../components/common/PageTransition";
import { SkeletonList } from "../../components/common/Skeleton";
import { EmptyState, ErrorState } from "../../components/common/StateViews";
import { useAsyncData } from "../../hooks/useAsyncData";
import { ORDERS, fetchMock } from "../../data/mock-data";

export default function DDashboard({ online, setOnline, setView, activeOrder, delProgress }) {
  const { data, status, error, reload } = useAsyncData(() => fetchMock(ORDERS, { failRate: 0.1 }));
  const recentDelivered = data ? data.filter((o) => o.status === "delivered").slice(0, 3) : [];
  const pendingCount = data ? data.filter((o) => o.status === "pending").length : 0;

  return (
    <PageTransition>
      <div>
        <div className={`text-white p-5 pt-safe-header transition-colors duration-500 ${online ? "bg-gray-950" : "bg-gray-600"}`}>
          <div className="flex items-center justify-between mb-5">
            <div>
              <h1 className="text-xl font-black">كريم علي</h1>
              <div className="flex items-center gap-2 mt-0.5">
                <div className={`w-2 h-2 rounded-full ${online ? "bg-green-400" : "bg-gray-400"}`} />
                <span className="text-sm opacity-60">{online ? "متصل ونشط" : "غير متصل"}</span>
              </div>
            </div>
            <button
              onClick={() => setOnline(!online)}
              className={`relative w-16 h-8 rounded-full transition-colors ${online ? "bg-green-500" : "bg-gray-700"}`}
            >
              <div className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow-md transition-all duration-300 ${online ? "left-9" : "left-1"}`} />
            </button>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[["7", "رحلات اليوم"], ["420", "ج.س اليوم"], ["4.8 ★", "تقييمي"]].map(([v, l]) => (
              <div key={l} className="bg-white/10 rounded-xl p-3 text-center">
                <p className="font-black text-sm">{v}</p>
                <p className="text-xs opacity-50 mt-0.5">{l}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="p-4 space-y-4">
          {activeOrder ? (
            <div className="bg-blue-50 border border-blue-100 rounded-card p-4 animate-slide-up">
              <div className="flex justify-between items-center mb-3">
                <p className="font-black text-blue-900">طلب نشط</p>
                <Badge status="in_transit" />
              </div>
              <DeliveryMap progress={delProgress} size={160} />
              <button onClick={() => setView("delivery")} className="w-full mt-3 bg-gray-950 text-white py-3 rounded-xl font-black text-sm active:scale-95 transition-transform">
                إدارة التوصيل الآن
              </button>
            </div>
          ) : status === "loading" ? (
            <div className="skeleton h-32" />
          ) : status === "error" ? (
            <ErrorState message={error?.message} onRetry={reload} />
          ) : online ? (
            <div className="bg-green-50 border border-green-100 rounded-card p-6 text-center animate-slide-up">
              <div className="text-4xl mb-3">🏍️</div>
              <p className="font-black text-green-900">أنت متاح لاستقبال الطلبات</p>
              <p className="text-green-600 text-sm mt-1 mb-4">{pendingCount} طلبات في انتظارك</p>
              <button onClick={() => setView("orders")} className="bg-gray-950 text-white px-8 py-3 rounded-xl font-black text-sm">عرض الطلبات</button>
            </div>
          ) : (
            <div className="bg-gray-50 border border-hairline rounded-card p-6 text-center animate-slide-up">
              <div className="text-4xl mb-3">😴</div>
              <p className="font-black text-gray-600">أنت غير متصل</p>
              <p className="text-gray-400 text-sm mt-1">فعّل التبديل أعلاه لاستقبال الطلبات</p>
            </div>
          )}

          <div>
            <p className="font-black text-gray-950 mb-3">آخر رحلاتي</p>
            {status === "loading" && <SkeletonList count={3} />}
            {status === "error" && !activeOrder && null}
            {status === "success" && recentDelivered.length === 0 && (
              <EmptyState icon={History} title="لا توجد رحلات مكتملة بعد" subtitle="ستظهر رحلاتك المكتملة هنا" />
            )}
            {status === "success" && recentDelivered.length > 0 && (
              <div className="space-y-2">
                {recentDelivered.map((o) => (
                  <div key={o.id} className="bg-white border border-hairline rounded-xl p-4 flex items-center gap-3 animate-fade-in">
                    <div className="w-9 h-9 bg-green-50 rounded-xl flex items-center justify-center flex-shrink-0">
                      <CheckCircle size={16} className="text-green-500" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold text-gray-950 truncate">{o.pickup} ← {o.dropoff}</p>
                      <p className="text-xs text-gray-400">{o.time} • {o.distance} كم</p>
                    </div>
                    <span className="font-black text-gray-950 text-sm">{o.price} ج.س</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
