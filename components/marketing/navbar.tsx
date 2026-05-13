import Link from "next/link";

import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[rgba(8,12,14,0.72)] backdrop-blur-xl">
      <div className="container flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald-400/25 bg-emerald-400/10 text-lg font-semibold text-emerald-200">
            R
          </div>
          <div>
            <p className="font-[family-name:var(--font-display)] text-2xl italic">
              RemindFlow
            </p>
            <p className="-mt-1 text-xs uppercase tracking-[0.28em] text-muted">
              WhatsApp automation
            </p>
          </div>
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
          <Link href="#features" className="transition hover:text-white">
            Features
          </Link>
          <Link href="#use-cases" className="transition hover:text-white">
            Use Cases
          </Link>
          <Link href="#pricing" className="transition hover:text-white">
            Pricing
          </Link>
          <Link href="#faq" className="transition hover:text-white">
            FAQ
          </Link>
        </nav>
        <div className="flex items-center gap-3">
          <Button asChild variant="ghost" className="hidden md:inline-flex">
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild>
            <Link href="/register">Start Free Trial</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
