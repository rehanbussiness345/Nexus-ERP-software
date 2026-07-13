# NexusERP Database Schema

## Overview

NexusERP uses PostgreSQL with Drizzle ORM. The schema is designed for multi-tenant architecture with company-level isolation.

## Entity Relationship

```
┌─────────────────┐
│    Companies    │
└────────┬────────┘
         │
         │ 1:N
         ▼
┌─────────────────┐     ┌─────────────────┐
│      Users      │────▶│   Departments   │
└────────┬────────┘     └─────────────────┘
         │
         │ 1:N
         ▼
┌─────────────────┐     ┌─────────────────┐
│    Employees    │────▶│    Projects     │
└─────────────────┘     └────────┬────────┘
                                 │
                                 │ 1:N
                                 ▼
                        ┌─────────────────┐
                        │      Tasks      │
                        └─────────────────┘

┌─────────────────┐
│    Customers    │
└────────┬────────┘
         │
         │ 1:N
         ▼
┌─────────────────┐     ┌─────────────────┐
│  Sales Orders   │────▶│    Invoices     │
└─────────────────┘     └────────┬────────┘
                                 │
                                 │ 1:N
                                 ▼
                        ┌─────────────────┐
                        │    Payments     │
                        └─────────────────┘

┌─────────────────┐
│     Vendors     │
└────────┬────────┘
         │
         │ 1:N
         ▼
┌─────────────────┐
│ Purchase Orders │
└─────────────────┘

┌─────────────────┐     ┌─────────────────┐
│   Categories    │────▶│    Products     │
└─────────────────┘     └─────────────────┘
```

## Tables

### Core Tables

#### companies
Multi-tenant organization entity.

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| name | VARCHAR(255) | Company name |
| email | VARCHAR(255) | Contact email |
| phone | VARCHAR(50) | Phone number |
| address | TEXT | Street address |
| city | VARCHAR(100) | City |
| state | VARCHAR(100) | State/Province |
| country | VARCHAR(100) | Country |
| zip_code | VARCHAR(20) | Postal code |
| tax_id | VARCHAR(100) | Tax identification |
| currency | VARCHAR(10) | Default currency |
| logo | TEXT | Logo URL |
| website | VARCHAR(255) | Website URL |
| industry | VARCHAR(100) | Industry type |
| plan | VARCHAR(50) | Subscription plan |
| status | ENUM | active/inactive/pending/suspended |
| created_at | TIMESTAMP | Creation timestamp |
| updated_at | TIMESTAMP | Last update |

#### users
User accounts and authentication.

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| company_id | UUID | FK to companies |
| email | VARCHAR(255) | Unique email |
| password | VARCHAR(255) | Hashed password |
| first_name | VARCHAR(100) | First name |
| last_name | VARCHAR(100) | Last name |
| phone | VARCHAR(50) | Phone number |
| avatar | TEXT | Avatar URL |
| role | ENUM | User role |
| two_factor_enabled | BOOLEAN | 2FA status |
| two_factor_secret | VARCHAR(255) | 2FA secret |
| status | ENUM | Account status |
| last_login | TIMESTAMP | Last login time |
| created_at | TIMESTAMP | Creation timestamp |
| updated_at | TIMESTAMP | Last update |

### Sales Tables

#### customers
Customer records.

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| company_id | UUID | FK to companies |
| name | VARCHAR(255) | Customer name |
| email | VARCHAR(255) | Email |
| phone | VARCHAR(50) | Phone |
| address | TEXT | Address |
| city | VARCHAR(100) | City |
| country | VARCHAR(100) | Country |
| tax_id | VARCHAR(100) | Tax ID |
| credit_limit | DECIMAL(15,2) | Credit limit |
| outstanding_balance | DECIMAL(15,2) | Outstanding |
| status | ENUM | Status |
| notes | TEXT | Notes |
| created_at | TIMESTAMP | Created |
| updated_at | TIMESTAMP | Updated |

#### invoices
Sales invoices.

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| company_id | UUID | FK to companies |
| customer_id | UUID | FK to customers |
| invoice_number | VARCHAR(50) | Invoice number |
| issue_date | DATE | Issue date |
| due_date | DATE | Due date |
| subtotal | DECIMAL(15,2) | Subtotal |
| tax_amount | DECIMAL(15,2) | Tax |
| discount | DECIMAL(15,2) | Discount |
| total | DECIMAL(15,2) | Total |
| amount_paid | DECIMAL(15,2) | Paid amount |
| status | ENUM | Invoice status |
| notes | TEXT | Notes |
| currency | VARCHAR(10) | Currency |
| created_at | TIMESTAMP | Created |
| updated_at | TIMESTAMP | Updated |

### Purchase Tables

#### vendors
Vendor/supplier records.

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| company_id | UUID | FK to companies |
| name | VARCHAR(255) | Vendor name |
| email | VARCHAR(255) | Email |
| phone | VARCHAR(50) | Phone |
| address | TEXT | Address |
| city | VARCHAR(100) | City |
| country | VARCHAR(100) | Country |
| tax_id | VARCHAR(100) | Tax ID |
| payment_terms | VARCHAR(100) | Payment terms |
| status | ENUM | Status |
| notes | TEXT | Notes |
| created_at | TIMESTAMP | Created |
| updated_at | TIMESTAMP | Updated |

