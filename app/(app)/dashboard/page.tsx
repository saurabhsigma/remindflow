import { DashboardHeader } from "@/components/dashboard/header";
import { StatCard } from "@/components/dashboard/stat-card";
import { Card } from "@/components/ui/card";
import { connectToDatabase } from "@/lib/db";
import { Customer } from "@/lib/models/customer";
import { Reminder } from "@/lib/models/reminder";
import { requireUser } from "@/lib/current-user";
import { formatDateTime } from "@/lib/utils";

export default async function DashboardPage() {
  const user = await requireUser();
  await connectToDatabase();

  const [totalCustomers, totalReminders, reminders, sentToday, pendingCount, failedCount] =
    await Promise.all([
      Customer.countDocuments({ userId: user.id }),
      Reminder.countDocuments({ userId: user.id }),
      Reminder.find({ userId: user.id }).sort({ scheduledFor: 1 }).limit(6).populate("customerId"),
      Reminder.countDocuments({
        userId: user.id,
        lastSentAt: {
          $gte: new Date(new Date().setHours(0, 0, 0, 0))
        }
      }),
      Reminder.countDocuments({ userId: user.id, status: "pending" }),
      Reminder.countDocuments({ userId: user.id, status: "failed" })
    ]);

  return (
    <div>
      <DashboardHeader
        title="Dashboard overview"
        description="Monitor customers, upcoming reminders, delivery flow, and failed sends from one clean workspace."
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <StatCard label="Total customers" value={totalCustomers} helper="Tracked contacts" />
        <StatCard label="Reminders scheduled" value={totalReminders} helper="Active workflows" />
        <StatCard label="Sent today" value={sentToday} helper="Delivered this day" />
        <StatCard label="Pending reminders" value={pendingCount} helper="Waiting to send" />
        <StatCard label="Failed reminders" value={failedCount} helper="Needs recovery" />
      </div>
      <div className="mt-8 grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Card className="p-6">
          <h2 className="text-xl font-semibold text-white">Upcoming reminders</h2>
          <div className="mt-6 space-y-4">
            {reminders.length === 0 ? (
              <p className="text-slate-400">No reminders yet. Create your first workflow.</p>
            ) : (
              reminders.map((reminder) => (
                <div
                  key={String(reminder._id)}
                  className="flex flex-col justify-between gap-4 rounded-[24px] border border-white/8 bg-white/[0.03] p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="text-lg font-medium text-white">{reminder.title}</p>
                    <p className="text-sm text-slate-400">
                      {(reminder.customerId as { fullName?: string })?.fullName ?? "Unknown"} • {reminder.reminderType}
                    </p>
                  </div>
                  <div className="text-sm text-slate-300">
                    {formatDateTime(reminder.scheduledFor)}
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>
        <Card className="p-6">
          <h2 className="text-xl font-semibold text-white">Reminder history</h2>
          <div className="mt-6 space-y-4">
            {reminders.flatMap((item) => item.logs.slice(-1)).length === 0 ? (
              <p className="text-slate-400">Delivery logs will appear after reminders run.</p>
            ) : (
              reminders.map((reminder) =>
                reminder.logs.slice(-1).map((log, index) => (
                  <div
                    key={`${String(reminder._id)}-${index}`}
                    className="rounded-[24px] border border-white/8 bg-black/10 p-4"
                  >
                    <p className="font-medium text-white">{reminder.title}</p>
                    <p className="mt-1 text-sm capitalize text-slate-300">
                      {log.status} • {formatDateTime(log.attemptedAt)}
                    </p>
                    <p className="mt-2 text-sm text-slate-400">{log.response}</p>
                  </div>
                ))
              )
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
