/**
 * NexusERP - Database Seed Script
 * Run with: npx tsx scripts/seed.ts
 */

import { db } from "../src/db";
import { companies, users, customers, vendors, products, categories, chartOfAccounts } from "../src/db/schema";
import bcrypt from "bcryptjs";

async function seed() {
  console.log("🌱 Starting database seed...");

  try {
    // Create demo company
    console.log("Creating demo company...");
    const [company] = await db.insert(companies).values({
      name: "Demo Company Inc.",
      email: "admin@democompany.com",
      phone: "+1 (555) 123-4567",
      address: "123 Business Street",
      city: "New York",
      country: "United States",
      currency: "USD",
      industry: "Technology",
      plan: "professional",
    }).returning();

    // Create admin user
    console.log("Creating admin user...");
    const hashedPassword = await bcrypt.hash("Admin@123", 12);
    await db.insert(users).values({
      companyId: company.id,
      email: "admin@demo.com",
      password: hashedPassword,
      firstName: "Admin",
      lastName: "User",
      role: "company_admin",
      status: "active",
    });

    // Create sample employees
    console.log("Creating sample users...");
    const roles = ["accountant", "sales_manager", "hr_manager", "employee"] as const;
    for (const role of roles) {
      await db.insert(users).values({
        companyId: company.id,
        email: `${role}@demo.com`,
        password: hashedPassword,
        firstName: role.charAt(0).toUpperCase() + role.slice(1).replace("_", " "),
        lastName: "User",
        role: role,
        status: "active",
      });
    }

    // Create sample customers
    console.log("Creating sample customers...");
    const customerData = [
      { name: "Acme Corporation", email: "contact@acme.com", city: "Los Angeles", country: "USA" },
      { name: "TechStart Inc.", email: "hello@techstart.io", city: "San Francisco", country: "USA" },
      { name: "Global Industries", email: "info@globalind.com", city: "Chicago", country: "USA" },
      { name: "Innovation Labs", email: "support@innovlabs.com", city: "Austin", country: "USA" },
      { name: "Digital Solutions", email: "sales@digsol.com", city: "Seattle", country: "USA" },
    ];
    for (const c of customerData) {
      await db.insert(customers).values({ ...c, companyId: company.id, status: "active" });
    }

    // Create sample vendors
    console.log("Creating sample vendors...");
    const vendorData = [
      { name: "Supply Pro", email: "orders@supplypro.com", city: "Dallas", country: "USA" },
      { name: "Tech Parts Ltd", email: "sales@techparts.com", city: "Phoenix", country: "USA" },
      { name: "Office Essentials", email: "contact@officeess.com", city: "Denver", country: "USA" },
    ];
    for (const v of vendorData) {
      await db.insert(vendors).values({ ...v, companyId: company.id, status: "active" });
    }

    // Create product categories
    console.log("Creating product categories...");
    const catData = [
      { name: "Electronics", type: "product" },
      { name: "Software", type: "product" },
      { name: "Services", type: "service" },
      { name: "Office Supplies", type: "product" },
    ];
    const createdCategories: Record<string, string> = {};
    for (const c of catData) {
      const [cat] = await db.insert(categories).values({ ...c, companyId: company.id }).returning();
      createdCategories[c.name] = cat.id;
    }

    // Create sample products
    console.log("Creating sample products...");
    const productData = [
      { name: "Laptop Pro 15", sku: "LP-001", unitPrice: "1299.99", costPrice: "899.00", stockQuantity: 50, categoryId: createdCategories["Electronics"] },
      { name: "Wireless Mouse", sku: "WM-002", unitPrice: "49.99", costPrice: "25.00", stockQuantity: 200, categoryId: createdCategories["Electronics"] },
      { name: "USB-C Hub", sku: "UH-003", unitPrice: "79.99", costPrice: "40.00", stockQuantity: 150, categoryId: createdCategories["Electronics"] },
      { name: "Cloud Storage Plan", sku: "CS-001", unitPrice: "9.99", costPrice: "2.00", stockQuantity: 999, categoryId: createdCategories["Software"] },
      { name: "Consulting Hour", sku: "SV-001", unitPrice: "150.00", costPrice: "0.00", stockQuantity: 999, categoryId: createdCategories["Services"] },
      { name: "Office Chair", sku: "OC-001", unitPrice: "299.99", costPrice: "150.00", stockQuantity: 30, categoryId: createdCategories["Office Supplies"] },
    ];
    for (const p of productData) {
      await db.insert(products).values({ ...p, companyId: company.id, status: "active" });
    }

    // Create chart of accounts
    console.log("Creating chart of accounts...");
    const accounts = [
      { code: "1000", name: "Cash", type: "asset" as const, balance: "50000" },
      { code: "1100", name: "Accounts Receivable", type: "asset" as const, balance: "25000" },
      { code: "1200", name: "Inventory", type: "asset" as const, balance: "75000" },
      { code: "1500", name: "Fixed Assets", type: "asset" as const, balance: "100000" },
      { code: "2000", name: "Accounts Payable", type: "liability" as const, balance: "15000" },
      { code: "2100", name: "Accrued Expenses", type: "liability" as const, balance: "5000" },
      { code: "3000", name: "Owner's Equity", type: "equity" as const, balance: "200000" },
      { code: "3100", name: "Retained Earnings", type: "equity" as const, balance: "30000" },
      { code: "4000", name: "Sales Revenue", type: "revenue" as const, balance: "150000" },
      { code: "4100", name: "Service Revenue", type: "revenue" as const, balance: "50000" },
      { code: "5000", name: "Cost of Goods Sold", type: "expense" as const, balance: "80000" },
      { code: "5100", name: "Salaries Expense", type: "expense" as const, balance: "45000" },
      { code: "5200", name: "Rent Expense", type: "expense" as const, balance: "12000" },
      { code: "5300", name: "Utilities Expense", type: "expense" as const, balance: "3000" },
    ];
    for (const a of accounts) {
      await db.insert(chartOfAccounts).values({ ...a, companyId: company.id, isActive: true });
    }

    console.log("✅ Database seeded successfully!");
    console.log("\n📧 Demo Login Credentials:");
    console.log("   Email: admin@demo.com");
    console.log("   Password: Admin@123");
    console.log("\n   Other users: accountant@demo.com, sales_manager@demo.com, hr_manager@demo.com, employee@demo.com");
    console.log("   (All use the same password: Admin@123)");

  } catch (error) {
    console.error("❌ Seed failed:", error);
    process.exit(1);
  }

  process.exit(0);
}

seed();
