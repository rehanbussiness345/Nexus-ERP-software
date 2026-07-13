// ============================================
// NexusERP - TypeScript Type Definitions
// ============================================

// User Roles
export type UserRole =
  | "super_admin"
  | "company_admin"
  | "accountant"
  | "sales_manager"
  | "purchase_manager"
  | "inventory_manager"
  | "hr_manager"
  | "employee"
  | "customer"
  | "vendor";

// Status Types
export type Status = "active" | "inactive" | "pending" | "suspended";
export type InvoiceStatus = "draft" | "sent" | "paid" | "overdue" | "cancelled" | "partial";
export type OrderStatus = "draft" | "confirmed" | "processing" | "shipped" | "delivered" | "cancelled";
export type PaymentMethod = "stripe" | "paypal" | "bank_transfer" | "upi" | "cash" | "razorpay";
export type Priority = "low" | "medium" | "high" | "urgent";
export type LeaveStatus = "pending" | "approved" | "rejected";
export type ExpenseStatus = "pending" | "approved" | "rejected" | "reimbursed";
export type LeadStatus = "new" | "contacted" | "qualified" | "proposal" | "negotiation" | "won" | "lost";
export type TaskStatus = "todo" | "in_progress" | "review" | "done";
export type AccountType = "asset" | "liability" | "equity" | "revenue" | "expense";

// User
export interface User {
  id: string;
  companyId: string | null;
  email: string;
  firstName: string;
  lastName: string | null;
  phone: string | null;
  avatar: string | null;
  role: UserRole;
  status: Status;
  lastLogin: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

// Company
export interface Company {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  address: string | null;
  city: string | null;
  state: string | null;
  country: string | null;
  zipCode: string | null;
  taxId: string | null;
  currency: string;
  logo: string | null;
  website: string | null;
  industry: string | null;
  plan: string;
  status: Status;
  createdAt: Date;
  updatedAt: Date;
}

// Customer
export interface Customer {
  id: string;
  companyId: string;
  name: string;
  email: string | null;
  phone: string | null;
  address: string | null;
  city: string | null;
  country: string | null;
  taxId: string | null;
  creditLimit: number;
  outstandingBalance: number;
  status: Status;
  notes: string | null;
  createdAt: Date;
  updatedAt: Date;
}

// Vendor
export interface Vendor {
  id: string;
  companyId: string;
  name: string;
  email: string | null;
  phone: string | null;
  address: string | null;
  city: string | null;
  country: string | null;
  taxId: string | null;
  paymentTerms: string | null;
  status: Status;
  notes: string | null;
  createdAt: Date;
  updatedAt: Date;
}

// Product
export interface Product {
  id: string;
  companyId: string;
  categoryId: string | null;
  name: string;
  sku: string | null;
  barcode: string | null;
  description: string | null;
  unitPrice: number;
  costPrice: number;
  taxRate: number;
  unit: string;
  stockQuantity: number;
  reorderLevel: number;
  image: string | null;
  status: Status;
  createdAt: Date;
  updatedAt: Date;
}

// Invoice
export interface Invoice {
  id: string;
  companyId: string;
  customerId: string | null;
  invoiceNumber: string;
  issueDate: string;
  dueDate: string;
  subtotal: number;
  taxAmount: number;
  discount: number;
  total: number;
  amountPaid: number;
  status: InvoiceStatus;
  notes: string | null;
  currency: string;
  createdAt: Date;
  updatedAt: Date;
}

// Lead
export interface Lead {
  id: string;
  companyId: string;
  name: string;
  email: string | null;
  phone: string | null;
  company: string | null;
  source: string | null;
  status: LeadStatus;
  value: number;
  assignedTo: string | null;
  notes: string | null;
  createdAt: Date;
  updatedAt: Date;
}

// Project
export interface Project {
  id: string;
  companyId: string;
  name: string;
  description: string | null;
  customerId: string | null;
  managerId: string | null;
  startDate: string | null;
  endDate: string | null;
  budget: number;
  progress: number;
  status: string;
  createdAt: Date;
  updatedAt: Date;
}

// Employee
export interface Employee {
  id: string;
  companyId: string;
  userId: string | null;
  departmentId: string | null;
  employeeId: string | null;
  designation: string | null;
  joinDate: string | null;
  salary: number;
  bankAccount: string | null;
  emergencyContact: string | null;
  status: Status;
  createdAt: Date;
  updatedAt: Date;
}

// Dashboard Types
export interface DashboardOverview {
  revenue: number;
  expenses: number;
  profit: number;
  outstanding: number;
  cashFlow: number;
  invoiceCount: number;
  paymentCount: number;
  totalPayments: number;
}

export interface DashboardCounts {
  customers: number;
  vendors: number;
  products: number;
  employees: number;
  salesOrders: number;
  purchaseOrders: number;
  leads: number;
  projects: number;
}

export interface MonthlyData {
  month: string;
  revenue: number;
  expenses: number;
  profit: number;
}

export interface DashboardData {
  overview: DashboardOverview;
  counts: DashboardCounts;
  recentInvoices: Invoice[];
  monthlyData: MonthlyData[];
}

// API Response Types
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: unknown;
  };
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
    totalPages?: number;
  };
}

// Auth Types
export interface AuthUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string | null;
  role: UserRole;
  companyId: string | null;
}

export interface AuthState {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// Form Types
export interface FormFieldConfig {
  key: string;
  label: string;
  type?: "text" | "email" | "password" | "number" | "date" | "textarea" | "select";
  placeholder?: string;
  required?: boolean;
  options?: { value: string; label: string }[];
  validation?: (value: string) => string | null;
}
