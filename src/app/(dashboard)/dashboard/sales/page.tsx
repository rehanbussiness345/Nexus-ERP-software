"use client";
import { CrudPage } from "@/components/CrudPage";

export default function SalesPage() {
  return (
    <CrudPage
      title="Sales Orders"
      description="Manage your sales pipeline from order to delivery."
      apiUrl="/api/sales-orders"
      addLabel="Create Sales Order"
      fields={[
        { key: "orderNumber", label: "Order #", placeholder: "Auto-generated" },
        { key: "orderDate", label: "Order Date", type: "date", required: true },
        { key: "deliveryDate", label: "Delivery Date", type: "date" },
        { key: "subtotal", label: "Subtotal", type: "number", placeholder: "0.00", required: true },
        { key: "taxAmount", label: "Tax", type: "number", placeholder: "0.00" },
        { key: "discount", label: "Discount", type: "number", placeholder: "0.00", hideInTable: true },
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
