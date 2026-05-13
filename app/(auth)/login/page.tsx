import Link from "next/link";

import { AuthForm } from "@/components/forms/auth-form";

export default function LoginPage() {
  return (
    <main className="container flex min-h-screen items-center py-16">
      <div className="grid w-full gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <Link href="/" className="text-sm uppercase tracking-[0.28em] text-muted">
            ← Back to website
          </Link>
          <h2 className="mt-6 font-[family-name:var(--font-display)] text-5xl text-white">
            Calm operations, fewer missed follow-ups.
          </h2>
          <p className="mt-5 max-w-lg text-lg text-slate-300">
            Login to manage customers, schedule reminders, and keep your WhatsApp workflows running on time.
          </p>
        </div>
        <AuthForm mode="login" />
      </div>
    </main>
  );
}
