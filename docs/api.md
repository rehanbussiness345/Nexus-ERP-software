# NexusERP API Documentation

## Base URL

```
Production: https://api.nexuserp.com/api
Development: http://localhost:3000/api
```

## Authentication

All API requests (except auth endpoints) require authentication via JWT token.

### Headers

```
Authorization: Bearer <token>
Content-Type: application/json
```

---

## Endpoints

### Authentication

#### Register

```http
POST /api/auth/register
```

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "SecurePassword123",
  "companyName": "Acme Inc."
}
```

**Response (201):**
```json
{
  "user": {
    "id": "uuid",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "role": "company_admin",
    "companyId": "uuid"
  },
  "token": "jwt-token"
}
```

#### Login

```http
POST /api/auth/login
```

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "SecurePassword123"
}
```

**Response (200):**
```json
{
  "user": {
    "id": "uuid",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "role": "company_admin"
  },
  "token": "jwt-token"
}
```

#### Get Current User

```http
GET /api/auth/me
```

**Response (200):**
```json
{
  "user": {
    "id": "uuid",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "role": "company_admin",
    "companyId": "uuid"
  },
  "company": {
    "id": "uuid",
    "name": "Acme Inc.",
    "currency": "USD"
  }
}
```

#### Logout

```http
POST /api/auth/logout
```

**Response (200):**
```json
{
  "success": true
}
```

---

### Dashboard

#### Get Dashboard Data

```http
GET /api/dashboard
```

**Response (200):**
```json
{
  "overview": {
    "revenue": 284500,
    "expenses": 142300,
    "profit": 142200,
    "outstanding": 45200,
    "cashFlow": 142200,
    "invoiceCount": 156,
    "paymentCount": 89,
    "totalPayments": 239300
  },
  "counts": {
    "customers": 45,
    "vendors": 23,
    "products": 156,
    "employees": 32,
    "salesOrders": 89,
    "purchaseOrders": 45,
    "leads": 67,
    "projects": 12
  },
  "recentInvoices": [...],
  "monthlyData": [...]
}
```

---

### Customers

#### List Customers

```http
GET /api/customers
```

**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| page | integer | Page number (default: 1) |
| limit | integer | Items per page (default: 20) |
| search | string | Search by name or email |
| status | string | Filter by status |

**Response (200):**
```json
[
  {
    "id": "uuid",
    "name": "Customer Name",
    "email": "customer@example.com",
    "phone": "+1234567890",
    "city": "New York",
    "country": "USA",
    "status": "active",
    "createdAt": "2024-01-15T10:30:00Z"
  }
]
```

#### Create Customer

```http
POST /api/customers
```

**Request Body:**
```json
{
  "name": "New Customer",
  "email": "new@customer.com",
  "phone": "+1234567890",
  "address": "123 Main St",
  "city": "New York",
  "country": "USA",
  "taxId": "XX-XXXXXXX",
  "creditLimit": 10000,
  "notes": "Important customer"
}
```

**Response (201):**
```json
{
  "id": "uuid",
  "name": "New Customer",
  "email": "new@customer.com",
  ...
}
```

---

### Vendors

#### List Vendors

```http
GET /api/vendors
```

#### Create Vendor

```http
POST /api/vendors
```

**Request Body:**
```json
{
  "name": "Vendor Name",
  "email": "vendor@example.com",
  "phone": "+1234567890",
  "address": "456 Business Ave",
  "city": "Los Angeles",
  "country": "USA",
  "paymentTerms": "Net 30"
}
```

---

### Products

#### List Products

```http
GET /api/products
```

#### Create Product

```http
POST /api/products
```

**Request Body:**
```json
{
  "name": "Product Name",
  "sku": "SKU-001",
  "barcode": "1234567890",
  "description": "Product description",
  "unitPrice": 99.99,
  "costPrice": 50.00,
  "taxRate": 10,
  "unit": "pcs",
  "stockQuantity": 100,
  "reorderLevel": 10
}
```

---

### Invoices

#### List Invoices

```http
GET /api/invoices
```

#### Create Invoice

```http
POST /api/invoices
```

**Request Body:**
```json
{
  "customerId": "uuid",
  "issueDate": "2024-01-15",
  "dueDate": "2024-02-14",
  "subtotal": 1000,
  "taxAmount": 100,
  "discount": 50,
  "notes": "Thank you for your business"
}
```

---

### Sales Orders

#### List Sales Orders

```http
GET /api/sales-orders
```

#### Create Sales Order

```http
POST /api/sales-orders
```

---

### Purchase Orders

#### List Purchase Orders

```http
GET /api/purchase-orders
```

#### Create Purchase Order

```http
POST /api/purchase-orders
```

---

### Leads (CRM)

#### List Leads

```http
GET /api/leads
```

#### Create Lead

```http
POST /api/leads
```

**Request Body:**
```json
{
  "name": "Lead Name",
  "email": "lead@example.com",
  "phone": "+1234567890",
  "company": "Lead Company",
  "source": "website",
  "value": 50000,
  "status": "new",
  "notes": "Hot lead from website"
}
```

---

### Projects

#### List Projects

```http
GET /api/projects
```

#### Create Project

```http
POST /api/projects
```

**Request Body:**
```json
{
  "name": "Project Name",
  "description": "Project description",
  "startDate": "2024-01-15",
  "endDate": "2024-06-30",
  "budget": 100000,
  "status": "active"
}
```

---

### Employees

#### List Employees

```http
GET /api/employees
```

#### Create Employee

```http
POST /api/employees
```

---

### Expenses

#### List Expenses

```http
GET /api/expenses
```

#### Create Expense

```http
POST /api/expenses
```

**Request Body:**
```json
{
  "description": "Office Supplies",
  "amount": 150.00,
  "expenseDate": "2024-01-15",
  "categoryId": "uuid",
  "notes": "Monthly supplies"
}
```

---

### Accounting

#### List Accounts

```http
GET /api/accounting
```

#### Create Account

```http
POST /api/accounting
```

**Request Body:**
```json
{
  "code": "1000",
  "name": "Cash",
  "type": "asset",
  "description": "Cash on hand"
}
```

---

## Error Responses

### Validation Error (400)

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Validation failed",
    "details": [
      { "field": "email", "message": "Invalid email format" }
    ]
  }
}
```

### Unauthorized (401)

```json
{
  "success": false,
  "error": {
    "code": "AUTHENTICATION_REQUIRED",
    "message": "Authentication required"
  }
}
```

### Forbidden (403)

```json
{
  "success": false,
  "error": {
    "code": "PERMISSION_DENIED",
    "message": "Permission denied"
  }
}
```

### Not Found (404)

```json
{
  "success": false,
  "error": {
    "code": "RESOURCE_NOT_FOUND",
    "message": "Resource not found"
  }
}
```

### Rate Limited (429)

```json
{
  "success": false,
  "error": {
    "code": "RATE_LIMIT_EXCEEDED",
    "message": "Rate limit exceeded"
  }
}
```

### Server Error (500)

```json
{
  "success": false,
  "error": {
    "code": "INTERNAL_ERROR",
    "message": "Internal server error"
  }
}
```

---

## Rate Limiting

- Default: 100 requests per minute per IP
- Auth endpoints: 10 requests per minute per IP
- Headers returned:
  - `X-RateLimit-Remaining`: Remaining requests
  - `X-RateLimit-Reset`: Reset timestamp

---

## Pagination

All list endpoints support pagination:

```
?page=1&limit=20
```

Response includes meta:
```json
{
  "data": [...],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "totalPages": 5
  }
}
```
