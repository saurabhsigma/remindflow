import { DashboardHeader } from "@/components/dashboard/header";
import { ReminderForm } from "@/components/dashboard/reminder-form";
import { ReminderList } from "@/components/dashboard/reminder-list";
import { Card } from "@/components/ui/card";
import { connectToDatabase } from "@/lib/db";
import { Customer } from "@/lib/models/customer";
import { Reminder } from "@/lib/models/reminder";
import { requireUser } from "@/lib/current-user";

export default async function RemindersPage() {
  const user = await requireUser();
  await connectToDatabase();

  const [customers, reminders] = await Promise.all([
    Customer.find({ userId: user.id }).sort({ fullName: 1 }).lean(),
    Reminder.find({ userId: user.id }).populate("customerId").sort({ scheduledFor: 1 }).lean()
  ]);

  return (
    <div className="space-y-8">
      <DashboardHeader
        title="Reminders"
        description="Create one-time or recurring WhatsApp reminders, then monitor status and delivery history."
      />
      {customers.length === 0 ? (
        <Card className="p-6">
          <p className="text-white">Add at least one customer before creating reminders.</p>
        </Card>
      ) : (
        <ReminderForm
          customers={customers.map((customer) => ({
            _id: String(customer._id),
            fullName: customer.fullName
          }))}
        />
      )}
      <ReminderList
        reminders={reminders.map((reminder) => ({
          _id: String(reminder._id),
          title: reminder.title,
          reminderType: reminder.reminderType,
          scheduledFor: reminder.scheduledFor.toISOString(),
          recurringFrequency: reminder.recurringFrequency,
          status: reminder.status,
          customerId: {
            fullName: (reminder.customerId as { fullName?: string })?.fullName
          }
        }))}
      />
    </div>
  );
}
