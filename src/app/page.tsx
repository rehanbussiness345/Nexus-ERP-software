"use client";
import { useState } from "react";
import Link from "next/link";

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Modules", href: "#modules" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

const FEATURES = [
  { icon: "📊", title: "Financial Management", desc: "Complete accounting with chart of accounts, journal entries, general ledger, trial balance, and financial statements." },
  { icon: "🛒", title: "Sales & Invoicing", desc: "Manage quotations, sales orders, invoices, credit notes, recurring invoices, and payment collection." },
  { icon: "📦", title: "Inventory Control", desc: "Track products, warehouses, stock transfers, batch tracking, barcode support, and low stock alerts." },
  { icon: "🤝", title: "CRM & Lead Management", desc: "Capture leads, manage contacts, track opportunities, and visualize your sales pipeline." },
  { icon: "👥", title: "HR & Payroll", desc: "Manage employees, attendance, leave, payroll processing, salary slips, and performance reviews." },
  { icon: "📋", title: "Project Management", desc: "Plan projects, assign tasks, track milestones, log time, and generate progress reports." },
  { icon: "🧾", title: "Purchase Management", desc: "Create purchase orders, manage bills, vendor payments, purchase returns, and expense tracking." },
  { icon: "📈", title: "Reports & Analytics", desc: "Generate financial, sales, purchase, inventory, employee, and tax reports with AI-powered insights." },
  { icon: "🤖", title: "AI-Powered Insights", desc: "Smart expense categorization, sales forecasting, cash flow prediction, and automated recommendations." },
  { icon: "🔐", title: "Enterprise Security", desc: "JWT authentication, role-based access, 2FA, audit logs, input validation, and data encryption." },
  { icon: "💳", title: "Payment Integration", desc: "Accept payments via Stripe, PayPal, Razorpay, bank transfers, UPI, and cash." },
  { icon: "📄", title: "Document Management", desc: "Generate PDF invoices, export Excel reports, upload receipts, and manage business documents." },
];

const MODULES = [
  { icon: "🏠", name: "Dashboard", desc: "Real-time business overview with KPIs, charts, and actionable insights" },
  { icon: "📒", name: "Accounting", desc: "Complete double-entry bookkeeping with multi-currency support" },
  { icon: "💰", name: "Sales", desc: "End-to-end sales cycle from quotation to payment collection" },
  { icon: "🛍️", name: "Purchases", desc: "Streamlined procurement with vendor management" },
  { icon: "📦", name: "Inventory", desc: "Multi-warehouse stock management with real-time tracking" },
  { icon: "🎯", name: "CRM", desc: "Customer relationship management with sales pipeline" },
  { icon: "👥", name: "HR & Payroll", desc: "Complete workforce management and payroll processing" },
  { icon: "📋", name: "Projects", desc: "Project planning, task management, and time tracking" },
  { icon: "🧾", name: "Expenses", desc: "Expense claims with approval workflows" },
  { icon: "🏢", name: "Assets", desc: "Fixed asset management with depreciation tracking" },
];

const PRICING = [
  { name: "Starter", price: "$29", period: "/month", features: ["5 Users", "Basic Accounting", "Sales & Invoicing", "Customer Management", "Email Support", "5GB Storage"], highlighted: false },
  { name: "Professional", price: "$79", period: "/month", features: ["25 Users", "Full Accounting Suite", "Sales & Purchases", "Inventory Management", "CRM & Leads", "HR & Payroll", "Project Management", "Priority Support", "50GB Storage", "API Access"], highlighted: true },
  { name: "Enterprise", price: "$199", period: "/month", features: ["Unlimited Users", "All Pro Features", "AI-Powered Insights", "Custom Reports", "Multi-Company", "Dedicated Support", "Unlimited Storage", "Custom Integrations", "SLA Guarantee", "White Labeling"], highlighted: false },
];

