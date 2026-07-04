import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import PageTransition from "../../components/common/PageTransition";
import FormField from "../../components/common/FormField";
import { validateRequired } from "../../utils/validation";

export default function CForm({ setView, form, setForm }) {
  const [errors, setErrors] = useState({});

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleContinue = () => {
    const errs = {
      pickup: validateRequired(form.pickup, "نقطة الاستلام"),
      dropoff: validateRequired(form.dropoff, "نقطة التسليم"),
      item: validateRequired(form.item, "نوع الشيء"),
    };
    const cleaned = Object.fromEntries(Object.entries(errs).filter(([, v]) => v));
    setErrors(cleaned);
    if (Object.keys(cleaned).length === 0) setView("preview");
  };

  return (
    <PageTransition>
      <div>
        <div className="bg-gray-950 text-white p-5 pt-safe-header">
          <button onClick={() => setView("home")} className="flex items-center gap-2 text-gray-400 text-sm mb-4">
            <ArrowLeft size={16} style={{ transform: "scaleX(-1)" }} /> رجوع
          </button>
          <h2 className="text-xl font-black">طلب جديد</h2>
          <p className="text-gray-400 text-sm mt-1">أدخل تفاصيل التوصيل</p>
        </div>
        <div className="p-5 space-y-4">
          <div className="bg-white border-2 rounded-card overflow-hidden" style={{ borderColor: errors.pickup || errors.dropoff ? "#F87171" : "#EFEFEF" }}>
            <div className="p-4 border-b border-hairline-soft">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">نقطة الاستلام</label>
              <div className="flex items-center gap-3 mt-2">
                <div className="w-3 h-3 bg-gray-950 rounded-full flex-shrink-0" />
                <input
                  value={form.pickup}
                  onChange={set("pickup")}
                  placeholder="أين نستلم الشيء؟"
                  className="flex-1 text-gray-950 placeholder-gray-300 outline-none font-semibold"
                />
              </div>
              {errors.pickup && <p className="text-red-500 text-xs font-semibold mt-1.5">{errors.pickup}</p>}
            </div>
            <div className="p-4">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">نقطة التسليم</label>
              <div className="flex items-center gap-3 mt-2">
                <div className="w-3 h-3 bg-gray-400 rounded-sm flex-shrink-0" />
                <input
                  value={form.dropoff}
                  onChange={set("dropoff")}
                  placeholder="وين نوصل؟"
                  className="flex-1 text-gray-950 placeholder-gray-300 outline-none font-semibold"
                />
              </div>
              {errors.dropoff && <p className="text-red-500 text-xs font-semibold mt-1.5">{errors.dropoff}</p>}
            </div>
          </div>

          <FormField
            label="نوع الشيء المطلوب توصيله"
            value={form.item}
            onChange={set("item")}
            placeholder="مثال: طرد، طعام، أدوية..."
            error={errors.item}
          />
          <FormField
            as="textarea"
            label="ملاحظات للسائق (اختياري)"
            value={form.notes}
            onChange={set("notes")}
            placeholder="أي تفاصيل إضافية..."
            rows={3}
          />

          <button onClick={handleContinue} className="w-full bg-gray-950 text-white py-4 rounded-xl font-black text-base active:scale-95 transition-transform">
            عرض التسعيرة
          </button>
        </div>
      </div>
    </PageTransition>
  );
}
