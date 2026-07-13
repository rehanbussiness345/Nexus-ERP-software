"use client";
import { CrudPage } from "@/components/CrudPage";

export default function ProjectsPage() {
  return (
    <CrudPage
      title="Projects"
      description="Plan projects, assign tasks, and track milestones."
      apiUrl="/api/projects"
      addLabel="Create Project"
      fields={[
        { key: "name", label: "Project Name", required: true, placeholder: "Project name" },
        { key: "description", label: "Description", type: "textarea", placeholder: "Project description", hideInTable: true },
        { key: "startDate", label: "Start Date", type: "date" },
        { key: "endDate", label: "End Date", type: "date" },
        { key: "budget", label: "Budget", type: "number", placeholder: "0.00" },
        { key: "progress", label: "Progress %", type: "number", placeholder: "0", default: "0" },
        { key: "status", label: "Status", options: [
          { value: "active", label: "Active" },
          { value: "on_hold", label: "On Hold" },
          { value: "completed", label: "Completed" },
          { value: "cancelled", label: "Cancelled" },
        ], default: "active" },
      ]}
    />
  );
}
