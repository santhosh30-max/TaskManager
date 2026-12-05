import { useState } from "react";
import { useTasks } from "../context/TaskContext";
import TaskFormModal from "../components/TaskFormModal";
import ConfirmDialog from "../components/ConfirmDialog";

// Shared create / edit / delete flow used by the Dashboard and task list pages.
export default function useTaskActions() {
  const { createTask, updateTask, deleteTask, toggleTask, fetchTask } = useTasks();
  const [form, setForm] = useState({ open: false, task: null });
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [loadingEditId, setLoadingEditId] = useState(null);

  const openCreate = () => setForm({ open: true, task: null });
  const closeForm = () => setForm({ open: false, task: null });

  // Loads the latest copy from GET /tasks/{id} before editing.
  const openEdit = async (task) => {
    setLoadingEditId(task.id);
    const result = await fetchTask(task.id);
    setLoadingEditId(null);
    if (result.ok) setForm({ open: true, task: result.task });
  };

  const submitForm = async (values) => {
    const result = form.task
      ? await updateTask(form.task.id, values)
      : await createTask(values);
    if (result.ok) closeForm();
    return result;
  };

  const confirmDelete = async () => {
    setDeleting(true);
    await deleteTask(deleteTarget.id);
    setDeleting(false);
    setDeleteTarget(null);
  };

  const modals = (
    <>
      {form.open && (
        <TaskFormModal
          key={form.task?.id ?? "new"}
          task={form.task}
          onSubmit={submitForm}
          onClose={closeForm}
        />
      )}
      {deleteTarget && (
        <ConfirmDialog
          title="Delete this task?"
          message={`“${deleteTarget.title}” will be permanently removed.`}
          confirmLabel="Delete task"
          busy={deleting}
          onConfirm={confirmDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </>
  );

  return {
    openCreate,
    openEdit,
    requestDelete: setDeleteTarget,
    toggle: toggleTask,
    loadingEditId,
    modals,
  };
}
