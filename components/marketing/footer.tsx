import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/8 py-8">
      <div className="container flex flex-col gap-4 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
        <p>© 2026 RemindFlow. Automated WhatsApp reminders for Indian businesses.</p>
        <div className="flex flex-wrap gap-5">
          <Link href="#features">Features</Link>
          <Link href="#pricing">Pricing</Link>
          <Link href="/login">Login</Link>
          <Link href="/register">Start Free Trial</Link>
        </div>
      </div>
    </footer>
  );
}
