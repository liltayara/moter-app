import React, { useEffect, useState } from "react";
import * as api from "../api";
import type { AuthUserDTO } from "../api";

const ROLE_LABELS: Record<string, string> = {
  customer: "عميل",
  driver: "سائق",
  admin: "إدارة",
};

export default function UsersTable() {
  const [users, setUsers] = useState<AuthUserDTO[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api
      .adminListUsers()
      .then(setUsers)
      .catch((err) => setError(err instanceof Error ? err.message : "تعذر تحميل المستخدمين"));
  }, []);

  if (error) return <div className="error-text">{error}</div>;
  if (users === null) return <div className="empty-state">جاري التحميل...</div>;
  if (users.length === 0) return <div className="empty-state">لا يوجد مستخدمون.</div>;

  return (
    <div>
      {users.map((u) => (
        <div key={u.id} className="card" style={{ display: "flex", justifyContent: "space-between" }}>
          <div>
            <div>
              <strong>{u.name}</strong>
            </div>
            <div style={{ fontSize: 13, color: "var(--text-dim)" }}>{u.phone}</div>
          </div>
          <span className="badge badge-accepted">{ROLE_LABELS[u.role]}</span>
        </div>
      ))}
    </div>
  );
}
