import { useState } from "react";
import WelcomeScreen from "./screens/WelcomeScreen";
import LoginScreen from "./screens/LoginScreen";
import AdminApp from "./screens/admin/AdminApp";
import CustomerApp from "./screens/customer/CustomerApp";
import DriverApp from "./screens/driver/DriverApp";

export default function App() {
  const [screen, setScreen] = useState("welcome");
  const [role, setRole] = useState(null);

  const select = (r) => { setRole(r); setScreen("login"); };
  const login = () => setScreen("app");
  const logout = () => { setRole(null); setScreen("welcome"); };

  if (screen === "welcome") return <WelcomeScreen onSelect={select} />;
  if (screen === "login") return <LoginScreen role={role} onLogin={login} onBack={() => setScreen("welcome")} />;
  if (role === "admin") return <AdminApp onLogout={logout} />;
  if (role === "customer") return <CustomerApp onLogout={logout} />;
  if (role === "driver") return <DriverApp onLogout={logout} />;
  return null;
}