const TESTIMONIALS = [
  { name: "Sarah Chen", role: "CEO, TechFlow Inc", quote: "NexusERP transformed our operations. We reduced manual work by 60% and improved financial accuracy significantly.", rating: 5 },
  { name: "James Rodriguez", role: "CFO, GlobalTrade", quote: "The accounting module is incredibly powerful. Bank reconciliation and multi-currency support saved us countless hours.", rating: 5 },
  { name: "Emily Watson", role: "Operations Manager, RetailPro", quote: "Inventory management with real-time tracking and low stock alerts has been a game-changer for our retail chain.", rating: 5 },
  { name: "Michael Park", role: "HR Director, InnovateCo", quote: "The HR module streamlined our entire workforce management from attendance to payroll. Our team loves it.", rating: 5 },
];

const FAQS = [
  { q: "What is NexusERP?", a: "NexusERP is a comprehensive enterprise resource planning platform that manages all your business operations including accounting, sales, inventory, CRM, HR, and project management from a single dashboard." },
  { q: "How long does setup take?", a: "You can get started in minutes. Simply create an account, set up your company, and start using the modules you need. Full setup typically takes 1-2 hours." },
  { q: "Can I try before I buy?", a: "Yes! We offer a 14-day free trial with access to all features. No credit card required." },
  { q: "Is my data secure?", a: "Absolutely. We use enterprise-grade security including JWT authentication, role-based access control, data encryption, and regular backups." },
  { q: "Can I integrate with other tools?", a: "Yes, NexusERP provides RESTful APIs and supports integration with popular tools like Stripe, PayPal, and more." },
  { q: "Do you offer customer support?", a: "We provide email support for all plans, priority support for Professional, and dedicated support with SLA for Enterprise customers." },
];

const STATS = [
  { value: "10,000+", label: "Businesses" },
  { value: "50M+", label: "Transactions" },
  { value: "99.9%", label: "Uptime" },
  { value: "150+", label: "Countries" },
];

