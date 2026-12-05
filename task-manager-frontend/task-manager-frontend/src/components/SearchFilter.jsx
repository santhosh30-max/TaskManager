import { Search, X } from "lucide-react";

const statusOptions = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "completed", label: "Completed" },
];

export default function SearchFilter({
  query,
  onQueryChange,
  showStatusFilter,
  status,
  onStatusChange,
  sort,
  onSortChange,
}) {
  return (
    <div className="toolbar">
      <div className="search">
        <Search size={18} aria-hidden="true" />
        <input
          type="search"
          value={query}
          placeholder="Search by title or description"
          aria-label="Search tasks"
          onChange={(e) => onQueryChange(e.target.value)}
        />
        {query && (
          <button
            type="button"
            className="icon-btn icon-btn-sm"
            aria-label="Clear search"
            onClick={() => onQueryChange("")}
          >
            <X size={16} />
          </button>
        )}
      </div>

      {showStatusFilter && (
        <div className="segmented" role="group" aria-label="Filter by status">
          {statusOptions.map((opt) => (
            <button
              key={opt.value}
              type="button"
              className={status === opt.value ? "is-active" : ""}
              aria-pressed={status === opt.value}
              onClick={() => onStatusChange(opt.value)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}

      <select
        className="select"
        value={sort}
        aria-label="Sort tasks"
        onChange={(e) => onSortChange(e.target.value)}
      >
        <option value="newest">Newest first</option>
        <option value="oldest">Oldest first</option>
        <option value="title">Title A–Z</option>
      </select>
    </div>
  );
}
