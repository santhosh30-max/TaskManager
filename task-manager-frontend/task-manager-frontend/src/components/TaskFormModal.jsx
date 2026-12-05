import { useState } from "react";
import Modal from "./Modal";

// Create when `task` is null, edit otherwise. Remount (via key) to reset.
export default function TaskFormModal({ task, onSubmit, onClose }) {
  const isEdit = Boolean(task);
  const [title, setTitle] = useState(task?.title ?? "");
  const [description, setDescription] = useState(task?.description ?? "");
  const [completed, setCompleted] = useState(task?.completed ?? false);
  const [fieldError, setFieldError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setFieldError("Enter a title for this task.");
      return;
    }
    setFieldError("");
    setSubmitError("");
    setSaving(true);
    const result = await onSubmit({
      title: title.trim(),
      description: description.trim(),
      completed,
    });
    if (!result.ok) {
      setSubmitError(result.error);
      setSaving(false);
    }
  };

  return (
    <Modal title={isEdit ? "Edit task" : "New task"} onClose={saving ? () => {} : onClose}>
      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="task-title">Title</label>
          <input
            id="task-title"
            type="text"
            value={title}
            autoFocus
            maxLength={150}
            placeholder="e.g. Prepare sprint review"
            aria-invalid={Boolean(fieldError)}
            onChange={(e) => setTitle(e.target.value)}
          />
          {fieldError && <p className="field-error">{fieldError}</p>}
        </div>

        <div className="field">
          <label htmlFor="task-description">Description</label>
          <textarea
            id="task-description"
            rows={4}
            value={description}
            placeholder="Add details, links or next steps"
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <label className="check">
          <input
            type="checkbox"
            checked={completed}
            onChange={(e) => setCompleted(e.target.checked)}
          />
          <span>Mark as completed</span>
        </label>

        {submitError && (
          <p className="form-error" role="alert">
            {submitError}
          </p>
        )}

        <div className="modal-actions">
          <button type="button" className="btn btn-ghost" onClick={onClose} disabled={saving}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving && <span className="spinner spinner-sm" aria-hidden="true" />}
            {saving ? "Saving…" : isEdit ? "Save changes" : "Create task"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
