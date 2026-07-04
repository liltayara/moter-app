import { useState, useEffect } from "react";
import { Home, History, User } from "lucide-react";
import CHome from "./CHome";
import CForm from "./CForm";
import CPreview from "./CPreview";
import CTracking from "./CTracking";
import CHistory from "./CHistory";
import CProfile from "./CProfile";

export default function CustomerApp({ onLogout }) {
  const [view, setView] = useState("home");
  const [form, setForm] = useState({ pickup: "", dropoff: "", item: "", notes: "" });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (view !== "tracking") { setProgress(0); return; }
    const t = setInterval(() => setProgress((p) => (p >= 1 ? 1 : p + 0.004)), 100);
    return () => clearInterval(t);
  }, [view]);

  const navItems = [
    { id: "home", Icon: Home, label: "الرئيسية" },
    { id: "history", Icon: History, label: "طلباتي" },
    { id: "profile", Icon: User, label: "حسابي" },
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col" dir="rtl">
      <div className="flex-1 overflow-auto pb-20">
        {view === "home" && <CHome setView={setView} />}
        {view === "form" && <CForm setView={setView} form={form} setForm={setForm} />}
        {view === "preview" && <CPreview setView={setView} form={form} />}
        {view === "tracking" && <CTracking setView={setView} progress={progress} />}
        {view === "history" && <CHistory />}
        {view === "profile" && <CProfile onLogout={onLogout} />}
      </div>
      {["home", "history", "profile"].includes(view) && (
        <nav className="fixed bottom-0 inset-x-0 bg-white border-t border-hairline-soft flex pb-safe-nav">
          {navItems.map(({ id, Icon: Ic, label }) => (
            <button
              key={id}
              onClick={() => setView(id)}
              className={`flex-1 flex flex-col items-center py-3 gap-1 transition-colors ${view === id ? "text-gray-950" : "text-gray-300"}`}
            >
              <Ic size={22} strokeWidth={view === id ? 2.5 : 1.5} />
              <span className="text-xs font-semibold">{label}</span>
            </button>
          ))}
        </nav>
      )}
    </div>
  );
}
