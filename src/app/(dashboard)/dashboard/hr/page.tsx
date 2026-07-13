"use client";
import { CrudPage } from "@/components/CrudPage";

export default function HRPage() {
  return (
    <CrudPage
      title="HR & Payroll"
      description="Manage employees, departments, attendance, and payroll."
      apiUrl="/api/employees"
      addLabel="Add Employee"
      fields={[
        { key: "employeeId", label: "Employee ID", placeholder: "EMP-001" },
        { key: "designation", label: "Designation", placeholder: "Software Engineer" },
        { key: "joinDate", label: "Join Date", type: "date" },
        { key: "salary", label: "Salary", type: "number", placeholder: "0.00" },
        { key: "bankAccount", label: "Bank Account", placeholder: "Account number", hideInTable: true },
        { key: "emergencyContact", label: "Emergency Contact", placeholder: "Phone number", hideInTable: true },
        { key: "status", label: "Status", options: [
          { value: "active", label: "Active" },
          { value: "inactive", label: "Inactive" },
          { value: "suspended", label: "Suspended" },
        ], default: "active" },
      ]}
    />
  );
}
