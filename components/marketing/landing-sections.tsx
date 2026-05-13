import Link from "next/link";
import {
  ArrowUpRight,
  CalendarClock,
  CreditCard,
  LayoutDashboard,
  MessageCircleMore,
  RefreshCcw,
  ShieldCheck,
  Sparkles,
  Users
} from "lucide-react";

import { SectionHeading } from "@/components/marketing/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";

const features = [
  {
    icon: MessageCircleMore,
    title: "Automated WhatsApp delivery",
    copy: "Use Meta Cloud API to send reminders without manual follow-ups."
  },
  {
    icon: RefreshCcw,
    title: "Recurring reminder engine",
    copy: "Schedule daily, weekly, monthly, or custom follow-up cycles in minutes."
  },
  {
    icon: LayoutDashboard,
    title: "Clear operational dashboard",
    copy: "Track total customers, reminders sent, pending queues, and failures instantly."
  },
  {
    icon: Users,
    title: "Simple customer management",
    copy: "Add, edit, and group customers without dragging in CRM complexity."
  },
  {
    icon: CreditCard,
    title: "Subscription billing",
    copy: "Manage plan upgrades with Razorpay subscriptions built for India-first pricing."
  },
  {
    icon: ShieldCheck,
    title: "Protected and reliable",
    copy: "Secure auth, guarded routes, retries for failures, and traceable reminder history."
  }
];

const useCases = [
  "Gyms sending EMI and membership renewal reminders",
  "Salons confirming bookings and collecting no-show deposits",
  "Coaching classes nudging parents about fees and class timings",
  "Clinics reducing missed appointments with automated reminders",
  "Freelancers following up on retainers and proposal renewals",
  "Consultants handling recurring check-ins without chasing manually"
];

const steps = [
  "Import or add customers with phone numbers, categories, and notes.",
  "Create one-time or recurring WhatsApp reminders with a clear schedule.",
  "RemindFlow delivers, retries failures, and updates status automatically."
];

const testimonials = [
  {
    quote:
      "We stopped manually messaging 200+ members every month. RemindFlow now handles renewals end to end.",
    author: "Aman Verma",
    role: "Owner, FlexForge Gym"
  },
  {
    quote:
      "The setup was easy, and our appointment no-shows dropped within the first week.",
    author: "Dr. Neha Kapoor",
    role: "Founder, Careleaf Clinic"
  },
  {
    quote:
      "It feels like a premium SaaS product, but it solves exactly one problem really well.",
    author: "Ritika Jain",
    role: "Operations Lead, Bloom Salon"
  }
];

const plans = [
  {
    name: "Starter",
    price: 199,
    blurb: "For solo operators and small teams starting automation.",
    features: [
      "Up to 500 reminders / month",
      "Customer and reminder management",
      "Recurring schedules",
      "Basic analytics"
    ]
  },
  {
    name: "Pro",
    price: 499,
    blurb: "For growing businesses with higher reminder volume.",
    featured: true,
    features: [
      "Up to 2,500 reminders / month",
      "Retry handling and priority processing",
      "Reminder history",
      "Advanced dashboard insights",
      "Priority support"
    ]
  }
];

const faq = [
  {
    q: "Is this a CRM?",
    a: "No. RemindFlow focuses only on automated WhatsApp reminders and follow-ups."
  },
  {
    q: "Can I schedule recurring reminders?",
    a: "Yes. You can set daily, weekly, monthly, or custom reminder cadences."
  },
  {
    q: "Does it work for Indian businesses?",
    a: "Yes. The pricing, onboarding, and workflows are tailored for Indian SMBs."
  },
  {
    q: "What happens if a WhatsApp message fails?",
    a: "Failed messages are marked, logged, and retried automatically by the messaging service."
  }
];

