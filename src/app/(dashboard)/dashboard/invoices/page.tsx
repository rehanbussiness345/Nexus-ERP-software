"use client";
import { CrudPage } from "@/components/CrudPage";

export default function InvoicesPage() {
  return (
    <CrudPage
      title="Invoices"
      description="Create and manage invoices for your customers."
      apiUrl="/api/invoices"
      addLabel="Create Invoice"
      fields={[
        { key: "invoiceNumber", label: "Invoice #", placeholder: "Auto-generated if empty" },
        { key: "issueDate", label: "Issue Date", type: "date", required: true },
        { key: "dueDate", label: "Due Date", type: "date", required: true },
        { key: "subtotal", label: "Subtotal", type: "number", placeholder: "0.00", required: true },
        { key: "taxAmount", label: "Tax Amount", type: "number", placeholder: "0.00" },
        { key: "discount", label: "Discount", type: "number", placeholder: "0.00", hideInTable: true },
        { key: "total", label: "Total", hideInForm: true },
        { key: "amountPaid", label: "Amount Paid", hideInForm: true },
        { key: "status", label: "Status", options: [
          { value: "draft", label: "Draft" },
          { value: "sent", label: "Sent" },
          { value: "paid", label: "Paid" },
          { value: "overdue", label: "Overdue" },
          { value: "partial", label: "Partial" },
        ], default: "draft" },
        { key: "currency", label: "Currency", placeholder: "USD", default: "USD", hideInTable: true },
        { key: "notes", label: "Notes", type: "textarea", placeholder: "Invoice notes", hideInTable: true },
      ]}
    />
  );
}
