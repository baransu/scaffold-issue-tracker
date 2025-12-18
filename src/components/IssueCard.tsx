import { Issue, Priority } from "../context/LinearContext";
import { useState } from "react";
import IssueModal from "./IssueModal";

interface IssueCardProps {
  issue: Issue;
}

const PRIORITY_CONFIG: Record<Priority, { icon: string; color: string }> = {
  none: { icon: "○", color: "text-text-tertiary" },
  urgent: { icon: "⚠", color: "text-priority-urgent" },
  high: { icon: "↑", color: "text-priority-high" },
  medium: { icon: "=", color: "text-priority-medium" },
  low: { icon: "↓", color: "text-priority-low" },
};

export default function IssueCard({ issue }: IssueCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const priorityConfig = PRIORITY_CONFIG[issue.priority];

  return (
    <>
      <div
        onClick={() => setIsModalOpen(true)}
        className="bg-[rgb(var(--card-highlight))] border border-dashed border-[rgb(var(--card-outline))] rounded-lg p-3 hover:border-[rgb(var(--card-outline))] cursor-pointer transition-colors"
      >
        <div className="flex items-start gap-2 mb-2">
          <span className={`text-sm font-medium ${priorityConfig.color}`}>
            {priorityConfig.icon}
          </span>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-text-primary mb-1 truncate">
              {issue.title}
            </p>
            <p className="text-xs text-text-secondary line-clamp-2">
              {issue.description}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-2">
            <span className="text-xs text-text-tertiary font-mono">
              {issue.identifier}
            </span>
            {issue.labels.length > 0 && (
              <div className="flex gap-1">
                {issue.labels.slice(0, 2).map((label) => (
                  <span
                    key={label.id}
                    className="px-1.5 py-0.5 rounded text-xs font-medium text-text-inverse"
                    style={{ backgroundColor: label.color }}
                  >
                    {label.name}
                  </span>
                ))}
                {issue.labels.length > 2 && (
                  <span className="px-1.5 py-0.5 rounded text-xs text-text-tertiary bg-bg-tertiary">
                    +{issue.labels.length - 2}
                  </span>
                )}
              </div>
            )}
          </div>

          {issue.assignee && (
            <div className="flex items-center">
              <span className="text-sm" title={issue.assignee.name}>
                {issue.assignee.avatar}
              </span>
            </div>
          )}
        </div>
      </div>

      {isModalOpen && (
        <IssueModal issue={issue} onClose={() => setIsModalOpen(false)} />
      )}
    </>
  );
}

