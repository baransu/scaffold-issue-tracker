import { useLinear, Status } from "../context/LinearContext";

export default function FilterBar() {
  const {
    statusFilter,
    setStatusFilter,
    priorityFilter,
    setPriorityFilter,
    assigneeFilter,
    setAssigneeFilter,
    searchQuery,
    issues,
  } = useLinear();

  const hasActiveFilters =
    statusFilter !== "all" ||
    priorityFilter !== "all" ||
    assigneeFilter !== "all" ||
    searchQuery !== "";

  const clearAllFilters = () => {
    setStatusFilter("all");
    setPriorityFilter("all");
    setAssigneeFilter("all");
  };

  // Count issues by status
  const statusCounts = issues.reduce((acc, issue) => {
    acc[issue.status] = (acc[issue.status] || 0) + 1;
    return acc;
  }, {} as Record<Status, number>);

  const myIssuesCount = issues.filter((i) => i.assignee?.id === "1").length; // Assuming user id "1" is current user
  const unassignedCount = issues.filter((i) => !i.assignee).length;

  return (
    <div className="border-b border-border-primary bg-gradient-to-r from-[#d87b7b] to-[#737373] px-6 py-3">
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-sm text-text-secondary mr-2">Quick filters:</span>

        <button
          onClick={() => {
            setStatusFilter("all");
            setAssigneeFilter("all");
          }}
          className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${
            statusFilter === "all" && assigneeFilter === "all"
              ? "bg-linear-purple text-text-inverse"
              : "bg-bg-secondary text-text-secondary hover:bg-bg-tertiary"
          }`}
        >
          All Issues
          <span className="ml-1.5 opacity-70">{issues.length}</span>
        </button>

        <button
          onClick={() => {
            setStatusFilter("all");
            setAssigneeFilter("1"); // Current user
          }}
          className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${
            assigneeFilter === "1"
              ? "bg-linear-purple text-text-inverse"
              : "bg-bg-secondary text-text-secondary hover:bg-bg-tertiary"
          }`}
        >
          My Issues
          <span className="ml-1.5 opacity-70">{myIssuesCount}</span>
        </button>

        <button
          onClick={() => {
            setStatusFilter("all");
            setAssigneeFilter("unassigned");
          }}
          className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${
            assigneeFilter === "unassigned"
              ? "bg-linear-purple text-text-inverse"
              : "bg-bg-secondary text-text-secondary hover:bg-bg-tertiary"
          }`}
        >
          Unassigned
          <span className="ml-1.5 opacity-70">{unassignedCount}</span>
        </button>

        <div className="w-px h-5 bg-border-primary mx-2" />

        {(
          ["backlog", "todo", "in-progress", "in-review", "done"] as Status[]
        ).map((status) => (
          <button
            key={status}
            onClick={() =>
              setStatusFilter(statusFilter === status ? "all" : status)
            }
            className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${
              statusFilter === status
                ? "bg-linear-purple text-text-inverse"
                : "bg-bg-secondary text-text-secondary hover:bg-bg-tertiary"
            }`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1).replace("-", " ")}
            <span className="ml-1.5 opacity-70">
              {statusCounts[status] || 0}
            </span>
          </button>
        ))}

        {hasActiveFilters && (
          <>
            <div className="w-px h-5 bg-border-primary mx-2" />
            <button
              onClick={clearAllFilters}
              className="px-3 py-1.5 text-xs font-medium text-text-tertiary hover:text-text-primary"
            >
              Clear filters
            </button>
          </>
        )}
      </div>
    </div>
  );
}
