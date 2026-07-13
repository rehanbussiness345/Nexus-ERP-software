"use client";
import { CrudPage } from "@/components/CrudPage";

export default function VendorsPage() {
  return (
    <CrudPage
      title="Vendors"
      description="Manage your supplier and vendor relationships."
      apiUrl="/api/vendors"
      addLabel="Add Vendor"
      fields={[
        { key: "name", label: "Name", required: true, placeholder: "Vendor name" },
        { key: "email", label: "Email", type: "email", placeholder: "Email address" },
        { key: "phone", label: "Phone", placeholder: "Phone number" },
        { key: "city", label: "City", placeholder: "City" },
        { key: "country", label: "Country", placeholder: "Country" },
        { key: "address", label: "Address", type: "textarea", placeholder: "Full address", hideInTable: true },
        { key: "taxId", label: "Tax ID", placeholder: "Tax ID", hideInTable: true },
        { key: "paymentTerms", label: "Payment Terms", placeholder: "Net 30", hideInTable: true },
        { key: "status", label: "Status", options: [{ value: "active", label: "Active" }, { value: "inactive", label: "Inactive" }], default: "active" },
        { key: "notes", label: "Notes", type: "textarea", placeholder: "Additional notes", hideInTable: true },
      ]}
    />
  );
}
