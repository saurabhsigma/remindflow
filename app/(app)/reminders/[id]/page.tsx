import Link from "next/link";
import { notFound } from "next/navigation";

import { DashboardHeader } from "@/components/dashboard/header";
import { ReminderForm } from "@/components/dashboard/reminder-form";
import { Button } from "@/components/ui/button";
import { connectToDatabase } from "@/lib/db";
import { Customer } from "@/lib/models/customer";
import { Reminder } from "@/lib/models/reminder";
import { requireUser } from "@/lib/current-user";

export default async function EditReminderPage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await requireUser();
  const { id } = await params;

  await connectToDatabase();

  const [customers, reminder] = await Promise.all([
    Customer.find({ userId: user.id }).sort({ fullName: 1 }).lean(),
    Reminder.findOne({ _id: id, userId: user.id }).lean()
  ]);

  if (!reminder) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between gap-4">
        <DashboardHeader
          title="Edit reminder"
          description="Refine message copy, timing, status, or recurring cadence for any active workflow."
        />
        <Button asChild variant="secondary">
          <Link href="/reminders">Back</Link>
        </Button>
      </div>
      <ReminderForm
        customers={customers.map((customer) => ({
          _id: String(customer._id),
          fullName: customer.fullName
        }))}
        reminderId={String(reminder._id)}
        initialValues={{
          customerId: String(reminder.customerId),
          title: reminder.title,
          message: reminder.message,
          reminderType: reminder.reminderType,
          scheduledFor: new Date(reminder.scheduledFor).toISOString().slice(0, 16),
          recurringFrequency: reminder.recurringFrequency,
          status: reminder.status
        }}
      />
    </div>
  );
}
