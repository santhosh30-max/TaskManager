import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import taskService from "../services/taskService";
import { getErrorMessage } from "../services/api";

const TaskContext = createContext(null);

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [pendingIds, setPendingIds] = useState([]);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = "success") => {
    setToast({ id: Date.now(), message, type });
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  // GET /tasks. `silent` keeps the current list visible while refreshing.
  const refresh = useCallback(async ({ silent = false } = {}) => {
    if (!silent) setLoading(true);
    setError("");
    try {
      setTasks(await taskService.getAll());
    } catch (err) {
      setError(getErrorMessage(err, "Could not load tasks."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const markPending = (id, on) =>
    setPendingIds((ids) => (on ? [...ids, id] : ids.filter((x) => x !== id)));

  // Every mutation resolves to { ok, error? } and refreshes the list on success.
  const createTask = useCallback(
    async (values) => {
      try {
        await taskService.create(values);
        showToast("Task created");
        await refresh({ silent: true });
        return { ok: true };
      } catch (err) {
        return { ok: false, error: getErrorMessage(err, "Could not create the task.") };
      }
    },
    [refresh, showToast]
  );

  const updateTask = useCallback(
    async (id, values) => {
      try {
        await taskService.update(id, values);
        showToast("Task updated");
        await refresh({ silent: true });
        return { ok: true };
      } catch (err) {
        return { ok: false, error: getErrorMessage(err, "Could not update the task.") };
      }
    },
    [refresh, showToast]
  );

  const deleteTask = useCallback(
    async (id) => {
      markPending(id, true);
      try {
        await taskService.remove(id);
        showToast("Task deleted");
        await refresh({ silent: true });
        return { ok: true };
      } catch (err) {
        const message = getErrorMessage(err, "Could not delete the task.");
        showToast(message, "error");
        return { ok: false, error: message };
      } finally {
        markPending(id, false);
      }
    },
    [refresh, showToast]
  );

  const toggleTask = useCallback(
    async (task) => {
      markPending(task.id, true);
      try {
        await taskService.update(task.id, { ...task, completed: !task.completed });
        showToast(task.completed ? "Task reopened" : "Task completed");
        await refresh({ silent: true });
        return { ok: true };
      } catch (err) {
        const message = getErrorMessage(err, "Could not update the task.");
        showToast(message, "error");
        return { ok: false, error: message };
      } finally {
        markPending(task.id, false);
      }
    },
    [refresh, showToast]
  );

  // GET /tasks/{id}
  const fetchTask = useCallback(
    async (id) => {
      try {
        return { ok: true, task: await taskService.getById(id) };
      } catch (err) {
        const message = getErrorMessage(err, "Could not load the task.");
        showToast(message, "error");
        if (err?.response?.status === 404) refresh({ silent: true });
        return { ok: false, error: message };
      }
    },
    [refresh, showToast]
  );

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.completed).length;
    return {
      total,
      completed,
      pending: total - completed,
      percent: total ? Math.round((completed / total) * 100) : 0,
    };
  }, [tasks]);

  const value = {
    tasks,
    stats,
    loading,
    error,
    pendingIds,
    toast,
    showToast,
    dismissToast: () => setToast(null),
    refresh,
    createTask,
    updateTask,
    deleteTask,
    toggleTask,
    fetchTask,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export function useTasks() {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error("useTasks must be used inside <TaskProvider>");
  return ctx;
}
