"use client";
import { CrudPage } from "@/components/CrudPage";

export default function CRMPage() {
  return (
    <CrudPage
      title="CRM — Leads & Pipeline"
      description="Track leads, manage opportunities, and grow your sales pipeline."
      apiUrl="/api/leads"
      addLabel="Add Lead"
      fields={[
        { key: "name", label: "Name", required: true, placeholder: "Lead name" },
        { key: "email", label: "Email", type: "email", placeholder: "Email address" },
        { key: "phone", label: "Phone", placeholder: "Phone number" },
        { key: "company", label: "Company", placeholder: "Company name" },
        { key: "source", label: "Source", options: [
          { value: "website", label: "Website" },
          { value: "referral", label: "Referral" },
          { value: "linkedin", label: "LinkedIn" },
          { value: "cold_call", label: "Cold Call" },
          { value: "trade_show", label: "Trade Show" },
          { value: "advertisement", label: "Advertisement" },
        ] },
        { key: "value", label: "Deal Value", type: "number", placeholder: "0.00" },
        { key: "status", label: "Status", options: [
          { value: "new", label: "New" },
          { value: "contacted", label: "Contacted" },
          { value: "qualified", label: "Qualified" },
          { value: "proposal", label: "Proposal" },
          { value: "negotiation", label: "Negotiation" },
          { value: "won", label: "Won" },
          { value: "lost", label: "Lost" },
        ], default: "new" },
        { key: "notes", label: "Notes", type: "textarea", placeholder: "Additional details", hideInTable: true },
      ]}
    />
  );
}
