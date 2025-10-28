import { createContext, useContext, useState, ReactNode } from "react";

export type Priority = "none" | "urgent" | "high" | "medium" | "low";
export type Status = "backlog" | "todo" | "in-progress" | "in-review" | "done";

export interface Label {
  id: string;
  name: string;
  color: string;
}

export interface User {
  id: string;
  name: string;
  avatar: string;
}

export interface Issue {
  id: string;
  identifier: string;
  title: string;
  description: string;
  status: Status;
  priority: Priority;
  assignee: User | null;
  labels: Label[];
  createdAt: Date;
  updatedAt: Date;
}

interface LinearContextType {
  issues: Issue[];
  users: User[];
  labels: Label[];
  createIssue: (
    issue: Omit<Issue, "id" | "identifier" | "createdAt" | "updatedAt">
  ) => void;
  updateIssue: (
    id: string,
    updates: Partial<Omit<Issue, "id" | "identifier" | "createdAt">>
  ) => void;
  deleteIssue: (id: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  statusFilter: Status | "all";
  setStatusFilter: (status: Status | "all") => void;
  priorityFilter: Priority | "all";
  setPriorityFilter: (priority: Priority | "all") => void;
  assigneeFilter: string | "all";
  setAssigneeFilter: (assignee: string | "all") => void;
}

const LinearContext = createContext<LinearContextType | undefined>(undefined);

const mockUsers: User[] = [
  { id: "1", name: "Alice Johnson", avatar: "👩" },
  { id: "2", name: "Bob Smith", avatar: "👨" },
  { id: "3", name: "Charlie Brown", avatar: "🧑" },
  { id: "4", name: "Diana Prince", avatar: "👩‍💼" },
];

const mockLabels: Label[] = [
  { id: "1", name: "Bug", color: "rgb(239 68 68)" },
  { id: "2", name: "Feature", color: "rgb(34 197 94)" },
  { id: "3", name: "Improvement", color: "rgb(59 130 246)" },
  { id: "4", name: "Documentation", color: "rgb(168 85 247)" },
  { id: "5", name: "Design", color: "rgb(236 72 153)" },
];

const initialIssues: Issue[] = [
  {
    id: "1",
    identifier: "PLS-1",
    title: "Implement user authentication",
    description:
      "Add JWT-based authentication system with login and registration flows",
    status: "in-progress",
    priority: "high",
    assignee: mockUsers[0],
    labels: [mockLabels[1]],
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
  },
  {
    id: "2",
    identifier: "PLS-2",
    title: "Fix navigation menu responsiveness",
    description:
      "The mobile navigation menu is not displaying correctly on smaller screens",
    status: "in-review",
    priority: "urgent",
    assignee: mockUsers[1],
    labels: [mockLabels[0]],
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
  },
  {
    id: "3",
    identifier: "PLS-3",
    title: "Design new landing page",
    description:
      "Create a modern landing page design with hero section and feature cards",
    status: "todo",
    priority: "medium",
    assignee: mockUsers[3],
    labels: [mockLabels[4]],
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
  },
  {
    id: "4",
    identifier: "PLS-4",
    title: "Update API documentation",
    description:
      "Add comprehensive examples and error codes to the API documentation",
    status: "backlog",
    priority: "low",
    assignee: null,
    labels: [mockLabels[3]],
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
  },
  {
    id: "5",
    identifier: "PLS-5",
    title: "Optimize database queries",
    description:
      "Profile and optimize slow database queries in the user service",
    status: "todo",
    priority: "high",
    assignee: mockUsers[2],
    labels: [mockLabels[2]],
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
  },
  {
    id: "6",
    identifier: "PLS-6",
    title: "Add dark mode support",
    description: "Implement dark mode theme with toggle functionality",
    status: "backlog",
    priority: "medium",
    assignee: mockUsers[0],
    labels: [mockLabels[1]],
    createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
  },
  {
    id: "7",
    identifier: "PLS-7",
    title: "Refactor payment processing",
    description: "Modernize payment flow to support multiple providers",
    status: "in-progress",
    priority: "urgent",
    assignee: mockUsers[1],
    labels: [mockLabels[2], mockLabels[0]],
    createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 30 * 60 * 1000),
  },
  {
    id: "8",
    identifier: "PLS-8",
    title: "Create onboarding tutorial",
    description:
      "Design and implement interactive onboarding flow for new users",
    status: "done",
    priority: "medium",
    assignee: mockUsers[3],
    labels: [mockLabels[1], mockLabels[4]],
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
  },
  {
    id: "9",
    identifier: "PLS-9",
    title: "Fix memory leak in dashboard",
    description:
      "Investigate and fix memory leak causing performance degradation",
    status: "in-review",
    priority: "high",
    assignee: mockUsers[2],
    labels: [mockLabels[0]],
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
  },
  {
    id: "10",
    identifier: "PLS-10",
    title: "Add export functionality",
    description: "Allow users to export their data in CSV and JSON formats",
    status: "backlog",
    priority: "low",
    assignee: null,
    labels: [mockLabels[1]],
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
  },
  {
    id: "11",
    identifier: "PLS-11",
    title: "Implement notification system",
    description:
      "Build real-time notification system with email and in-app alerts",
    status: "todo",
    priority: "high",
    assignee: mockUsers[0],
    labels: [mockLabels[1]],
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
  },
  {
    id: "12",
    identifier: "PLS-12",
    title: "Update design system components",
    description:
      "Refresh button, input, and card components with new design tokens",
    status: "done",
    priority: "medium",
    assignee: mockUsers[3],
    labels: [mockLabels[4], mockLabels[2]],
    createdAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
  },
  {
    id: "13",
    identifier: "PLS-13",
    title: "Add analytics dashboard",
    description:
      "Create comprehensive analytics dashboard with charts and metrics",
    status: "in-progress",
    priority: "medium",
    assignee: mockUsers[2],
    labels: [mockLabels[1]],
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
  },
  {
    id: "14",
    identifier: "PLS-14",
    title: "Improve error handling",
    description:
      "Implement better error messages and error boundary components",
    status: "todo",
    priority: "medium",
    assignee: mockUsers[1],
    labels: [mockLabels[2]],
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
  },
  {
    id: "15",
    identifier: "PLS-15",
    title: "Setup CI/CD pipeline",
    description: "Configure automated testing and deployment workflows",
    status: "done",
    priority: "high",
    assignee: mockUsers[2],
    labels: [mockLabels[2]],
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
  },
];

