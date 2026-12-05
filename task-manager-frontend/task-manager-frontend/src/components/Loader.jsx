export default function Loader({ label = "Loading tasks…" }) {
  return (
    <div className="loader" role="status">
      <span className="spinner" aria-hidden="true" />
      <p>{label}</p>
    </div>
  );
}
