import { useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { useTasks } from "../context/TaskContext";
import useTaskActions from "../hooks/useTaskActions";
import SearchFilter from "../components/SearchFilter";
import TaskList from "../components/TaskList";
import Loader from "../components/Loader";
import ErrorBanner from "../components/ErrorBanner";
import EmptyState from "../components/EmptyState";

const VIEWS = {
  all: {
    title: "All tasks",
    subtitle: "Everything on your list, in one place.",
    empty: { title: "No tasks yet", message: "Create a task to get started." },
  },
  completed: {
    title: "Completed tasks",
    subtitle: "Work you’ve already finished.",
    empty: { title: "Nothing completed yet", message: "Finished tasks will show up here." },
  },
  pending: {
    title: "Pending tasks",
    subtitle: "Work that still needs your attention.",
    empty: { title: "You’re all caught up", message: "There are no pending tasks right now." },
  },
};

const SORTERS = {
  newest: (a, b) => Number(b.id) - Number(a.id),
  oldest: (a, b) => Number(a.id) - Number(b.id),
  title: (a, b) => a.title.localeCompare(b.title, undefined, { sensitivity: "base" }),
};

export default function TaskListPage({ view = "all" }) {
  const { tasks, loading, error, refresh } = useTasks();
  const actions = useTaskActions();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [sort, setSort] = useState("newest");

  const config = VIEWS[view];

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tasks
      .filter((t) => {
        const matchesView =
          view === "completed" ? t.completed
          : view === "pending" ? !t.completed
          : status === "all" || (status === "completed") === t.completed;
        const matchesText =
          !q || t.title.toLowerCase().includes(q) || t.description.toLowerCase().includes(q);
        return matchesView && matchesText;
      })
      .sort(SORTERS[sort]);
  }, [tasks, view, status, query, sort]);

  const baseCount =
    view === "all" ? tasks.length : tasks.filter((t) => t.completed === (view === "completed")).length;
  const isFiltering = query.trim() !== "" || (view === "all" && status !== "all");

  const clearFilters = () => {
    setQuery("");
    setStatus("all");
  };

  return (
    <>
      <header className="page-head">
        <div>
          <h1>{config.title}</h1>
          <p className="page-sub">{config.subtitle}</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={actions.openCreate}>
          <Plus size={18} />
          New task
        </button>
      </header>

      <SearchFilter
        query={query}
        onQueryChange={setQuery}
        showStatusFilter={view === "all"}
        status={status}
        onStatusChange={setStatus}
        sort={sort}
        onSortChange={setSort}
      />

      {error && <ErrorBanner message={error} onRetry={() => refresh()} />}

      {loading ? (
        <Loader />
      ) : visible.length > 0 ? (
        <>
          <p className="result-count" aria-live="polite">
            Showing {visible.length} of {baseCount} {baseCount === 1 ? "task" : "tasks"}
          </p>
          <TaskList tasks={visible} actions={actions} />
        </>
      ) : (
        !error &&
        (isFiltering && baseCount > 0 ? (
          <EmptyState
            title="No matching tasks"
            message="Try a different search or clear your filters."
            action={
              <button type="button" className="btn btn-ghost" onClick={clearFilters}>
                Clear filters
              </button>
            }
          />
        ) : (
          <EmptyState title={config.empty.title} message={config.empty.message} />
        ))
      )}

      {actions.modals}
    </>
  );
}
