import { BillingCard } from "@/components/dashboard/billing-card";
import { DashboardHeader } from "@/components/dashboard/header";
import { Card } from "@/components/ui/card";
import { connectToDatabase } from "@/lib/db";
import { Subscription } from "@/lib/models/subscription";
import { requireUser } from "@/lib/current-user";
import { formatDateTime } from "@/lib/utils";

export default async function BillingPage() {
  const user = await requireUser();
  await connectToDatabase();

  const subscription = await Subscription.findOne({ userId: user.id }).lean();

  return (
    <div className="space-y-8">
      <DashboardHeader
        title="Billing"
        description="Manage your plan, upgrade when reminder volume grows, and keep renewal status visible."
      />
      <BillingCard activePlan={subscription?.plan} />
      <Card className="p-6">
        <h2 className="text-xl font-semibold text-white">Current subscription</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <Info label="Status" value={subscription?.status ?? "Inactive"} />
          <Info label="Plan" value={subscription?.plan ?? "Starter"} />
          <Info
            label="Current period end"
            value={
              subscription?.currentPeriodEnd
                ? formatDateTime(subscription.currentPeriodEnd)
                : "Not started"
            }
          />
        </div>
      </Card>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[22px] border border-white/8 bg-white/[0.03] p-4">
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-2 text-lg text-white">{value}</p>
    </div>
  );
}