export function LandingSections() {
  return (
    <>
      <section className="border-y border-white/8 py-5">
        <div className="container grid gap-6 text-center text-xs uppercase tracking-[0.38em] text-slate-500 md:grid-cols-5 md:text-left">
          {["Meta Cloud API", "Node Cron", "NextAuth", "MongoDB Atlas", "Razorpay"].map(
            (item) => (
              <span key={item}>{item}</span>
            )
          )}
        </div>
      </section>

      <section id="features" className="py-24 sm:py-28">
        <div className="container">
          <SectionHeading
            badge="Features"
            title="Built to remove the daily follow-up burden"
            description="Everything in RemindFlow is designed to help operators automate reminders quickly, with less setup and less noise."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {features.map((feature) => (
              <Card key={feature.title} className="p-7 transition hover:-translate-y-1">
                <feature.icon className="h-10 w-10 text-emerald-300" />
                <h3 className="mt-6 text-2xl font-semibold text-white">
                  {feature.title}
                </h3>
                <p className="mt-3 text-slate-300">{feature.copy}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="use-cases" className="py-24 sm:py-28">
        <div className="container grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            badge="Use Cases"
            title="Fits how local service businesses already work"
            description="From salons to consultants, businesses that already run on WhatsApp can automate reminders without changing their whole process."
          />
          <div className="grid gap-4">
            {useCases.map((item, index) => (
              <div
                key={item}
                className="glass-card rounded-[26px] p-6 [animation-delay:120ms] animate-grid-rise"
                style={{ animationDelay: `${index * 90}ms` }}
              >
                <div className="flex items-start justify-between gap-4">
                  <p className="max-w-xl text-lg text-white">{item}</p>
                  <ArrowUpRight className="mt-1 h-5 w-5 text-emerald-300" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-28">
        <div className="container">
          <SectionHeading
            badge="How It Works"
            title="Three steps from manual chasing to calm automation"
            description="RemindFlow stays intentionally focused, so onboarding is fast and the learning curve stays low."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {steps.map((step, index) => (
              <Card key={step} className="p-8">
                <Badge className="bg-white/[0.05] text-slate-100">0{index + 1}</Badge>
                <p className="mt-6 text-xl text-white">{step}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="dashboard-preview" className="py-24 sm:py-28">
        <div className="container">
          <SectionHeading
            badge="Dashboard Preview"
            title="A fast operational cockpit for reminders"
            description="Your team sees what is due, what was sent, and what needs attention without clicking through clutter."
          />
          <Card className="mt-12 overflow-hidden p-0">
            <div className="border-b border-white/8 px-6 py-4">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-400/80" />
                <span className="h-3 w-3 rounded-full bg-amber-300/80" />
                <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
              </div>
            </div>
            <div className="grid gap-6 p-6 lg:grid-cols-[220px_1fr]">
              <div className="rounded-[26px] border border-white/8 bg-black/15 p-5">
                <p className="text-sm uppercase tracking-[0.25em] text-muted">
                  Workspace
                </p>
                <div className="mt-6 space-y-3">
                  {["Overview", "Customers", "Reminders", "History", "Billing"].map(
                    (item, index) => (
                      <div
                        key={item}
                        className={`rounded-2xl px-4 py-3 text-sm ${
                          index === 0
                            ? "bg-emerald-400/10 text-emerald-100"
                            : "text-slate-300"
                        }`}
                      >
                        {item}
                      </div>
                    )
                  )}
                </div>
              </div>
              <div className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                  {[
                    ["Customers", "1,284"],
                    ["Scheduled", "312"],
                    ["Sent today", "128"],
                    ["Failed", "09"]
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="rounded-[24px] border border-white/8 bg-white/[0.03] p-5"
                    >
                      <p className="text-sm text-muted">{label}</p>
                      <p className="mt-2 text-3xl font-semibold text-white">
                        {value}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
                  <div className="rounded-[24px] border border-white/8 bg-white/[0.03] p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-lg text-white">Reminder throughput</p>
                        <p className="text-sm text-muted">
                          Hourly queue visibility with spikes and recovery.
                        </p>
                      </div>
                      <Sparkles className="h-5 w-5 text-emerald-300" />
                    </div>
                    <div className="mt-6 flex h-40 items-end gap-3">
                      {[32, 56, 40, 82, 74, 102, 88, 110].map((bar) => (
                        <div
                          key={bar}
                          className="flex-1 rounded-t-[18px] bg-gradient-to-t from-emerald-600/40 to-emerald-300"
                          style={{ height: `${bar}px` }}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="rounded-[24px] border border-white/8 bg-white/[0.03] p-5">
                    <p className="text-lg text-white">Live queue</p>
                    <div className="mt-5 space-y-3">
                      {[
                        ["Salon package renewal", "Queued"],
                        ["Clinic follow-up", "Sent"],
                        ["Coaching fee reminder", "Retrying"]
                      ].map(([label, state]) => (
                        <div
                          key={label}
                          className="flex items-center justify-between rounded-2xl bg-black/20 px-4 py-3"
                        >
                          <span className="text-sm text-slate-200">{label}</span>
                          <span className="rounded-full bg-white/[0.06] px-3 py-1 text-xs text-slate-300">
                            {state}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <section className="py-24 sm:py-28">
        <div className="container">
          <SectionHeading
            badge="Testimonials"
            title="Trusted by teams that hate manual reminders"
            description="We kept the product narrow on purpose so it can feel simpler, faster, and more dependable in daily use."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {testimonials.map((item) => (
              <Card key={item.author} className="p-7">
                <p className="text-lg leading-8 text-white">“{item.quote}”</p>
                <div className="mt-8">
                  <p className="font-semibold text-white">{item.author}</p>
                  <p className="text-sm text-muted">{item.role}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="py-24 sm:py-28">
        <div className="container">
          <SectionHeading
            badge="Pricing"
            title="Simple plans that stay aligned with reminder volume"
            description="Choose the plan that matches your current business size, then upgrade when your reminder workflows grow."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {plans.map((plan) => (
              <Card
                key={plan.name}
                className={`p-8 ${plan.featured ? "border-emerald-400/30 shadow-glow" : ""}`}
              >
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <h3 className="text-3xl font-semibold text-white">{plan.name}</h3>
                    <p className="mt-3 text-slate-300">{plan.blurb}</p>
                  </div>
                  {plan.featured ? <Badge>Popular</Badge> : null}
                </div>
                <div className="mt-8">
                  <span className="text-5xl font-semibold text-white">
                    {formatCurrency(plan.price)}
                  </span>
                  <span className="ml-2 text-slate-400">/ month</span>
                </div>
                <div className="mt-8 space-y-4">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-3 text-slate-200">
                      <div className="h-2 w-2 rounded-full bg-emerald-300" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
                <Button asChild className="mt-10 w-full">
                  <Link href="/register">Choose {plan.name}</Link>
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="py-24 sm:py-28">
        <div className="container grid gap-6 lg:grid-cols-2">
          <SectionHeading
            badge="FAQ"
            title="Questions teams usually ask before switching"
            description="The product is intentionally focused, so the answers stay pretty direct too."
          />
          <div className="space-y-4">
            {faq.map((item) => (
              <Card key={item.q} className="p-6">
                <p className="text-lg font-semibold text-white">{item.q}</p>
                <p className="mt-3 text-slate-300">{item.a}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24 sm:pb-28">
        <div className="container">
          <Card className="overflow-hidden p-10 sm:p-12">
            <div className="relative overflow-hidden rounded-[30px] border border-emerald-400/15 bg-[radial-gradient(circle_at_top,rgba(52,211,153,0.18),transparent_35%),linear-gradient(180deg,rgba(17,26,27,0.96),rgba(10,16,16,0.92))] p-8 sm:p-12">
              <Badge>Final CTA</Badge>
              <h2 className="mt-5 max-w-3xl font-[family-name:var(--font-display)] text-4xl text-white sm:text-5xl">
                Stop chasing reminders manually and let WhatsApp do the work.
              </h2>
              <p className="mt-4 max-w-2xl text-lg text-slate-300">
                Launch a cleaner follow-up system for payments, appointments,
                renewals, and recurring customer touchpoints.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Button asChild size="lg">
                  <Link href="/register">Start Free Trial</Link>
                </Button>
                <Button asChild variant="secondary" size="lg">
                  <Link href="/login">View Dashboard Demo</Link>
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </>
  );
}
