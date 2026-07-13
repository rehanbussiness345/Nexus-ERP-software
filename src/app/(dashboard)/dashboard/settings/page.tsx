"use client";
import { useState, useEffect } from "react";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("company");
  const [user, setUser] = useState<Record<string, string>>({});

  useEffect(() => {
    const stored = localStorage.getItem("erp_user");
    if (stored) {
      const userData = JSON.parse(stored);
      Promise.resolve().then(() => setUser(userData));
    }
  }, []);

  const tabs = [
    { key: "company", label: "Company", icon: "🏢" },
    { key: "profile", label: "Profile", icon: "👤" },
    { key: "roles", label: "Roles & Permissions", icon: "🔐" },
    { key: "billing", label: "Billing & Plans", icon: "💳" },
    { key: "notifications", label: "Notifications", icon: "🔔" },
    { key: "integrations", label: "Integrations", icon: "🔗" },
    { key: "security", label: "Security", icon: "🛡️" },
    { key: "audit", label: "Audit Log", icon: "📜" },
  ];

  return (
    <div className="animate-fade-in">
      <h1 className="text-2xl font-bold text-gray-900 mb-1">Settings</h1>
      <p className="text-sm text-gray-500 mb-6">Manage your account and company settings.</p>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Settings Sidebar */}
        <div className="w-full md:w-56 shrink-0">
          <div className="bg-white rounded-xl border border-gray-100 p-2">
            {tabs.map((t) => (
              <button key={t.key} onClick={() => setActiveTab(t.key)} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === t.key ? "bg-primary-50 text-primary-600" : "text-gray-600 hover:bg-gray-50"}`}>
                <span>{t.icon}</span>
                <span>{t.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Settings Content */}
        <div className="flex-1">
          {activeTab === "company" && (
            <div className="bg-white rounded-xl border border-gray-100 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-6">Company Settings</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {[
                  { label: "Company Name", placeholder: "Acme Inc.", value: "" },
                  { label: "Industry", placeholder: "Technology", value: "" },
                  { label: "Email", placeholder: "admin@company.com", value: "" },
                  { label: "Phone", placeholder: "+1 234 567 890", value: "" },
                  { label: "Country", placeholder: "United States", value: "" },
                  { label: "Currency", placeholder: "USD", value: "USD" },
                  { label: "Tax ID", placeholder: "XX-XXXXXXX", value: "" },
                  { label: "Website", placeholder: "https://company.com", value: "" },
                ].map((f) => (
                  <div key={f.label}>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">{f.label}</label>
                    <input type="text" placeholder={f.placeholder} defaultValue={f.value} className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent" />
                  </div>
                ))}
              </div>
              <div className="mt-6 flex justify-end">
                <button className="px-6 py-2.5 bg-primary-600 text-white text-sm font-semibold rounded-lg hover:bg-primary-700 shadow-sm">Save Changes</button>
              </div>
            </div>
          )}

          {activeTab === "profile" && (
            <div className="bg-white rounded-xl border border-gray-100 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-6">Profile Settings</h2>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center text-2xl font-bold text-primary-600">
                  {user.firstName?.[0]}{user.lastName?.[0]}
                </div>
                <div>
                  <p className="text-base font-semibold text-gray-900">{user.firstName} {user.lastName}</p>
                  <p className="text-sm text-gray-500">{user.email}</p>
                  <p className="text-xs text-primary-600 capitalize mt-1">{user.role?.replace("_", " ")}</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">First Name</label>
                  <input type="text" defaultValue={user.firstName} className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Last Name</label>
                  <input type="text" defaultValue={user.lastName} className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
                  <input type="email" defaultValue={user.email} className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone</label>
                  <input type="text" placeholder="+1 234 567 890" className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent" />
                </div>
              </div>
              <div className="mt-6 flex justify-end">
                <button className="px-6 py-2.5 bg-primary-600 text-white text-sm font-semibold rounded-lg hover:bg-primary-700 shadow-sm">Update Profile</button>
              </div>
            </div>
          )}

          {activeTab === "roles" && (
            <div className="bg-white rounded-xl border border-gray-100 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-6">Roles & Permissions</h2>
              <div className="space-y-3">
                {[
                  { role: "Super Admin", perms: "Full system access", count: 1, color: "bg-red-100 text-red-700" },
                  { role: "Company Admin", perms: "Full company access", count: 1, color: "bg-purple-100 text-purple-700" },
                  { role: "Accountant", perms: "Accounting, Reports, Expenses", count: 0, color: "bg-blue-100 text-blue-700" },
                  { role: "Sales Manager", perms: "Sales, CRM, Customers", count: 0, color: "bg-emerald-100 text-emerald-700" },
                  { role: "Purchase Manager", perms: "Purchases, Vendors", count: 0, color: "bg-amber-100 text-amber-700" },
                  { role: "Inventory Manager", perms: "Inventory, Products", count: 0, color: "bg-cyan-100 text-cyan-700" },
                  { role: "HR Manager", perms: "HR, Payroll, Employees", count: 0, color: "bg-pink-100 text-pink-700" },
                  { role: "Employee", perms: "Dashboard, Projects, Expenses", count: 0, color: "bg-gray-100 text-gray-700" },
                ].map((r) => (
                  <div key={r.role} className="flex items-center justify-between p-4 border border-gray-100 rounded-lg hover:bg-gray-50">
                    <div className="flex items-center gap-3">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${r.color}`}>{r.role}</span>
                      <span className="text-sm text-gray-500">{r.perms}</span>
                    </div>
                    <span className="text-xs text-gray-400">{r.count} users</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "security" && (
            <div className="bg-white rounded-xl border border-gray-100 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-6">Security Settings</h2>
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 border border-gray-100 rounded-lg">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">Two-Factor Authentication</h3>
                    <p className="text-xs text-gray-500 mt-1">Add an extra layer of security to your account</p>
                  </div>
                  <button className="px-4 py-2 text-sm font-medium text-primary-600 border border-primary-200 rounded-lg hover:bg-primary-50">Enable</button>
                </div>
                <div className="flex items-center justify-between p-4 border border-gray-100 rounded-lg">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">Change Password</h3>
                    <p className="text-xs text-gray-500 mt-1">Update your account password</p>
                  </div>
                  <button className="px-4 py-2 text-sm font-medium text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50">Change</button>
                </div>
                <div className="flex items-center justify-between p-4 border border-gray-100 rounded-lg">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">Active Sessions</h3>
                    <p className="text-xs text-gray-500 mt-1">Manage your active login sessions</p>
                  </div>
                  <button className="px-4 py-2 text-sm font-medium text-red-600 border border-red-200 rounded-lg hover:bg-red-50">Revoke All</button>
                </div>
              </div>
            </div>
          )}

          {!["company", "profile", "roles", "security"].includes(activeTab) && (
            <div className="bg-white rounded-xl border border-gray-100 p-12 text-center">
              <div className="text-4xl mb-3">{tabs.find(t => t.key === activeTab)?.icon}</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{tabs.find(t => t.key === activeTab)?.label}</h3>
              <p className="text-sm text-gray-500">Configure your {tabs.find(t => t.key === activeTab)?.label.toLowerCase()} settings.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
