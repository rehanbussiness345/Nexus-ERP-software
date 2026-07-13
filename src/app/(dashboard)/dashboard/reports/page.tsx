"use client";
import { PageHeader } from "@/components/PageHeader";

const REPORTS = [
  { category: "Financial", reports: [
    { name: "Profit & Loss Statement", icon: "📈", desc: "Revenue, expenses, and net profit over a period" },
    { name: "Balance Sheet", icon: "⚖️", desc: "Assets, liabilities, and equity snapshot" },
    { name: "Cash Flow Statement", icon: "💵", desc: "Cash inflows and outflows" },
    { name: "Trial Balance", icon: "📊", desc: "Debit and credit balances of all accounts" },
    { name: "General Ledger", icon: "📒", desc: "Detailed account transaction history" },
    { name: "Tax Report", icon: "🧾", desc: "Tax collected and paid summary" },
  ]},
  { category: "Sales", reports: [
    { name: "Sales Summary", icon: "💰", desc: "Total sales by period, customer, or product" },
    { name: "Invoice Aging", icon: "⏰", desc: "Outstanding invoices by age" },
    { name: "Customer Report", icon: "👤", desc: "Revenue and balance by customer" },
    { name: "Sales by Product", icon: "📦", desc: "Best-selling products analysis" },
  ]},
  { category: "Purchases", reports: [
    { name: "Purchase Summary", icon: "🛍️", desc: "Total purchases by period or vendor" },
    { name: "Vendor Report", icon: "🏪", desc: "Spending by vendor" },
    { name: "Bill Aging", icon: "📋", desc: "Outstanding bills by age" },
  ]},
  { category: "Inventory", reports: [
    { name: "Stock Summary", icon: "📦", desc: "Current stock levels across products" },
    { name: "Inventory Valuation", icon: "💎", desc: "Total value of inventory" },
    { name: "Low Stock Alert", icon: "⚠️", desc: "Products below reorder level" },
    { name: "Stock Movement", icon: "🔄", desc: "Stock inflow and outflow history" },
  ]},
  { category: "HR", reports: [
    { name: "Employee Directory", icon: "👥", desc: "Complete employee listing" },
    { name: "Payroll Summary", icon: "💳", desc: "Monthly payroll breakdown" },
    { name: "Leave Report", icon: "🗓️", desc: "Leave balances and history" },
    { name: "Attendance Report", icon: "⏱️", desc: "Employee attendance summary" },
  ]},
];

export default function ReportsPage() {
  return (
    <div className="animate-fade-in">
      <PageHeader title="Reports & Analytics" description="Generate comprehensive reports across all business modules." />

      <div className="space-y-8">
        {REPORTS.map((cat) => (
          <div key={cat.category}>
            <h2 className="text-lg font-bold text-gray-900 mb-4">{cat.category} Reports</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {cat.reports.map((r) => (
                <button key={r.name} className="bg-white rounded-xl border border-gray-100 p-5 text-left hover:shadow-md hover:border-primary-200 transition-all group">
                  <div className="text-2xl mb-3">{r.icon}</div>
                  <h3 className="text-sm font-semibold text-gray-900 group-hover:text-primary-600 mb-1">{r.name}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{r.desc}</p>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