#### purchase_orders
Purchase orders.

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| company_id | UUID | FK to companies |
| vendor_id | UUID | FK to vendors |
| order_number | VARCHAR(50) | Order number |
| order_date | DATE | Order date |
| expected_date | DATE | Expected delivery |
| subtotal | DECIMAL(15,2) | Subtotal |
| tax_amount | DECIMAL(15,2) | Tax |
| total | DECIMAL(15,2) | Total |
| status | ENUM | Order status |
| notes | TEXT | Notes |
| created_at | TIMESTAMP | Created |
| updated_at | TIMESTAMP | Updated |

### Inventory Tables

#### products
Product catalog.

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| company_id | UUID | FK to companies |
| category_id | UUID | FK to categories |
| name | VARCHAR(255) | Product name |
| sku | VARCHAR(100) | SKU code |
| barcode | VARCHAR(100) | Barcode |
| description | TEXT | Description |
| unit_price | DECIMAL(15,2) | Selling price |
| cost_price | DECIMAL(15,2) | Cost price |
| tax_rate | DECIMAL(5,2) | Tax rate % |
| unit | VARCHAR(50) | Unit of measure |
| stock_quantity | INTEGER | Current stock |
| reorder_level | INTEGER | Reorder point |
| image | TEXT | Image URL |
| status | ENUM | Status |
| created_at | TIMESTAMP | Created |
| updated_at | TIMESTAMP | Updated |

### Accounting Tables

#### chart_of_accounts
General ledger accounts.

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| company_id | UUID | FK to companies |
| code | VARCHAR(20) | Account code |
| name | VARCHAR(255) | Account name |
| type | ENUM | Account type |
| parent_id | UUID | Parent account |
| balance | DECIMAL(15,2) | Current balance |
| description | TEXT | Description |
| is_active | BOOLEAN | Active status |
| created_at | TIMESTAMP | Created |

### HR Tables

#### employees
Employee records.

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| company_id | UUID | FK to companies |
| user_id | UUID | FK to users |
| department_id | UUID | FK to departments |
| employee_id | VARCHAR(50) | Employee ID |
| designation | VARCHAR(100) | Job title |
| join_date | DATE | Hire date |
| salary | DECIMAL(15,2) | Base salary |
| bank_account | VARCHAR(100) | Bank details |
| emergency_contact | VARCHAR(100) | Emergency contact |
| status | ENUM | Status |
| created_at | TIMESTAMP | Created |
| updated_at | TIMESTAMP | Updated |

### CRM Tables

#### leads
Sales leads.

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| company_id | UUID | FK to companies |
| name | VARCHAR(255) | Lead name |
| email | VARCHAR(255) | Email |
| phone | VARCHAR(50) | Phone |
| company | VARCHAR(255) | Lead company |
| source | VARCHAR(100) | Lead source |
| status | ENUM | Pipeline stage |
| value | DECIMAL(15,2) | Deal value |
| assigned_to | UUID | FK to users |
| notes | TEXT | Notes |
| created_at | TIMESTAMP | Created |
| updated_at | TIMESTAMP | Updated |

### Project Tables

#### projects
Project records.

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| company_id | UUID | FK to companies |
| name | VARCHAR(255) | Project name |
| description | TEXT | Description |
| customer_id | UUID | FK to customers |
| manager_id | UUID | FK to users |
| start_date | DATE | Start date |
| end_date | DATE | End date |
| budget | DECIMAL(15,2) | Budget |
| progress | INTEGER | Progress % |
| status | VARCHAR(20) | Status |
| created_at | TIMESTAMP | Created |
| updated_at | TIMESTAMP | Updated |

#### tasks
Project tasks.

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| project_id | UUID | FK to projects |
| company_id | UUID | FK to companies |
| title | VARCHAR(255) | Task title |
| description | TEXT | Description |
| assignee_id | UUID | FK to users |
| priority | ENUM | Priority level |
| status | ENUM | Task status |
| due_date | DATE | Due date |
| estimated_hours | DECIMAL(8,2) | Estimate |
| actual_hours | DECIMAL(8,2) | Actual time |
| created_at | TIMESTAMP | Created |
| updated_at | TIMESTAMP | Updated |

## Enums

### user_role
```
super_admin, company_admin, accountant, sales_manager,
purchase_manager, inventory_manager, hr_manager,
employee, customer, vendor
```

### status
```
active, inactive, pending, suspended
```

### invoice_status
```
draft, sent, paid, overdue, cancelled, partial
```

### order_status
```
draft, confirmed, processing, shipped, delivered, cancelled
```

### account_type
```
asset, liability, equity, revenue, expense
```

### lead_status
```
new, contacted, qualified, proposal, negotiation, won, lost
```

### task_status
```
todo, in_progress, review, done
```

### priority
```
low, medium, high, urgent
```

## Indexes

Key indexes for performance:

- `users.email` (unique)
- `users.company_id`
- `customers.company_id`
- `invoices.company_id`
- `invoices.customer_id`
- `products.company_id`
- `products.sku`

## Migrations

```bash
# Generate migration
npx drizzle-kit generate

# Apply migrations
npx drizzle-kit push

# View schema
npx drizzle-kit studio
```