export function LinearProvider({ children }: { children: ReactNode }) {
  const [issues, setIssues] = useState<Issue[]>(initialIssues);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<Status | "all">("all");
  const [priorityFilter, setPriorityFilter] = useState<Priority | "all">("all");
  const [assigneeFilter, setAssigneeFilter] = useState<string | "all">("all");

  const createIssue = (
    newIssue: Omit<Issue, "id" | "identifier" | "createdAt" | "updatedAt">
  ) => {
    const id = Date.now().toString();
    const issueNumber = issues.length + 1;
    const issue: Issue = {
      ...newIssue,
      id,
      identifier: `PLS-${issueNumber}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setIssues([issue, ...issues]);
  };

  const updateIssue = (
    id: string,
    updates: Partial<Omit<Issue, "id" | "identifier" | "createdAt">>
  ) => {
    setIssues(
      issues.map((issue) =>
        issue.id === id
          ? { ...issue, ...updates, updatedAt: new Date() }
          : issue
      )
    );
  };

  const deleteIssue = (id: string) => {
    setIssues(issues.filter((issue) => issue.id !== id));
  };

  return (
    <LinearContext.Provider
      value={{
        issues,
        users: mockUsers,
        labels: mockLabels,
        createIssue,
        updateIssue,
        deleteIssue,
        searchQuery,
        setSearchQuery,
        statusFilter,
        setStatusFilter,
        priorityFilter,
        setPriorityFilter,
        assigneeFilter,
        setAssigneeFilter,
      }}
    >
      {children}
    </LinearContext.Provider>
  );
}

export function useLinear() {
  const context = useContext(LinearContext);
  if (context === undefined) {
    throw new Error("useLinear must be used within a LinearProvider");
  }
  return context;
}
