"use client";
import { CrudPage } from "@/components/CrudPage";

export default function ExpensesPage() {
  return (
    <CrudPage
      title="Expenses"
      description="Track and manage business expenses with approval workflows."
      apiUrl="/api/expenses"
      addLabel="Add Expense"
      fields={[
        { key: "description", label: "Description", required: true, placeholder: "Expense description" },
        { key: "amount", label: "Amount", type: "number", required: true, placeholder: "0.00" },
        { key: "expenseDate", label: "Date", type: "date", required: true },
        { key: "status", label: "Status", options: [
          { value: "pending", label: "Pending" },
          { value: "approved", label: "Approved" },
          { value: "rejected", label: "Rejected" },
          { value: "reimbursed", label: "Reimbursed" },
        ], default: "pending" },
        { key: "notes", label: "Notes", type: "textarea", placeholder: "Additional details", hideInTable: true },
      ]}
    />
  );
}
