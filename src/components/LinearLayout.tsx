import AppHeader from "./AppHeader";
import AppSidebar from "./AppSidebar";
import KanbanBoard from "./KanbanBoard";
import CreateIssueButton from "./CreateIssueButton";
import FilterBar from "./FilterBar";

export default function LinearLayout() {
  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <AppHeader />
      <FilterBar />
      <div className="flex-1 flex overflow-hidden">
        <AppSidebar />
        <KanbanBoard />
      </div>
      <CreateIssueButton />
    </div>
  );
}

