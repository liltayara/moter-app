import React, { useState } from "react";
import { useAuth } from "../auth-context";
import OrdersTable from "../components/OrdersTable";
import UsersTable from "../components/UsersTable";

type Tab = "orders" | "users";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [tab, setTab] = useState<Tab>("orders");

  return (
    <div className="screen">
      <div className="topbar">
        <h1>Wasel · {user?.name}</h1>
        <button className="link-btn" onClick={logout}>
          خروج
        </button>
      </div>
      <div className="content">
        <div style={{ display: "flex", gap: 10, marginBottom: 18 }}>
          <button
            className={tab === "orders" ? "btn" : "btn btn-outline"}
            style={{ width: "auto", padding: "10px 18px" }}
            onClick={() => setTab("orders")}
          >
            الطلبات
          </button>
          <button
            className={tab === "users" ? "btn" : "btn btn-outline"}
            style={{ width: "auto", padding: "10px 18px" }}
            onClick={() => setTab("users")}
          >
            المستخدمون
          </button>
        </div>

        {tab === "orders" ? <OrdersTable /> : <UsersTable />}
      </div>
    </div>
  );
}
