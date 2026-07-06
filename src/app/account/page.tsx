import type { Metadata } from "next";
import Link from "next/link";
import { User, Package, Settings, LogOut, ChevronRight } from "lucide-react";

export const metadata: Metadata = { title: "My Account" };

export default function AccountPage() {
  return (
    <div className="container-page section-spacing">
      <h1 className="font-serif text-display text-sage-900">My Account</h1>
      <div className="mt-10 grid gap-10 lg:grid-cols-[240px_1fr]">
        {/* Sidebar */}
        <aside className="space-y-1">
          {[
            { icon: User, label: "Profile", href: "/account", active: true },
            { icon: Package, label: "Orders", href: "/account/orders" },
            { icon: Settings, label: "Settings", href: "/account" },
          ].map((item) => (
            <Link key={item.label} href={item.href}
              className={`flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                item.active ? "bg-sage-100 text-sage-900" : "text-muted hover:bg-cream-100 hover:text-sage-700"
              }`}>
              <item.icon className="h-4 w-4" />{item.label}
            </Link>
          ))}
          <button className="flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors">
            <LogOut className="h-4 w-4" />Sign Out
          </button>
        </aside>
        {/* Profile content */}
        <div className="rounded-xl border border-cream-200 bg-white p-8 shadow-card">
          <h2 className="font-serif text-heading-sm text-sage-900">Profile</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {[
              { label: "First Name", value: "Mina" },
              { label: "Last Name", value: "Rahmani" },
              { label: "Email", value: "mina@example.com" },
              { label: "Phone", value: "(415) 555-0123" },
            ].map((f) => (
              <div key={f.label}>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">{f.label}</p>
                <p className="mt-1 text-sm font-medium text-sage-900">{f.value}</p>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <h3 className="text-sm font-bold text-sage-800">Addresses</h3>
            <div className="mt-3 rounded-lg border border-cream-200 p-4">
              <p className="text-sm font-medium text-sage-900">Home (Default)</p>
              <p className="text-sm text-muted">24 Market Street, San Francisco, CA 94103</p>
            </div>
          </div>
          <div className="mt-6">
            <Link href="/account/orders" className="inline-flex items-center gap-1 text-sm font-semibold text-sage-600 hover:text-sage-700">
              View Order History <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
