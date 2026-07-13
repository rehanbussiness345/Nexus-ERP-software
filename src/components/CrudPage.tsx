"use client";
import { useState, useEffect, useCallback } from "react";
import { PageHeader } from "./PageHeader";
import { DataTable } from "./DataTable";
import { Modal } from "./Modal";
import { FormField } from "./FormField";
import { formatCurrency, formatDate, getStatusColor } from "@/lib/utils";

export interface FieldDef {
  key: string;
  label: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  options?: { value: string; label: string }[];
  tableRender?: (value: unknown, row: Record<string, unknown>) => React.ReactNode;
  hideInForm?: boolean;
  hideInTable?: boolean;
  default?: string;
}

interface CrudPageProps {
  title: string;
  description: string;
  apiUrl: string;
  fields: FieldDef[];
  addLabel: string;
}

export function CrudPage({ title, description, apiUrl, fields, addLabel }: CrudPageProps) {
  const [data, setData] = useState<Record<string, unknown>[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<Record<string, string>>({});

  const fetchData = useCallback(async () => {
    try {
      const token = localStorage.getItem("erp_token");
      const res = await fetch(apiUrl, { headers: { Authorization: `Bearer ${token}` } });
      if (res.ok) setData(await res.json());
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [apiUrl]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const openModal = () => {
    const defaults: Record<string, string> = {};
    fields.forEach((f) => { defaults[f.key] = f.default || ""; });
    setForm(defaults);
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const token = localStorage.getItem("erp_token");
      const res = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setModalOpen(false);
        fetchData();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  const columns = fields
    .filter((f) => !f.hideInTable)
    .map((f) => ({
      key: f.key,
      label: f.label,
      render: f.tableRender || ((value: unknown) => {
        if (f.key.includes("amount") || f.key.includes("price") || f.key.includes("total") || f.key.includes("salary") || f.key.includes("value") || f.key.includes("budget")) {
          return <span className="font-medium">{formatCurrency(String(value || 0))}</span>;
        }
        if (f.key.includes("date") || f.key === "createdAt") {
          return formatDate(value as string);
        }
        if (f.key === "status" || f.key === "priority") {
          return (
            <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${getStatusColor(String(value || ""))}`}>
              {String(value || "—")}
            </span>
          );
        }
        return String(value ?? "—");
      }),
    }));

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <PageHeader title={title} description={description} action={{ label: addLabel, onClick: openModal }} />
      <DataTable columns={columns} data={data} emptyMessage={`No ${title.toLowerCase()} found. Click "${addLabel}" to add one.`} />

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={addLabel} size="lg">
        <form onSubmit={handleSave} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {fields.filter((f) => !f.hideInForm).map((f) => (
              <FormField
                key={f.key}
                label={f.label}
                type={f.type}
                value={form[f.key] || ""}
                onChange={(v) => setForm({ ...form, [f.key]: v })}
                placeholder={f.placeholder}
                required={f.required}
                options={f.options}
              />
            ))}
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
            <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2.5 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">Cancel</button>
            <button type="submit" disabled={saving} className="px-6 py-2.5 text-sm font-semibold text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-all disabled:opacity-50 shadow-sm">
              {saving ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
