import { NavLink } from "react-router-dom";
import { CheckCircle2, Clock, LayoutDashboard, ListTodo, X } from "lucide-react";
import { useTasks } from "../context/TaskContext";
import logo from "../assets/logo.svg";

const links = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/tasks", label: "All Tasks", icon: ListTodo, count: "total" },
  { to: "/completed", label: "Completed Tasks", icon: CheckCircle2, count: "completed" },
  { to: "/pending", label: "Pending Tasks", icon: Clock, count: "pending" },
];

export default function Sidebar({ open, onClose }) {
  const { stats, loading, error } = useTasks();

  return (
    <aside className={`sidebar ${open ? "is-open" : ""}`} aria-label="Primary">
      <div className="sidebar-head">
        <div className="brand">
          <img src={logo} alt="" width={36} height={36} />
          <span>TaskFlow</span>
        </div>
        <button
          type="button"
          className="icon-btn sidebar-close"
          aria-label="Close navigation"
          onClick={onClose}
        >
          <X size={20} />
        </button>
      </div>

      <nav className="nav">
        {links.map(({ to, label, icon: Icon, end, count }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) => `nav-link ${isActive ? "is-active" : ""}`}
          >
            <Icon size={19} />
            <span className="nav-label">{label}</span>
            {count && !loading && !error && <span className="nav-count">{stats[count]}</span>}
          </NavLink>
        ))}
      </nav>

      <p className="sidebar-foot">Connected to your task API</p>
    </aside>
  );
}
