import { Package, Bike, DollarSign, Users } from "lucide-react";
import Badge from "../../components/common/Badge";
import PageTransition from "../../components/common/PageTransition";
import { SkeletonLine } from "../../components/common/Skeleton";
import { EmptyState, ErrorState } from "../../components/common/StateViews";
import { useAsyncData } from "../../hooks/useAsyncData";
import { ORDERS, fetchMock } from "../../data/mock-data";

export default function AdminOverview() {
  const { data, status, error, reload } = useAsyncData(() => fetchMock(ORDERS, { failRate: 0.1 }));

  const stats = [
    { label: "الطلبات اليوم", value: "23", sub: "+4 ساعة", Icon: Package },
    { label: "سائقون نشطون", value: "3", sub: "من أصل 4", Icon: Bike },
    { label: "الإيرادات (ج.س)", value: "18,240", sub: "+2,100 أسبوع", Icon: DollarSign },
    { label: "العملاء", value: "89", sub: "+5 أسبوع", Icon: Users },
  ];

  return (
    <PageTransition>
      <div className="p-5 space-y-5">
        <div>
          <h1 className="text-xl font-black text-gray-950">نظرة عامة</h1>
          <p className="text-gray-400 text-xs mt-0.5">السبت، 4 يوليو 2026</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {stats.map(({ label, value, sub, Icon: Ic }, i) => (
            <div
              key={label}
              className="bg-white rounded-card p-4 border border-hairline animate-slide-up"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-400 text-xs mb-1">{label}</p>
                  <p className="text-2xl font-black text-gray-950">{value}</p>
                  <p className="text-gray-300 text-xs mt-0.5">{sub}</p>
                </div>
                <div className="w-9 h-9 bg-gray-100 rounded-xl flex items-center justify-center">
                  <Ic size={16} className="text-gray-600" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-card border border-hairline overflow-hidden">
          <div className="px-5 py-4 border-b border-hairline-soft flex items-center justify-between">
            <h2 className="font-black text-gray-950">أحدث الطلبات</h2>
            <span className="text-xs text-gray-400 bg-gray-50 px-3 py-1 rounded-pill">آخر 5 طلبات</span>
          </div>

          {status === "loading" && (
            <div className="p-5 space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="skeleton w-9 h-9 rounded-xl flex-shrink-0" />
                  <div className="flex-1 space-y-2">
                    <SkeletonLine className="w-2/3" />
                    <SkeletonLine className="w-1/3" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {status === "error" && <ErrorState message={error?.message} onRetry={reload} />}

          {status === "success" && data.length === 0 && (
            <EmptyState icon={Package} title="لا توجد طلبات بعد" subtitle="ستظهر هنا أحدث الطلبات فور وصولها" />
          )}

          {status === "success" &&
            data.length > 0 &&
            data.map((o, i) => (
              <div
                key={o.id}
                className={`px-5 py-4 flex items-center gap-3 animate-fade-in ${i < data.length - 1 ? "border-b border-hairline-softer" : ""}`}
              >
                <div className="w-9 h-9 bg-gray-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Package size={15} className="text-gray-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-gray-950 text-sm">{o.customer}</span>
                    <span className="font-black text-gray-950 text-sm">{o.price} ج.س</span>
                  </div>
                  <div className="flex justify-between items-center mt-0.5">
                    <span className="text-gray-400 text-xs truncate">{o.pickup} ← {o.dropoff}</span>
                    <Badge status={o.status} />
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </PageTransition>
  );
}
