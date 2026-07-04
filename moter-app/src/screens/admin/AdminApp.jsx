import { useState } from "react";
import { BarChart2, Package, Bike, Settings, LogOut } from "lucide-react";
import AdminOverview from "./AdminOverview";
import AdminOrders from "./AdminOrders";
import AdminDrivers from "./AdminDrivers";
import AdminSettings from "./AdminSettings";

export default function AdminApp({ onLogout }) {
  const [view, setView] = useState("overview");
  const tabs = [
    { id: "overview", Icon: BarChart2, label: "نظرة عامة" },
    { id: "orders", Icon: Package, label: "الطلبات" },
    { id: "drivers", Icon: Bike, label: "السائقون" },
    { id: "settings", Icon: Settings, label: "الإعدادات" },
  ];
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col" dir="rtl">
      <header className="bg-gray-950 text-white px-5 pt-safe-header pb-0 flex-shrink-0">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-white rounded-xl flex items-center justify-center">
              <Bike size={16} className="text-gray-950" />
            </div>
            <div>
              <div className="font-black text-base leading-none">موتر</div>
              <div className="text-gray-500 text-xs">لوحة الإدارة</div>
            </div>
          </div>
          <button onClick={onLogout} className="flex items-center gap-1.5 text-gray-500 text-xs hover:text-white transition-colors">
            <LogOut size={14} /> خروج
          </button>
        </div>
        <div className="flex gap-1">
          {tabs.map(({ id, Icon: Ic, label }) => (
            <button
              key={id}
              onClick={() => setView(id)}
              className={`flex-1 flex flex-col items-center py-2.5 gap-1 rounded-t-xl text-xs font-semibold transition-colors ${
                view === id ? "bg-gray-50 text-gray-950" : "text-gray-500 hover:text-white"
              }`}
            >
              <Ic size={17} strokeWidth={view === id ? 2.5 : 1.5} />
              <span className="hidden sm:block">{label}</span>
            </button>
          ))}
        </div>
      </header>
      <main className="flex-1 overflow-auto">
        {view === "overview" && <AdminOverview key="overview" />}
        {view === "orders" && <AdminOrders key="orders" />}
        {view === "drivers" && <AdminDrivers key="drivers" />}
        {view === "settings" && <AdminSettings key="settings" />}
      </main>
    </div>
  );
}
