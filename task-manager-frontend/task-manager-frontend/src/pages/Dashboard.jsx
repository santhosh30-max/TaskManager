import { useMemo } from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { useTasks } from "../context/TaskContext";
import useTaskActions from "../hooks/useTaskActions";
import StatsCards from "../components/StatsCards";
import TaskList from "../components/TaskList";
import Loader from "../components/Loader";
import ErrorBanner from "../components/ErrorBanner";
import EmptyState from "../components/EmptyState";

const RADIUS = 54;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

function ProgressRing({ percent }) {
  return (
    <div className="ring">
      <svg viewBox="0 0 128 128" width="150" height="150" role="img" aria-label={`${percent}% of tasks completed`}>
        <circle className="ring-track" cx="64" cy="64" r={RADIUS} />
        <circle
          className="ring-value"
          cx="64"
          cy="64"
          r={RADIUS}
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE * (1 - percent / 100)}
        />
      </svg>
      <div className="ring-label">
        <strong>{percent}%</strong>
        <span>done</span>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { tasks, stats, loading, error, refresh } = useTasks();
  const actions = useTaskActions();

  const recent = useMemo(
    () => [...tasks].sort((a, b) => Number(b.id) - Number(a.id)).slice(0, 5),
    [tasks]
  );

  const newTaskButton = (
    <button type="button" className="btn btn-primary" onClick={actions.openCreate}>
      <Plus size={18} />
      New task
    </button>
  );

  return (
    <>
      <header className="page-head">
        <div>
          <h1>Dashboard</h1>
          <p className="page-sub">Here’s where your tasks stand today.</p>
        </div>
        {newTaskButton}
      </header>

      {error && <ErrorBanner message={error} onRetry={() => refresh()} />}

      <StatsCards />

      <div className="dash-grid">
        <section className="panel" aria-labelledby="recent-heading">
          <div className="panel-head">
            <h2 id="recent-heading">Recent tasks</h2>
            <Link to="/tasks" className="link">View all tasks</Link>
          </div>

          {loading ? (
            <Loader />
          ) : recent.length > 0 ? (
            <TaskList tasks={recent} actions={actions} />
          ) : (
            !error && (
              <EmptyState
                title="No tasks yet"
                message="Create your first task to start tracking your work."
                action={newTaskButton}
              />
            )
          )}
        </section>

        <aside className="panel progress-panel" aria-labelledby="progress-heading">
          <h2 id="progress-heading">Progress</h2>
          <ProgressRing percent={stats.percent} />
          <p className="progress-text">
            {stats.total === 0
              ? "Nothing to track yet."
              : `${stats.completed} of ${stats.total} tasks completed`}
          </p>
        </aside>
      </div>

      {actions.modals}
    </>
  );
}
