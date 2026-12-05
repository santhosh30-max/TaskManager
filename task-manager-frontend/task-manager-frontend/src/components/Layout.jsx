import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Menu } from "lucide-react";
import Sidebar from "./Sidebar";
import Toast from "./Toast";
import logo from "../assets/logo.svg";

export default function Layout() {
  const [navOpen, setNavOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setNavOpen(false), [pathname]);

  return (
    <div className="app-shell">
      <Sidebar open={navOpen} onClose={() => setNavOpen(false)} />
      {navOpen && <div className="scrim" onClick={() => setNavOpen(false)} />}

      <div className="app-main">
        <header className="topbar">
          <button
            type="button"
            className="icon-btn"
            aria-label="Open navigation"
            onClick={() => setNavOpen(true)}
          >
            <Menu size={22} />
          </button>
          <img src={logo} alt="" width={28} height={28} />
          <span className="topbar-title">TaskFlow</span>
        </header>

        <main className="content">
          <Outlet />
        </main>
      </div>

      <Toast />
    </div>
  );
}
