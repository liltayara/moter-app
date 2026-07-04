import { useState } from "react";
import { CheckCircle } from "lucide-react";
import PageTransition from "../../components/common/PageTransition";
import { InlineSpinner } from "../../components/common/StateViews";
import { fetchMock } from "../../data/mock-data";

export default function AdminSettings() {
  const [km, setKm] = useState(12);
  const [min, setMin] = useState(20);
  const [errors, setErrors] = useState({});
  const [saveStatus, setSaveStatus] = useState("idle"); // idle | saving | saved | error

  const validate = () => {
    const errs = {};
    if (!km || km <= 0) errs.km = "السعر لكل كيلومتر يجب أن يكون أكبر من صفر";
    if (min == null || min < 0) errs.min = "الحد الأدنى لا يمكن أن يكون سالبًا";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const save = () => {
    if (!validate()) return;
    setSaveStatus("saving");
    fetchMock({ ok: true }, { delay: 600, failRate: 0.1 })
      .then(() => {
        setSaveStatus("saved");
        setTimeout(() => setSaveStatus("idle"), 2000);
      })
      .catch(() => setSaveStatus("error"));
  };

  return (
    <PageTransition>
      <div className="p-5 space-y-4">
        <h1 className="text-xl font-black text-gray-950">الإعدادات</h1>
        <div className="bg-white rounded-card border border-hairline p-5">
          <h2 className="font-black text-gray-950 mb-4">تسعيرة التوصيل</h2>
          <div className="space-y-4">
            {[
              [km, setKm, "السعر لكل كيلومتر", "ج.س / كم", "km"],
              [min, setMin, "الحد الأدنى للطلب", "ج.س", "min"],
            ].map(([val, set, label, unit, key]) => (
              <div key={key}>
                <label className="text-sm font-semibold text-gray-700 block mb-2">{label}</label>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    value={val}
                    onChange={(e) => set(Number(e.target.value))}
                    className="flex-1 border-2 rounded-xl px-4 py-3 font-black text-xl text-gray-950 focus:outline-none focus:border-gray-950 transition-colors"
                    style={{ borderColor: errors[key] ? "#F87171" : "#E8E8E8" }}
                  />
                  <span className="text-gray-500 font-semibold text-sm whitespace-nowrap">{unit}</span>
                </div>
                {errors[key] && <p className="text-red-500 text-xs font-semibold mt-1.5">{errors[key]}</p>}
              </div>
            ))}
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-sm text-gray-600">
                مثال: مسافة 5 كم = <strong className="text-gray-950">{Math.max(5 * km, min)} ج.س</strong>
              </p>
            </div>

            <button
              onClick={save}
              disabled={saveStatus === "saving"}
              className="w-full bg-gray-950 text-white py-3.5 rounded-xl font-black disabled:opacity-60 flex items-center justify-center gap-2 active:scale-95 transition-transform"
            >
              {saveStatus === "saving" && (<><InlineSpinner /> جارٍ الحفظ...</>)}
              {saveStatus === "saved" && (<><CheckCircle size={16} /> تم الحفظ</>)}
              {(saveStatus === "idle" || saveStatus === "error") && "حفظ الإعدادات"}
            </button>
            {saveStatus === "error" && (
              <p className="text-red-500 text-xs font-semibold text-center">تعذّر الحفظ، حاول مجددًا</p>
            )}
          </div>
        </div>

        <div className="bg-white rounded-card border border-hairline p-5">
          <h2 className="font-black text-gray-950 mb-3">معلومات التطبيق</h2>
          {[["الاسم", "موتر - Moter"], ["الإصدار", "1.0.0"], ["السعر/كم", `${km} ج.س`], ["إجمالي الطلبات", "156"]].map(([k, v]) => (
            <div key={k} className="flex justify-between py-2.5 border-b border-hairline-soft last:border-0 text-sm">
              <span className="text-gray-500">{k}</span>
              <span className="font-bold text-gray-950" dir="ltr">{v}</span>
            </div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
