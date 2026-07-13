import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "NexusERP — Enterprise Resource Planning",
  description: "Complete ERP solution for managing finance, sales, inventory, HR, CRM, and business operations from a single platform.",
  keywords: "ERP, accounting, inventory, CRM, HR, payroll, project management, business management",
  openGraph: {
    title: "NexusERP — Complete Business Management Platform",
    description: "Manage your entire business operations from a single, powerful dashboard.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-gray-50 text-gray-900 antialiased">{children}</body>
    </html>
  );
}
