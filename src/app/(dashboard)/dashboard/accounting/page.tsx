"use client";
import { useState, useEffect, useCallback } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Modal } from "@/components/Modal";
import { FormField } from "@/components/FormField";
import { formatCurrency } from "@/lib/utils";

interface Account {
  id: string;
  code: string;
  name: string;
  type: string;
  balance: string;
  description: string;
  isActive: boolean;
}

export default function AccountingPage() {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ code: "", name: "", type: "asset", description: "" });
  const [activeTab, setActiveTab] = useState("chart");

  const fetchAccounts = useCallback(async () => {
    try {
      const token = localStorage.getItem("erp_token");
      const res = await fetch("/api/accounting", { headers: { Authorization: `Bearer ${token}` } });
      if (res.ok) setAccounts(await res.json());
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { fetchAccounts(); }, [fetchAccounts]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem("erp_token");
    const res = await fetch("/api/accounting", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify(form),
    });
    if (res.ok) { setModalOpen(false); fetchAccounts(); }
  };

  const tabs = [
    { key: "chart", label: "Chart of Accounts" },
    { key: "journal", label: "Journal Entries" },
    { key: "ledger", label: "General Ledger" },
    { key: "trial", label: "Trial Balance" },
    { key: "pnl", label: "Profit & Loss" },
    { key: "balance", label: "Balance Sheet" },
  ];

  const accountTypes = ["asset", "liability", "equity", "revenue", "expense"];

  const totalByType = (type: string) =>
    accounts.filter((a) => a.type === type).reduce((sum, a) => sum + Number(a.balance || 0), 0);

  return (
    <div className="animate-fade-in">
      <PageHeader title="Accounting" description="Manage your chart of accounts, journal entries, and financial statements." action={{ label: "Add Account", onClick: () => setModalOpen(true) }} />

      {/* Tabs */}
      <div className="flex gap-1 mb-6 overflow-x-auto bg-white rounded-xl border border-gray-100 p-1.5">
        {tabs.map((t) => (
          <button key={t.key} onClick={() => setActiveTab(t.key)} className={`px-4 py-2 text-sm font-medium rounded-lg whitespace-nowrap transition-all ${activeTab === t.key ? "bg-primary-600 text-white shadow-sm" : "text-gray-600 hover:bg-gray-50"}`}>
            {t.label}
          </button>
        ))}
      </div>

      {activeTab === "chart" && (
        <div className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {accountTypes.map((type) => (
              <div key={type} className="bg-white rounded-xl border border-gray-100 p-4">
                <p className="text-xs font-medium text-gray-500 uppercase">{type}</p>
                <p className="text-xl font-bold text-gray-900 mt-1">{formatCurrency(totalByType(type))}</p>
                <p className="text-xs text-gray-400 mt-1">{accounts.filter(a => a.type === type).length} accounts</p>
              </div>
            ))}
          </div>

          {/* Accounts Table */}
          {loading ? (
            <div className="flex items-center justify-center h-32"><div className="w-8 h-8 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" /></div>
          ) : accounts.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-100 p-12 text-center">
              <div className="text-4xl mb-3">📒</div>
              <p className="text-sm text-gray-500">No accounts yet. Click &quot;Add Account&quot; to create your chart of accounts.</p>
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
              <table className="w-full">
                <thead><tr className="border-b border-gray-100">
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase px-6 py-4">Code</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase px-6 py-4">Account Name</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase px-6 py-4">Type</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase px-6 py-4">Balance</th>
                </tr></thead>
                <tbody className="divide-y divide-gray-50">
                  {accounts.map((a) => (
                    <tr key={a.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-mono text-gray-600">{a.code}</td>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{a.name}</td>
                      <td className="px-6 py-4 text-sm"><span className="px-2.5 py-1 bg-gray-100 rounded-full text-xs font-medium capitalize">{a.type}</span></td>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{formatCurrency(a.balance)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {activeTab === "pnl" && (
        <div className="bg-white rounded-xl border border-gray-100 p-8">
          <h2 className="text-lg font-bold text-gray-900 mb-6">Profit & Loss Statement</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-3">Revenue</h3>
              {accounts.filter(a => a.type === "revenue").map(a => (
                <div key={a.id} className="flex justify-between py-2 border-b border-gray-50">
                  <span className="text-sm text-gray-600">{a.name}</span>
                  <span className="text-sm font-medium">{formatCurrency(a.balance)}</span>
                </div>
              ))}
              <div className="flex justify-between py-2 font-bold text-emerald-600">
                <span className="text-sm">Total Revenue</span>
                <span className="text-sm">{formatCurrency(totalByType("revenue"))}</span>
              </div>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-3">Expenses</h3>
              {accounts.filter(a => a.type === "expense").map(a => (
                <div key={a.id} className="flex justify-between py-2 border-b border-gray-50">
                  <span className="text-sm text-gray-600">{a.name}</span>
                  <span className="text-sm font-medium">{formatCurrency(a.balance)}</span>
                </div>
              ))}
              <div className="flex justify-between py-2 font-bold text-red-600">
                <span className="text-sm">Total Expenses</span>
                <span className="text-sm">{formatCurrency(totalByType("expense"))}</span>
              </div>
            </div>
            <div className="border-t-2 border-gray-200 pt-4">
              <div className="flex justify-between font-bold text-lg">
                <span>Net Profit</span>
                <span className={totalByType("revenue") - totalByType("expense") >= 0 ? "text-emerald-600" : "text-red-600"}>
                  {formatCurrency(totalByType("revenue") - totalByType("expense"))}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "balance" && (
        <div className="bg-white rounded-xl border border-gray-100 p-8">
          <h2 className="text-lg font-bold text-gray-900 mb-6">Balance Sheet</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-sm font-semibold text-emerald-700 mb-3 uppercase">Assets</h3>
              {accounts.filter(a => a.type === "asset").map(a => (
                <div key={a.id} className="flex justify-between py-2 border-b border-gray-50">
                  <span className="text-sm text-gray-600">{a.name}</span>
                  <span className="text-sm font-medium">{formatCurrency(a.balance)}</span>
                </div>
              ))}
              <div className="flex justify-between py-3 font-bold text-emerald-600">
                <span>Total Assets</span>
                <span>{formatCurrency(totalByType("asset"))}</span>
              </div>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-red-700 mb-3 uppercase">Liabilities</h3>
              {accounts.filter(a => a.type === "liability").map(a => (
                <div key={a.id} className="flex justify-between py-2 border-b border-gray-50">
                  <span className="text-sm text-gray-600">{a.name}</span>
                  <span className="text-sm font-medium">{formatCurrency(a.balance)}</span>
                </div>
              ))}
              <div className="flex justify-between py-3 font-bold text-red-600">
                <span>Total Liabilities</span>
                <span>{formatCurrency(totalByType("liability"))}</span>
              </div>
              <h3 className="text-sm font-semibold text-blue-700 mb-3 mt-6 uppercase">Equity</h3>
              {accounts.filter(a => a.type === "equity").map(a => (
                <div key={a.id} className="flex justify-between py-2 border-b border-gray-50">
                  <span className="text-sm text-gray-600">{a.name}</span>
                  <span className="text-sm font-medium">{formatCurrency(a.balance)}</span>
                </div>
              ))}
              <div className="flex justify-between py-3 font-bold text-blue-600">
                <span>Total Equity</span>
                <span>{formatCurrency(totalByType("equity"))}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {(activeTab === "journal" || activeTab === "ledger" || activeTab === "trial") && (
        <div className="bg-white rounded-xl border border-gray-100 p-12 text-center">
          <div className="text-4xl mb-3">{activeTab === "journal" ? "📝" : activeTab === "ledger" ? "📕" : "⚖️"}</div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">{tabs.find(t => t.key === activeTab)?.label}</h3>
          <p className="text-sm text-gray-500 max-w-md mx-auto">Create accounts in the Chart of Accounts tab first. {tabs.find(t => t.key === activeTab)?.label} will be generated automatically from your transactions.</p>
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Add Account">
        <form onSubmit={handleSave} className="space-y-5">
          <FormField label="Account Code" value={form.code} onChange={(v) => setForm({ ...form, code: v })} required placeholder="1000" />
          <FormField label="Account Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required placeholder="Cash" />
          <FormField label="Type" value={form.type} onChange={(v) => setForm({ ...form, type: v })} options={accountTypes.map(t => ({ value: t, label: t.charAt(0).toUpperCase() + t.slice(1) }))} />
          <FormField label="Description" value={form.description} onChange={(v) => setForm({ ...form, description: v })} type="textarea" placeholder="Account description" />
          <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
            <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2.5 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200">Cancel</button>
            <button type="submit" className="px-6 py-2.5 text-sm font-semibold text-white bg-primary-600 rounded-lg hover:bg-primary-700 shadow-sm">Save Account</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
