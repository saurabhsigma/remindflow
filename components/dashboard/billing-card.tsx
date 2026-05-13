"use client";

import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";

const plans = [
  { key: "starter", name: "Starter", price: 199, description: "Great for solo operators." },
  { key: "pro", name: "Pro", price: 499, description: "Best for growing teams." }
];

export function BillingCard({ activePlan }: { activePlan?: string }) {
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);

  async function subscribe(plan: string) {
    setLoadingPlan(plan);

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error);
      }

      toast.success(
        `Razorpay subscription created. Wire this response into Checkout on the client using subscription ID ${data.subscriptionId}.`
      );
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Checkout failed.");
    } finally {
      setLoadingPlan(null);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {plans.map((plan) => (
        <Card key={plan.key} className="p-7">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-2xl font-semibold text-white">{plan.name}</p>
              <p className="mt-2 text-slate-300">{plan.description}</p>
            </div>
            {activePlan === plan.key ? (
              <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs text-emerald-200">
                Active
              </span>
            ) : null}
          </div>
          <p className="mt-8 text-4xl font-semibold text-white">
            {formatCurrency(plan.price)}
            <span className="ml-2 text-base text-muted">/ month</span>
          </p>
          <Button
            className="mt-8 w-full"
            disabled={loadingPlan === plan.key}
            onClick={() => subscribe(plan.key)}
          >
            {loadingPlan === plan.key ? "Creating..." : `Choose ${plan.name}`}
          </Button>
        </Card>
      ))}
    </div>
  );
}
