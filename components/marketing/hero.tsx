import Link from "next/link";
import { ArrowRight, CheckCircle2, PlayCircle } from "lucide-react";

import { Button } from "@/components/ui/button";

const metrics = [
  { label: "Reminders sent", value: "1.2L+" },
  { label: "Avg. save / week", value: "8 hrs" },
  { label: "Delivery retries", value: "99.2%" }
];

export function Hero() {
  return (
    <section className="hero-noise overflow-hidden">
      <div className="container grid gap-16 pb-20 pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:pb-28 lg:pt-24">
        <div className="relative">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/15 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-100">
            <span className="h-2 w-2 rounded-full bg-emerald-300" />
            Built for Indian SMBs already running on WhatsApp
          </div>
          <h1 className="max-w-4xl text-balance font-[family-name:var(--font-display)] text-5xl leading-[0.95] text-white sm:text-6xl lg:text-7xl">
            Automate WhatsApp Reminders for Your Business
          </h1>
          <p className="mt-6 max-w-2xl text-balance font-[family-name:var(--font-display)] text-xl italic text-slate-300 sm:text-2xl">
            Send payment, appointment, renewal, and follow-up reminders automatically on WhatsApp.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/register">
                Start Free Trial
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="#dashboard-preview">
                <PlayCircle className="mr-2 h-4 w-4" />
                Watch Demo
              </Link>
            </Button>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {metrics.map((item) => (
              <div
                key={item.label}
                className="rounded-[24px] border border-white/10 bg-white/[0.03] p-4"
              >
                <p className="text-2xl font-semibold text-white">{item.value}</p>
                <p className="text-sm text-muted">{item.label}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-4 text-sm text-slate-300">
            {["No CRM complexity", "Fast setup", "Recurring reminders"].map(
              (item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                  <span>{item}</span>
                </div>
              )
            )}
          </div>
        </div>
        <div className="relative min-h-[560px]">
          <div className="absolute left-6 top-10 h-72 w-72 rounded-full bg-emerald-400/20 blur-[120px]" />
          <div className="absolute right-0 top-14 w-full max-w-[360px] animate-float rounded-[34px] border border-white/10 bg-[linear-gradient(180deg,rgba(21,31,31,0.96),rgba(11,18,18,0.9))] p-6 shadow-panel">
            <div className="flex items-center justify-between text-sm text-slate-300">
              <span>WhatsApp sequence</span>
              <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-emerald-200">
                Active
              </span>
            </div>
            <div className="mt-6 space-y-3">
              <div className="ml-auto max-w-[86%] rounded-[18px] rounded-br-md bg-emerald-600 px-4 py-3 text-sm text-emerald-50">
                Hi Riya, your yoga package renewal is due tomorrow at 10:00 AM.
              </div>
              <div className="max-w-[82%] rounded-[18px] rounded-bl-md bg-white/[0.06] px-4 py-3 text-sm text-slate-200">
                Thanks. Please send me the payment link.
              </div>
              <div className="ml-auto max-w-[84%] rounded-[18px] rounded-br-md bg-emerald-500/80 px-4 py-3 text-sm text-emerald-50">
                Done. Payment reminder scheduled with retry fallback.
              </div>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-3">
              {[
                ["Today", "128"],
                ["Queued", "34"],
                ["Recovered", "7"]
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="rounded-2xl border border-white/8 bg-white/[0.03] p-3"
                >
                  <p className="text-xs text-muted">{label}</p>
                  <p className="mt-1 text-lg font-semibold text-white">{value}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="absolute bottom-0 left-0 w-full max-w-[390px] rounded-[30px] border border-emerald-400/20 bg-[linear-gradient(180deg,rgba(12,19,20,0.96),rgba(12,19,20,0.82))] p-5 shadow-glow">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-muted">
                  Reminder engine
                </p>
                <h3 className="mt-3 font-[family-name:var(--font-display)] text-3xl text-white">
                  Precision follow-ups
                </h3>
              </div>
              <div className="h-12 w-12 animate-pulse-glow rounded-full bg-emerald-400/20" />
            </div>
            <div className="mt-6 space-y-4">
              {[
                ["Payment reminder", "Every 3rd of month", "Pending"],
                ["Clinic appointment", "Today, 5:30 PM", "Queued"],
                ["Policy renewal", "Retry after 10 min", "Recovered"]
              ].map(([title, subtitle, state]) => (
                <div
                  key={title}
                  className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3"
                >
                  <div>
                    <p className="font-medium text-white">{title}</p>
                    <p className="text-sm text-muted">{subtitle}</p>
                  </div>
                  <span className="rounded-full bg-white/[0.06] px-3 py-1 text-xs text-slate-200">
                    {state}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
