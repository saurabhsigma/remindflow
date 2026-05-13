import Link from "next/link";
import { BellDot, CreditCard, LayoutDashboard, MessageSquareText, Users } from "lucide-react";

import { SignOutButton } from "@/components/dashboard/sign-out-button";

const links = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/customers", label: "Customers", icon: Users },
  { href: "/reminders", label: "Reminders", icon: MessageSquareText },
  { href: "/billing", label: "Billing", icon: CreditCard }
];

export function AppSidebar({ userName }: { userName: string }) {
  return (
    <aside className="glass-card hidden min-h-[calc(100vh-3rem)] w-[270px] rounded-[30px] p-6 lg:block">
      <Link href="/dashboard" className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-400/10">
          <BellDot className="h-6 w-6 text-emerald-300" />
        </div>
        <div>
          <p className="font-[family-name:var(--font-display)] text-2xl italic text-white">
            RemindFlow
          </p>
          <p className="text-xs uppercase tracking-[0.28em] text-muted">
            Control center
          </p>
        </div>
      </Link>

      <div className="mt-10 space-y-2">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="flex items-center gap-3 rounded-2xl px-4 py-3 text-slate-300 transition hover:bg-white/[0.05] hover:text-white"
          >
            <link.icon className="h-4 w-4" />
            <span>{link.label}</span>
          </Link>
        ))}
      </div>

      <div className="mt-auto pt-14">
        <div className="rounded-[24px] border border-white/8 bg-white/[0.03] p-4">
          <p className="text-sm text-white">{userName}</p>
          <p className="text-sm text-muted">Business owner</p>
          <SignOutButton />
        </div>
      </div>
    </aside>
  );
}
