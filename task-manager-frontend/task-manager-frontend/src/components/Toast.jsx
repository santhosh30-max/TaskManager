import { CheckCircle2, AlertTriangle, X } from "lucide-react";
import { useTasks } from "../context/TaskContext";

export default function Toast() {
  const { toast, dismissToast } = useTasks();
  if (!toast) return null;
  const isError = toast.type === "error";

  return (
    <div className={`toast ${isError ? "toast-error" : ""}`} role={isError ? "alert" : "status"} key={toast.id}>
      {isError ? <AlertTriangle size={18} /> : <CheckCircle2 size={18} />}
      <span>{toast.message}</span>
      <button type="button" className="icon-btn icon-btn-sm" aria-label="Dismiss" onClick={dismissToast}>
        <X size={16} />
      </button>
    </div>
  );
}
