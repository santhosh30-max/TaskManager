import { AlertTriangle, RotateCw } from "lucide-react";

export default function ErrorBanner({ message, onRetry }) {
  return (
    <div className="error-banner" role="alert">
      <AlertTriangle size={20} aria-hidden="true" />
      <p>{message}</p>
      {onRetry && (
        <button type="button" className="btn btn-ghost btn-sm" onClick={onRetry}>
          <RotateCw size={15} />
          Try again
        </button>
      )}
    </div>
  );
}
