import { useState } from "react";
import { User, Bike, Shield, ArrowLeft, Eye, EyeOff, AlertCircle } from "lucide-react";
import PageTransition from "../components/common/PageTransition";
import FormField from "../components/common/FormField";
import { InlineSpinner } from "../components/common/StateViews";
import { validateEmail, validatePassword } from "../utils/validation";
import { fetchMock } from "../data/mock-data";

const META = {
  customer: { label: "عميل", Icon: User },
  driver: { label: "سائق", Icon: Bike },
  admin: { label: "إدارة", Icon: Shield },
};

export default function LoginScreen({ role, onLogin, onBack }) {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [show, setShow] = useState(false);
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | error
  const [serverError, setServerError] = useState(null);

  const { label, Icon } = META[role];

  const emailError = touched.email ? validateEmail(email) : null;
  const passError = touched.pass ? validatePassword(pass) : null;

  const handleSubmit = () => {
    setTouched({ email: true, pass: true });
    const eErr = validateEmail(email);
    const pErr = validatePassword(pass);
    if (eErr || pErr) return;

    setStatus("loading");
    setServerError(null);
    // محاكاة نداء دخول حقيقي — استبدله بنداء API فعلي
    fetchMock({ ok: true }, { delay: 900, failRate: 0.15 })
      .then(() => onLogin(role))
      .catch(() => {
        setStatus("error");
        setServerError("تعذّر تسجيل الدخول، تحقق من البيانات وحاول مجددًا");
      });
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-white flex flex-col" dir="rtl">
        <div className="bg-gray-950 text-white p-6 pt-safe-header">
          <button onClick={onBack} className="flex items-center gap-2 text-gray-400 text-sm mb-6">
            <ArrowLeft size={16} style={{ transform: "scaleX(-1)" }} /> رجوع
          </button>
          <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mb-4 animate-pop-in">
            <Icon size={20} className="text-gray-950" />
          </div>
          <h2 className="text-2xl font-black">تسجيل الدخول</h2>
          <p className="text-gray-400 text-sm mt-1">حساب {label}</p>
        </div>

        <div className="flex-1 p-6 flex flex-col gap-4 mt-2">
          <FormField
            label="البريد الإلكتروني"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, email: true }))}
            placeholder="example@mail.com"
            dir="ltr"
            error={emailError}
          />
          <div>
            <label className="text-sm font-semibold text-gray-700 block mb-2">كلمة المرور</label>
            <div className="relative">
              <FormField
                type={show ? "text" : "password"}
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, pass: true }))}
                placeholder="••••••••"
                dir="ltr"
                error={passError}
                className="pl-11"
              />
              <button onClick={() => setShow(!show)} type="button" className="absolute left-4 top-4 text-gray-400">
                {show ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {status === "error" && (
            <div className="flex items-center gap-2 bg-red-50 border border-red-100 rounded-xl p-3 text-red-600 text-sm font-semibold animate-slide-up">
              <AlertCircle size={16} className="flex-shrink-0" /> {serverError}
            </div>
          )}

          <button
            onClick={handleSubmit}
            disabled={status === "loading"}
            className="w-full bg-gray-950 text-white py-4 rounded-xl font-bold text-base mt-2 active:scale-95 transition-transform disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {status === "loading" ? (<><InlineSpinner /> جارٍ الدخول...</>) : "دخول"}
          </button>
          <div className="text-center">
            <span className="text-gray-400 text-sm">ليس لديك حساب؟ </span>
            <button className="text-gray-900 font-bold text-sm">إنشاء حساب</button>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
