import { CheckCircle2, Circle, Pencil, Trash2 } from "lucide-react";

export default function TaskCard({ task, busy, loadingEdit, onEdit, onDelete, onToggle }) {
  const { title, description, completed } = task;

  return (
    <article className={`task-card ${completed ? "is-done" : ""}`} aria-busy={busy}>
      <button
        type="button"
        className="toggle"
        onClick={() => onToggle(task)}
        disabled={busy}
        aria-label={completed ? `Reopen “${title}”` : `Mark “${title}” as completed`}
        title={completed ? "Reopen task" : "Mark as completed"}
      >
        {busy ? (
          <span className="spinner spinner-sm" aria-hidden="true" />
        ) : completed ? (
          <CheckCircle2 size={24} />
        ) : (
          <Circle size={24} />
        )}
      </button>

      <div className="task-body">
        <div className="task-top">
          <h3 className="task-title">{title}</h3>
          <span className={`badge ${completed ? "badge-done" : "badge-pending"}`}>
            {completed ? "Completed" : "Pending"}
          </span>
        </div>
        <p className="task-desc">{description || "No description"}</p>
      </div>

      <div className="task-actions">
        <button
          type="button"
          className="btn btn-soft btn-sm"
          onClick={() => onEdit(task)}
          disabled={busy || loadingEdit}
        >
          {loadingEdit ? <span className="spinner spinner-sm" aria-hidden="true" /> : <Pencil size={15} />}
          Edit
        </button>
        <button
          type="button"
          className="btn btn-danger-soft btn-sm"
          onClick={() => onDelete(task)}
          disabled={busy}
        >
          <Trash2 size={15} />
          Delete
        </button>
      </div>
    </article>
  );
}
