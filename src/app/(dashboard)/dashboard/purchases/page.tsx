"use client";
import { CrudPage } from "@/components/CrudPage";

export default function PurchasesPage() {
  return (
    <CrudPage
      title="Purchase Orders"
      description="Manage your procurement and purchase orders."
      apiUrl="/api/purchase-orders"
      addLabel="Create Purchase Order"
      fields={[
        { key: "orderNumber", label: "Order #", placeholder: "Auto-generated" },
        { key: "orderDate", label: "Order Date", type: "date", required: true },
        { key: "expectedDate", label: "Expected Date", type: "date" },
        { key: "subtotal", label: "Subtotal", type: "number", placeholder: "0.00", required: true },
        { key: "taxAmount", label: "Tax", type: "number", placeholder: "0.00" },
        { key: "total", label: "Total", hideInForm: true },
        { key: "status", label: "Status", options: [
          { value: "draft", label: "Draft" },
          { value: "confirmed", label: "Confirmed" },
          { value: "processing", label: "Processing" },
          { value: "shipped", label: "Shipped" },
          { value: "delivered", label: "Delivered" },
          { value: "cancelled", label: "Cancelled" },
        ], default: "draft" },
        { key: "notes", label: "Notes", type: "textarea", placeholder: "Order notes", hideInTable: true },
      ]}
    />
  );
}
