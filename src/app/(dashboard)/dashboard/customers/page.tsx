"use client";
import { CrudPage } from "@/components/CrudPage";

export default function CustomersPage() {
  return (
    <CrudPage
      title="Customers"
      description="Manage your customer base and track relationships."
      apiUrl="/api/customers"
      addLabel="Add Customer"
      fields={[
        { key: "name", label: "Name", required: true, placeholder: "Customer name" },
        { key: "email", label: "Email", type: "email", placeholder: "Email address" },
        { key: "phone", label: "Phone", placeholder: "Phone number" },
        { key: "city", label: "City", placeholder: "City" },
        { key: "country", label: "Country", placeholder: "Country" },
        { key: "address", label: "Address", type: "textarea", placeholder: "Full address", hideInTable: true },
        { key: "taxId", label: "Tax ID", placeholder: "Tax identification number", hideInTable: true },
        { key: "creditLimit", label: "Credit Limit", type: "number", placeholder: "0.00", hideInTable: true },
        { key: "outstandingBalance", label: "Outstanding", hideInForm: true },
        { key: "status", label: "Status", options: [{ value: "active", label: "Active" }, { value: "inactive", label: "Inactive" }], default: "active" },
        { key: "notes", label: "Notes", type: "textarea", placeholder: "Additional notes", hideInTable: true },
      ]}
    />
  );
}
