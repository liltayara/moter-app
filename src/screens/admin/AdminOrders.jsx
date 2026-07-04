import { useState } from "react";
import { Plus, Package } from "lucide-react";
import Badge from "../../components/common/Badge";
import PageTransition from "../../components/common/PageTransition";
import { SkeletonList } from "../../components/common/Skeleton";
import { EmptyState, ErrorState } from "../../components/common/StateViews";
import { useAsyncData } from "../../hooks/useAsyncData";
import { ORDERS, fetchMock } from "../../data/mock-data";

const FILTERS = [
  { id: "all", label: "الكل" },
  { id: "pending", label: "قيد الانتظار" },
  { id: "in_transit", label: "جاري التوصيل" },
  { id: "delivered", label: "تم التوصيل" },
];

export default function AdminOrders() {
  const [filter, setFilter] = useState("all");
  const { data, status, error, reload } = useAsyncData(() => fetchMock(ORDERS, { failRate: 0.1 }));

  const shown = data ? (filter === "all" ? data : data.filter((o) => o.status === filter)) : [];

  return (
    <PageTransition>
      <div className="p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-black text-gray-950">الطلبات</h1>
          <button className="bg-gray-950 text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-1.5 active:scale-95 transition-transform">
            <Plus size={15} /> طلب جديد
          </button>
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`px-3.5 py-2 rounded-pill text-xs font-bold whitespace-nowrap transition-colors ${
                filter === f.id ? "bg-gray-950 text-white" : "bg-white border border-hairline text-gray-500"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {status === "loading" && <SkeletonList count={4} />}
        {status === "error" && <ErrorState message={error?.message} onRetry={reload} />}
        {status === "success" && shown.length === 0 && (
          <EmptyState icon={Package} title="لا توجد طلبات مطابقة" subtitle="جرّب اختيار فلتر آخر أو أعد التحميل لاحقًا" />
        )}

        {status === "success" && shown.length > 0 && (
          <div className="space-y-3">
            {shown.map((o, i) => (
              <div
                key={o.id}
                className="bg-white rounded-card border border-hairline p-4 animate-slide-up"
                style={{ animationDelay: `${i * 40}ms` }}
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-black text-gray-950 text-sm">{o.id}</p>
                    <p className="text-gray-400 text-xs">{o.customer}</p>
                  </div>
                  <Badge status={o.status} />
                </div>
                <div className="text-sm text-gray-600">{o.pickup} ← {o.dropoff}</div>
                <div className="flex justify-between mt-3 pt-3 border-t border-hairline-soft text-xs text-gray-400">
                  <span>{o.distance} كم • {o.time}</span>
                  <span>{o.item}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </PageTransition>
  );
}