export default function LandingPage() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 lg:px-20">
          <div className="flex items-center justify-between h-16 md:h-20">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center text-white font-bold text-lg">N</div>
              <span className="text-xl font-bold text-gray-900">Nexus<span className="text-primary-600">ERP</span></span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              {NAV_LINKS.map((l) => (
                <a key={l.href} href={l.href} className="text-sm font-medium text-gray-600 hover:text-primary-600 transition-colors">{l.label}</a>
              ))}
            </div>
            <div className="hidden md:flex items-center gap-3">
              <Link href="/login" className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-primary-600 transition-colors">Log In</Link>
              <Link href="/register" className="px-5 py-2.5 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-colors shadow-sm">Start Free Trial</Link>
            </div>
            <button onClick={() => setMobileMenu(!mobileMenu)} className="md:hidden p-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileMenu ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} /></svg>
            </button>
          </div>
          {mobileMenu && (
            <div className="md:hidden pb-4 border-t border-gray-100 pt-4">
              {NAV_LINKS.map((l) => (
                <a key={l.href} href={l.href} onClick={() => setMobileMenu(false)} className="block py-2 text-sm font-medium text-gray-600 hover:text-primary-600">{l.label}</a>
              ))}
              <div className="flex gap-3 mt-4">
                <Link href="/login" className="px-4 py-2 text-sm font-medium text-gray-700 border border-gray-200 rounded-lg">Log In</Link>
                <Link href="/register" className="px-5 py-2.5 text-sm font-medium text-white bg-primary-600 rounded-lg">Start Free Trial</Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 md:pt-40 pb-20 md:pb-32 bg-gradient-to-b from-primary-50/50 via-white to-white">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 lg:px-20">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-50 border border-primary-200 rounded-full text-sm font-medium text-primary-700 mb-6">
              <span className="w-2 h-2 bg-primary-500 rounded-full animate-pulse" />
              Trusted by 10,000+ businesses worldwide
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight tracking-tight">
              Run Your Entire Business<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-purple-600">From One Platform</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              NexusERP unifies accounting, sales, inventory, CRM, HR, and project management into a single, powerful platform. Automate workflows, gain AI-powered insights, and scale your business effortlessly.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/register" className="w-full sm:w-auto px-8 py-3.5 text-base font-semibold text-white bg-primary-600 rounded-xl hover:bg-primary-700 transition-all shadow-lg shadow-primary-200 hover:shadow-xl hover:shadow-primary-300 pulse-glow">
                Start Free 14-Day Trial
              </Link>
              <a href="#features" className="w-full sm:w-auto px-8 py-3.5 text-base font-semibold text-gray-700 bg-white border border-gray-200 rounded-xl hover:border-primary-300 hover:text-primary-600 transition-all">
                Explore Features →
              </a>
            </div>
            <p className="mt-4 text-sm text-gray-500">No credit card required · Free forever plan available</p>
          </div>

          {/* Dashboard Preview */}
          <div className="mt-16 md:mt-20 relative">
            <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-10 pointer-events-none" />
            <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
              <div className="bg-gray-800 p-3 flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="flex-1 bg-gray-700 rounded-md py-1 px-3 text-xs text-gray-400 text-center">app.nexuserp.com/dashboard</div>
              </div>
              <div className="p-6 md:p-8 bg-gradient-to-br from-gray-50 to-white">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-6">
                  {[
                    { label: "Revenue", value: "$284,500", change: "+12.5%", color: "text-emerald-600" },
                    { label: "Expenses", value: "$142,300", change: "-3.2%", color: "text-emerald-600" },
                    { label: "Outstanding", value: "$45,200", change: "+8.1%", color: "text-amber-600" },
                    { label: "Net Profit", value: "$142,200", change: "+15.3%", color: "text-emerald-600" },
                  ].map((s) => (
                    <div key={s.label} className="bg-white rounded-xl border border-gray-100 p-4 md:p-5">
                      <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">{s.label}</p>
                      <p className="text-xl md:text-2xl font-bold text-gray-900 mt-1">{s.value}</p>
                      <p className={`text-xs font-medium ${s.color} mt-1`}>{s.change} vs last month</p>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="md:col-span-2 bg-white rounded-xl border border-gray-100 p-5">
                    <h3 className="text-sm font-semibold text-gray-800 mb-4">Revenue & Expenses</h3>
                    <div className="flex items-end gap-2 h-32">
                      {[65, 45, 75, 55, 80, 60, 90, 70, 85, 95, 75, 100].map((h, i) => (
                        <div key={i} className="flex-1 flex flex-col gap-1">
                          <div className="bg-primary-500 rounded-t-sm" style={{ height: `${h}%` }} />
                          <div className="bg-primary-200 rounded-t-sm" style={{ height: `${h * 0.6}%` }} />
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="bg-white rounded-xl border border-gray-100 p-5">
                    <h3 className="text-sm font-semibold text-gray-800 mb-4">Sales Pipeline</h3>
                    <div className="space-y-3">
                      {[
                        { stage: "New Leads", value: 24, pct: 100 },
                        { stage: "Qualified", value: 18, pct: 75 },
                        { stage: "Proposal", value: 12, pct: 50 },
                        { stage: "Negotiation", value: 8, pct: 33 },
                        { stage: "Won", value: 5, pct: 21 },
                      ].map((s) => (
                        <div key={s.stage}>
                          <div className="flex justify-between text-xs mb-1">
                            <span className="text-gray-600">{s.stage}</span>
                            <span className="font-medium text-gray-800">{s.value}</span>
                          </div>
                          <div className="h-2 bg-gray-100 rounded-full">
                            <div className="h-full bg-primary-500 rounded-full" style={{ width: `${s.pct}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-primary-600">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 lg:px-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-3xl md:text-4xl font-extrabold text-white">{s.value}</div>
                <div className="text-sm text-primary-200 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 lg:px-20">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-sm font-semibold text-primary-600 uppercase tracking-wide mb-3">Comprehensive Features</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Everything You Need to Run Your Business</h2>
            <p className="mt-4 text-lg text-gray-600">From finance to HR, sales to inventory — NexusERP provides all the tools you need in one integrated platform.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {FEATURES.map((f) => (
              <div key={f.title} className="group bg-white rounded-xl border border-gray-100 p-6 hover:shadow-lg hover:border-primary-200 transition-all duration-300">
                <div className="text-3xl mb-4">{f.icon}</div>
                <h3 className="text-base font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">{f.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modules */}
      <section id="modules" className="py-20 md:py-28 bg-gray-50">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 lg:px-20">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-sm font-semibold text-primary-600 uppercase tracking-wide mb-3">ERP Modules</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Modular Architecture for Every Department</h2>
            <p className="mt-4 text-lg text-gray-600">Choose the modules that fit your business. Scale as you grow.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {MODULES.map((m) => (
              <div key={m.name} className="bg-white rounded-xl border border-gray-100 p-6 text-center hover:shadow-lg hover:border-primary-200 transition-all duration-300">
                <div className="text-4xl mb-3">{m.icon}</div>
                <h3 className="text-sm font-bold text-gray-900 mb-1">{m.name}</h3>
                <p className="text-xs text-gray-500">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 lg:px-20">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-sm font-semibold text-primary-600 uppercase tracking-wide mb-3">Pricing Plans</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Simple, Transparent Pricing</h2>
            <p className="mt-4 text-lg text-gray-600">Start free, upgrade when you need more power.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {PRICING.map((p) => (
              <div key={p.name} className={`rounded-2xl border-2 p-8 ${p.highlighted ? "border-primary-500 bg-primary-50/50 shadow-xl shadow-primary-100 relative" : "border-gray-100 bg-white"}`}>
                {p.highlighted && <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary-600 text-white text-xs font-bold rounded-full">Most Popular</div>}
                <h3 className="text-lg font-bold text-gray-900">{p.name}</h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-gray-900">{p.price}</span>
                  <span className="text-gray-500 text-sm">{p.period}</span>
                </div>
                <ul className="mt-6 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                      <svg className="w-4 h-4 text-primary-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/register" className={`mt-8 block w-full text-center py-3 rounded-xl font-semibold text-sm transition-all ${p.highlighted ? "bg-primary-600 text-white hover:bg-primary-700 shadow-sm" : "bg-gray-100 text-gray-800 hover:bg-gray-200"}`}>
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 md:py-28 bg-gray-50">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 lg:px-20">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-sm font-semibold text-primary-600 uppercase tracking-wide mb-3">Testimonials</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Loved by Businesses Worldwide</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="bg-white rounded-xl border border-gray-100 p-6 hover:shadow-md transition-shadow">
                <div className="flex gap-1 mb-4">
                  {Array(t.rating).fill(0).map((_, i) => (
                    <span key={i} className="text-amber-400">★</span>
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed italic mb-4">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-sm font-bold text-primary-600">{t.name.split(" ").map(n => n[0]).join("")}</div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                    <p className="text-xs text-gray-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 lg:px-20">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-sm font-semibold text-primary-600 uppercase tracking-wide mb-3">FAQ</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Frequently Asked Questions</h2>
          </div>
          <div className="max-w-3xl mx-auto space-y-3">
            {FAQS.map((f, i) => (
              <div key={i} className="border border-gray-100 rounded-xl overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors">
                  <span className="text-sm font-semibold text-gray-900">{f.q}</span>
                  <svg className={`w-5 h-5 text-gray-400 transition-transform ${openFaq === i ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5 text-sm text-gray-600 leading-relaxed animate-fade-in">{f.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-gradient-to-br from-primary-600 via-primary-700 to-indigo-800">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 lg:px-20 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">Ready to Transform Your Business?</h2>
          <p className="text-lg text-primary-200 mb-8 max-w-2xl mx-auto">Join 10,000+ businesses already using NexusERP to streamline their operations.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/register" className="px-8 py-3.5 bg-white text-primary-700 font-semibold rounded-xl hover:bg-gray-100 transition-all shadow-lg">Start Free Trial</Link>
            <a href="#features" className="px-8 py-3.5 border-2 border-primary-400 text-white font-semibold rounded-xl hover:bg-primary-500 transition-all">Learn More</a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-16">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 lg:px-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center text-white font-bold">N</div>
                <span className="text-lg font-bold text-white">NexusERP</span>
              </div>
              <p className="text-sm leading-relaxed">Complete ERP solution for modern businesses. Manage everything from a single platform.</p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#modules" className="hover:text-white transition-colors">Modules</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Integrations</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white mb-4">Solutions</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Accounting</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Inventory</a></li>
                <li><a href="#" className="hover:text-white transition-colors">CRM</a></li>
                <li><a href="#" className="hover:text-white transition-colors">HR & Payroll</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm">© 2024 NexusERP. All rights reserved.</p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
