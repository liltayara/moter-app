import { useState, useEffect } from "react";
import { Home, Package, Wallet, User } from "lucide-react";
import DDashboard from "./DDashboard";
import DOrders from "./DOrders";
import DActive from "./DActive";
import DEarnings from "./DEarnings";
import DProfile from "./DProfile";
import { ORDERS } from "../../data/mock-data";

export default function DriverApp({ onLogout }) {
  const [view, setView] = useState("dashboard");
  const [online, setOnline] = useState(true);
  const [activeOrder, setActiveOrder] = useState(null);
  const [delProgress, setDelProgress] = useState(0);

  useEffect(() => {
    if (!activeOrder) return;
    const t = setInterval(() => setDelProgress((p) => { if (p >= 1) { clearInterval(t); return 1; } return p + 0.003; }), 100);
    return () => clearInterval(t);
  }, [activeOrder]);

  const pending = ORDERS.filter((o) => o.status === "pending");
  const navItems = [
    { id: "dashboard", Icon: Home, label: "الرئيسية" },
    { id: "orders", Icon: Package, label: "الطلبات" },
    { id: "earnings", Icon: Wallet, label: "أرباحي" },
    { id: "profile", Icon: User, label: "حسابي" },
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col" dir="rtl">
      <div className="flex-1 overflow-auto pb-20">
        {view === "dashboard" && <DDashboard online={online} setOnline={setOnline} setView={setView} activeOrder={activeOrder} delProgress={delProgress} />}
        {view === "orders" && <DOrders pending={pending} setView={setView} setActiveOrder={setActiveOrder} setDelProgress={setDelProgress} />}
        {view === "delivery" && activeOrder && <DActive order={activeOrder} progress={delProgress} setView={setView} setActiveOrder={setActiveOrder} />}
        {view === "earnings" && <DEarnings />}
        {view === "profile" && <DProfile onLogout={onLogout} online={online} setOnline={setOnline} />}
      </div>
      {["dashboard", "orders", "earnings", "profile"].includes(view) && (
        <nav className="fixed bottom-0 inset-x-0 bg-white border-t border-hairline-soft flex pb-safe-nav">
          {navItems.map(({ id, Icon: Ic, label }) => (
            <button key={id} onClick={() => setView(id)} className={`flex-1 flex flex-col items-center py-3 gap-1 transition-colors ${view === id ? "text-gray-950" : "text-gray-300"}`}>
              <Ic size={22} strokeWidth={view === id ? 2.5 : 1.5} />
              <span className="text-xs font-semibold">{label}</span>
            </button>
          ))}
        </nav>
      )}
    </div>
  );
}
