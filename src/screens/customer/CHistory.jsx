import { History } from "lucide-react";
import Badge from "../../components/common/Badge";
import PageTransition from "../../components/common/PageTransition";
import { SkeletonList } from "../../components/common/Skeleton";
import { EmptyState, ErrorState } from "../../components/common/StateViews";
import { useAsyncData } from "../../hooks/useAsyncData";
import { ORDERS, fetchMock } from "../../data/mock-data";

export default function CHistory() {
  const { data, status, error, reload } = useAsyncData(() => fetchMock(ORDERS, { failRate: 0.1 }));

  return (
    <PageTransition>
      <div>
        <div className="bg-gray-950 text-white p-5 pt-safe-header">
          <h2 className="text-xl font-black">طلباتي</h2>
          <p className="text-gray-400 text-sm mt-1">سجل جميع طلباتك</p>
        </div>
        <div className="p-4">
          {status === "loading" && <SkeletonList count={3} />}
          {status === "error" && <ErrorState message={error?.message} onRetry={reload} />}
          {status === "success" && data.length === 0 && (
            <EmptyState icon={History} title="لا توجد طلبات سابقة" subtitle="طلباتك ستظهر هنا بمجرد إنشاء أول طلب" />
          )}
          {status === "success" && data.length > 0 && (
            <div className="space-y-3">
              {data.map((o, i) => (
                <div
                  key={o.id}
                  className="bg-white border border-hairline rounded-card p-4 animate-slide-up"
                  style={{ animationDelay: `${i * 40}ms` }}
                >
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-xs font-mono text-gray-400 bg-gray-50 px-2 py-0.5 rounded-lg">{o.id}</span>
                    <Badge status={o.status} />
                  </div>
                  <div className="flex items-start gap-3 mb-3">
                    <div className="flex flex-col items-center gap-1 mt-1 flex-shrink-0">
                      <div className="w-2.5 h-2.5 bg-gray-950 rounded-full" />
                      <div className="w-px h-5 bg-gray-200" />
                      <div className="w-2.5 h-2.5 bg-gray-400 rounded-sm" />
                    </div>
                    <div className="space-y-2">
                      <p className="text-sm font-bold text-gray-950">{o.pickup}</p>
                      <p className="text-sm text-gray-500">{o.dropoff}</p>
                    </div>
                  </div>
                  <div className="flex justify-between pt-3 border-t border-hairline-soft text-xs">
                    <span className="text-gray-400">{o.time} • {o.item}</span>
                    <span className="font-black text-gray-950">{o.price} ج.س</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
}
