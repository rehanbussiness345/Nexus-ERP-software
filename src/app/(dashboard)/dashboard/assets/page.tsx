"use client";
import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";

const SAMPLE_ASSETS = [
  { id: "1", name: "MacBook Pro 16\"", category: "Electronics", purchaseDate: "2024-01-15", purchasePrice: 2499, currentValue: 1999, location: "Office A", status: "active" },
  { id: "2", name: "Office Desk Set", category: "Furniture", purchaseDate: "2023-06-20", purchasePrice: 899, currentValue: 720, location: "Office B", status: "active" },
  { id: "3", name: "Conference Projector", category: "Electronics", purchaseDate: "2023-03-10", purchasePrice: 1200, currentValue: 840, location: "Meeting Room", status: "active" },
];

export default function AssetsPage() {
  const [assets] = useState(SAMPLE_ASSETS);

  return (
    <div className="animate-fade-in">
      <PageHeader title="Asset Management" description="Track company assets, depreciation, and maintenance." action={{ label: "Add Asset", onClick: () => {} }} />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Assets", value: assets.length, icon: "🏢" },
          { label: "Total Value", value: `$${assets.reduce((s, a) => s + a.purchasePrice, 0).toLocaleString()}`, icon: "💰" },
          { label: "Current Value", value: `$${assets.reduce((s, a) => s + a.currentValue, 0).toLocaleString()}`, icon: "📊" },
          { label: "Depreciation", value: `$${assets.reduce((s, a) => s + (a.purchasePrice - a.currentValue), 0).toLocaleString()}`, icon: "📉" },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-xl border border-gray-100 p-5">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">{s.icon}</span>
              <span className="text-xs font-medium text-gray-500 uppercase">{s.label}</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <table className="w-full">
          <thead><tr className="border-b border-gray-100">
            {["Asset Name", "Category", "Purchase Date", "Purchase Price", "Current Value", "Location", "Status"].map(h => (
              <th key={h} className="text-left text-xs font-semibold text-gray-500 uppercase px-6 py-4">{h}</th>
            ))}
          </tr></thead>
          <tbody className="divide-y divide-gray-50">
            {assets.map(a => (
              <tr key={a.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm font-medium text-gray-900">{a.name}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{a.category}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{a.purchaseDate}</td>
                <td className="px-6 py-4 text-sm font-medium">${a.purchasePrice.toLocaleString()}</td>
                <td className="px-6 py-4 text-sm font-medium">${a.currentValue.toLocaleString()}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{a.location}</td>
                <td className="px-6 py-4"><span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-medium capitalize">{a.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
