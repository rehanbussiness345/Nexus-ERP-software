"use client";
import { useState, useEffect } from "react";
import { formatCurrency, formatDate, getStatusColor } from "@/lib/utils";
import { DashboardCharts } from "@/components/DashboardCharts";

interface DashboardData {
  overview: {
    revenue: number;
    expenses: number;
    profit: number;
    outstanding: number;
    cashFlow: number;
    invoiceCount: number;
    paymentCount: number;
    totalPayments: number;
  };
  counts: Record<string, number>;
  recentInvoices: Array<{ id: string; invoiceNumber: string; total: string; status: string; dueDate: string; createdAt: string }>;
  monthlyData: Array<{ month: string; revenue: number; expenses: number; profit: number }>;
}

const KPI_CARDS = [
  { key: "revenue", label: "Total Revenue", icon: "💰", color: "from-emerald-500 to-emerald-600" },
  { key: "expenses", label: "Total Expenses", icon: "📉", color: "from-red-500 to-red-600" },
  { key: "profit", label: "Net Profit", icon: "📈", color: "from-blue-500 to-blue-600" },
  { key: "outstanding", label: "Outstanding", icon: "⏳", color: "from-amber-500 to-amber-600" },
];

const MODULE_CARDS = [
  { key: "customers", label: "Customers", icon: "👤", href: "/dashboard/customers", color: "bg-blue-50 text-blue-600" },
  { key: "vendors", label: "Vendors", icon: "🏪", href: "/dashboard/vendors", color: "bg-purple-50 text-purple-600" },
  { key: "products", label: "Products", icon: "📦", href: "/dashboard/inventory", color: "bg-emerald-50 text-emerald-600" },
  { key: "employees", label: "Employees", icon: "👥", href: "/dashboard/hr", color: "bg-indigo-50 text-indigo-600" },
  { key: "salesOrders", label: "Sales Orders", icon: "💰", href: "/dashboard/sales", color: "bg-amber-50 text-amber-600" },
  { key: "purchaseOrders", label: "Purchase Orders", icon: "🛍️", href: "/dashboard/purchases", color: "bg-pink-50 text-pink-600" },
  { key: "leads", label: "CRM Leads", icon: "🎯", href: "/dashboard/crm", color: "bg-cyan-50 text-cyan-600" },
  { key: "projects", label: "Projects", icon: "📋", href: "/dashboard/projects", color: "bg-orange-50 text-orange-600" },
];

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("erp_token");
        const res = await fetch("/api/dashboard", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          setData(await res.json());
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
      </div>
    );
  }

  const overview = data?.overview || { revenue: 0, expenses: 0, profit: 0, outstanding: 0, cashFlow: 0, invoiceCount: 0, paymentCount: 0, totalPayments: 0 };
  const counts = data?.counts || {};
  const monthlyData = data?.monthlyData || [];
  const recentInvoices = data?.recentInvoices || [];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">Welcome back! Here&apos;s your business overview.</p>
        </div>
        <div className="flex items-center gap-3">
          <select className="px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white">
            <option>Last 30 Days</option>
            <option>Last 7 Days</option>
            <option>Last 90 Days</option>
            <option>This Year</option>
          </select>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {KPI_CARDS.map((kpi) => (
          <div key={kpi.key} className="bg-white rounded-xl border border-gray-100 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${kpi.color} flex items-center justify-center text-white text-lg`}>
                {kpi.icon}
              </div>
              <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                {kpi.key === "expenses" ? "-3.2%" : "+12.5%"}
              </span>
            </div>
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">{kpi.label}</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">
              {formatCurrency(overview[kpi.key as keyof typeof overview])}
            </p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-base font-semibold text-gray-900">Revenue vs Expenses</h3>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1"><span className="w-3 h-3 bg-primary-500 rounded-sm" /> Revenue</span>
              <span className="flex items-center gap-1"><span className="w-3 h-3 bg-red-400 rounded-sm" /> Expenses</span>
            </div>
          </div>
          <DashboardCharts data={monthlyData} />
        </div>
        <div className="bg-white rounded-xl border border-gray-100 p-6">
          <h3 className="text-base font-semibold text-gray-900 mb-4">Quick Stats</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="text-sm text-gray-600">Total Invoices</span>
              <span className="text-sm font-bold text-gray-900">{overview.invoiceCount}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="text-sm text-gray-600">Payments Received</span>
              <span className="text-sm font-bold text-gray-900">{overview.paymentCount}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="text-sm text-gray-600">Cash Flow</span>
              <span className="text-sm font-bold text-emerald-600">{formatCurrency(overview.cashFlow)}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="text-sm text-gray-600">Collections</span>
              <span className="text-sm font-bold text-gray-900">{formatCurrency(overview.totalPayments)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Module Cards & Recent Invoices */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <h3 className="text-base font-semibold text-gray-900 mb-4">Modules Overview</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {MODULE_CARDS.map((m) => (
              <a key={m.key} href={m.href} className="bg-white rounded-xl border border-gray-100 p-4 hover:shadow-md hover:border-primary-200 transition-all group">
                <div className={`w-10 h-10 rounded-lg ${m.color} flex items-center justify-center text-xl mb-3`}>{m.icon}</div>
                <p className="text-2xl font-bold text-gray-900">{counts[m.key] || 0}</p>
                <p className="text-xs text-gray-500 mt-0.5 group-hover:text-primary-600 transition-colors">{m.label}</p>
              </a>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-gray-900">Recent Invoices</h3>
            <a href="/dashboard/invoices" className="text-xs font-medium text-primary-600 hover:text-primary-700">View All</a>
          </div>
          <div className="space-y-3">
            {recentInvoices.length === 0 ? (
              <p className="text-sm text-gray-400 text-center py-8">No invoices yet</p>
            ) : (
              recentInvoices.map((inv) => (
                <div key={inv.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{inv.invoiceNumber}</p>
                    <p className="text-xs text-gray-500">{formatDate(inv.createdAt)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-gray-900">{formatCurrency(inv.total)}</p>
                    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(inv.status || "draft")}`}>
                      {inv.status}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
