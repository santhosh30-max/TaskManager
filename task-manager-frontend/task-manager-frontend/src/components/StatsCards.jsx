import { CheckCircle2, Clock, ListTodo } from "lucide-react";
import { useTasks } from "../context/TaskContext";

export default function StatsCards() {
  const { stats, loading, error } = useTasks();
  const show = (n) => (loading || error ? "–" : n);

  const items = [
    { label: "Total tasks", value: stats.total, icon: ListTodo, tone: "blue" },
    { label: "Completed tasks", value: stats.completed, icon: CheckCircle2, tone: "green" },
    { label: "Pending tasks", value: stats.pending, icon: Clock, tone: "amber" },
  ];

  return (
    <section className="stats" aria-label="Task summary">
      {items.map(({ label, value, icon: Icon, tone }) => (
        <div className="stat" key={label}>
          <span className={`stat-icon tone-${tone}`}>
            <Icon size={22} />
          </span>
          <div>
            <p className="stat-value">{show(value)}</p>
            <p className="stat-label">{label}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
