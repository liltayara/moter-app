import PageTransition from "../../components/common/PageTransition";

export default function DEarnings() {
  const days = ["أحد", "اثن", "ثلا", "أرب", "خمس", "جمع", "سبت"];
  const vals = [180, 250, 320, 290, 380, 420, 0];
  const max = Math.max(...vals);
  return (
    <PageTransition>
      <div>
        <div className="bg-gray-950 text-white p-5 pt-safe-header">
          <h2 className="text-xl font-black">أرباحي</h2>
          <div className="mt-4">
            <p className="text-4xl font-black">1,840</p>
            <p className="text-gray-400 text-sm mt-0.5">جنيه سوداني هذا الأسبوع</p>
          </div>
        </div>
        <div className="p-5 space-y-4">
          <div className="bg-white border border-hairline rounded-card p-5">
            <p className="font-black text-gray-950 mb-4">الأرباح اليومية</p>
            <div className="flex items-end gap-2 h-28">
              {days.map((d, i) => (
                <div key={d} className="flex-1 flex flex-col items-center gap-1.5">
                  <div className="w-full flex flex-col justify-end" style={{ height: 96 }}>
                    <div
                      className={`w-full rounded-t-lg transition-all duration-500 ${i === 5 ? "bg-gray-950" : "bg-gray-100"}`}
                      style={{ height: max > 0 ? `${(vals[i] / max) * 90}%` : "4px", minHeight: vals[i] > 0 ? 8 : 4 }}
                    />
                  </div>
                  <span className="text-xs text-gray-400 font-medium">{d}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[["إجمالي الأرباح", "18,240 ج.س"], ["هذا الشهر", "3,200 ج.س"], ["هذا الأسبوع", "1,840 ج.س"], ["اليوم", "420 ج.س"]].map(([l, v]) => (
              <div key={l} className="bg-gray-50 rounded-card p-4">
                <p className="text-gray-400 text-xs mb-1">{l}</p>
                <p className="font-black text-gray-950">{v}</p>
              </div>
            ))}
          </div>
          <div className="bg-white border border-hairline rounded-card p-4">
            <p className="font-black text-gray-950 mb-3">إجمالي الرحلات</p>
            {[["رحلات اليوم", "7"], ["رحلات الأسبوع", "34"], ["رحلات الشهر", "156"], ["إجمالي الرحلات", "234"]].map(([l, v]) => (
              <div key={l} className="flex justify-between py-2.5 border-b border-hairline-soft last:border-0 text-sm">
                <span className="text-gray-500">{l}</span>
                <span className="font-black text-gray-950">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
