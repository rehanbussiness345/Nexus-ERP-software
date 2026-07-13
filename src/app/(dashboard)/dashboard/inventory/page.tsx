"use client";
import { CrudPage } from "@/components/CrudPage";

export default function InventoryPage() {
  return (
    <CrudPage
      title="Products & Inventory"
      description="Manage your product catalog and stock levels."
      apiUrl="/api/products"
      addLabel="Add Product"
      fields={[
        { key: "name", label: "Product Name", required: true, placeholder: "Product name" },
        { key: "sku", label: "SKU", placeholder: "SKU-001" },
        { key: "barcode", label: "Barcode", placeholder: "Barcode", hideInTable: true },
        { key: "unitPrice", label: "Unit Price", type: "number", placeholder: "0.00" },
        { key: "costPrice", label: "Cost Price", type: "number", placeholder: "0.00" },
        { key: "taxRate", label: "Tax Rate %", type: "number", placeholder: "0", hideInTable: true },
        { key: "unit", label: "Unit", placeholder: "pcs", default: "pcs", hideInTable: true },
        { key: "stockQuantity", label: "Stock Qty", type: "number", placeholder: "0", default: "0" },
        { key: "reorderLevel", label: "Reorder Level", type: "number", placeholder: "10", default: "10", hideInTable: true },
        { key: "description", label: "Description", type: "textarea", placeholder: "Product description", hideInTable: true },
        { key: "status", label: "Status", options: [{ value: "active", label: "Active" }, { value: "inactive", label: "Inactive" }], default: "active" },
      ]}
    />
  );
}
