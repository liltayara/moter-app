import { ArrowLeft, CheckCircle } from "lucide-react";
import DeliveryMap from "../../components/common/DeliveryMap";
import PageTransition from "../../components/common/PageTransition";

export default function CPreview({ setView, form }) {
  const dist = 3.8, price = Math.max(dist * 12, 20);
  return (
    <PageTransition>
      <div>
        <div className="bg-gray-950 text-white p-5 pt-safe-header">
          <button onClick={() => setView("form")} className="flex items-center gap-2 text-gray-400 text-sm mb-4">
            <ArrowLeft size={16} style={{ transform: "scaleX(-1)" }} /> رجوع
          </button>
          <h2 className="text-xl font-black">تفاصيل الطلب</h2>
        </div>
        <div className="p-5 space-y-4">
          <DeliveryMap progress={0} size={190} showDriver={false} />
          <div className="bg-white border border-hairline rounded-card p-5 animate-slide-up">
            <div className="flex items-start gap-4 pb-4 border-b border-hairline-soft">
              <div className="flex flex-col items-center gap-1 mt-1 flex-shrink-0">
                <div className="w-3 h-3 bg-gray-950 rounded-full" />
                <div className="w-0.5 h-8 bg-gray-200" />
                <div className="w-3 h-3 bg-gray-400 rounded-sm" />
              </div>
              <div className="flex-1 space-y-4">
                <div><p className="text-xs text-gray-400">من</p><p className="font-black text-gray-950">{form.pickup || "السوق المركزي"}</p></div>
                <div><p className="text-xs text-gray-400">إلى</p><p className="font-black text-gray-950">{form.dropoff || "حي النزهة"}</p></div>
              </div>
            </div>
            <div className="pt-4 grid grid-cols-3 gap-2 text-center">
              {[[dist, "كيلومتر"], ["~15", "دقيقة"], [price, "ج.س"]].map(([v, l]) => (
                <div key={l}><p className="text-2xl font-black text-gray-950">{v}</p><p className="text-xs text-gray-400">{l}</p></div>
              ))}
            </div>
          </div>
          <div className="bg-gray-50 rounded-card p-4 text-sm">
            <div className="flex justify-between py-1.5 text-gray-500">
              <span>{dist} كم × 12 ج.س</span>
              <span>{dist * 12} ج.س</span>
            </div>
            <div className="flex justify-between py-1.5 border-t border-hairline-strong font-black text-gray-950 mt-1">
              <span>الإجمالي</span>
              <span>{price} ج.س</span>
            </div>
          </div>
          <div className="flex items-center gap-2.5 bg-green-50 border border-green-100 rounded-xl p-3 animate-slide-up">
            <CheckCircle size={16} className="text-green-600 flex-shrink-0" />
            <p className="text-green-800 text-sm font-semibold">3 سائقون متاحون الآن في منطقتك</p>
          </div>
          <button onClick={() => setView("tracking")} className="w-full bg-gray-950 text-white py-4 rounded-xl font-black text-base active:scale-95 transition-transform">
            تأكيد الطلب — {price} ج.س
          </button>
        </div>
      </div>
    </PageTransition>
  );
}
