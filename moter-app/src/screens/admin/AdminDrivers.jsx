import { Plus, Phone, Bike } from "lucide-react";
import Badge from "../../components/common/Badge";
import PageTransition from "../../components/common/PageTransition";
import { SkeletonList } from "../../components/common/Skeleton";
import { EmptyState, ErrorState } from "../../components/common/StateViews";
import { useAsyncData } from "../../hooks/useAsyncData";
import { DRIVERS, fetchMock } from "../../data/mock-data";

export default function AdminDrivers() {
  const { data, status, error, reload } = useAsyncData(() => fetchMock(DRIVERS, { failRate: 0.1 }));

  return (
    <PageTransition>
      <div className="p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-black text-gray-950">السائقون</h1>
          <button className="bg-gray-950 text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-1.5 active:scale-95 transition-transform">
            <Plus size={15} /> إضافة سائق
          </button>
        </div>

        {status === "loading" && <SkeletonList count={4} />}
        {status === "error" && <ErrorState message={error?.message} onRetry={reload} />}
        {status === "success" && data.length === 0 && (
          <EmptyState icon={Bike} title="لا يوجد سائقون بعد" subtitle="أضف أول سائق للبدء باستقبال الطلبات" />
        )}

        {status === "success" && data.length > 0 && (
          <div className="space-y-3">
            {data.map((d, i) => (
              <div
                key={d.id}
                className="bg-white rounded-card border border-hairline p-4 animate-slide-up"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-12 h-12 bg-gray-950 text-white rounded-2xl flex items-center justify-center text-xl font-black flex-shrink-0">
                    {d.av}
                  </div>
                  <div className="flex-1">
                    <div className="font-black text-gray-950">{d.name}</div>
                    <div className="text-gray-400 text-xs" dir="ltr">{d.phone}</div>
                    <div className="mt-1.5"><Badge status={d.status} /></div>
                  </div>
                  <button className="w-9 h-9 bg-gray-50 rounded-xl flex items-center justify-center active:scale-90 transition-transform">
                    <Phone size={15} className="text-gray-600" />
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center">
                  {[[d.rating, "تقييم"], [d.deliveries, "رحلة"], [d.earnings.toLocaleString(), "ج.س"]].map(([v, l]) => (
                    <div key={l} className="bg-gray-50 rounded-xl p-2.5">
                      <div className="font-black text-gray-950 text-sm">{v}</div>
                      <div className="text-gray-400 text-xs">{l}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </PageTransition>
  );
}
