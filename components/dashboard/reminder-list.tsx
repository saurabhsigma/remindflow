"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Table, TableElement, TBody, TD, TH, THead, TR } from "@/components/ui/table";
import { formatDateTime } from "@/lib/utils";

type ReminderRecord = {
  _id: string;
  title: string;
  reminderType: string;
  scheduledFor: string;
  recurringFrequency: string;
  status: string;
  customerId?: {
    fullName?: string;
  };
};

export function ReminderList({ reminders }: { reminders: ReminderRecord[] }) {
  const router = useRouter();

  async function deleteReminder(id: string) {
    const response = await fetch(`/api/reminders/${id}`, { method: "DELETE" });
    const data = await response.json();

    if (!response.ok) {
      toast.error(data.error ?? "Unable to delete reminder.");
      return;
    }

    toast.success("Reminder deleted.");
    router.refresh();
  }

  return (
    <Card className="p-0">
      <Table>
        <TableElement>
          <THead>
            <TR>
              <TH>Reminder</TH>
              <TH>Customer</TH>
              <TH>Type</TH>
              <TH>Schedule</TH>
              <TH>Status</TH>
              <TH>Action</TH>
            </TR>
          </THead>
          <TBody>
            {reminders.map((reminder) => (
              <TR key={reminder._id}>
                <TD>{reminder.title}</TD>
                <TD>{reminder.customerId?.fullName ?? "Unknown"}</TD>
                <TD className="capitalize">{reminder.reminderType}</TD>
                <TD>
                  {formatDateTime(reminder.scheduledFor)}
                  <div className="mt-1 text-xs text-muted">
                    {reminder.recurringFrequency === "none"
                      ? "One-time"
                      : `Repeats ${reminder.recurringFrequency}`}
                  </div>
                </TD>
                <TD className="capitalize">{reminder.status}</TD>
                <TD>
                  <div className="flex gap-2">
                    <Button asChild size="sm" variant="secondary">
                      <Link href={`/reminders/${reminder._id}`}>Edit</Link>
                    </Button>
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => deleteReminder(reminder._id)}
                    >
                      Delete
                    </Button>
                  </div>
                </TD>
              </TR>
            ))}
          </TBody>
        </TableElement>
      </Table>
    </Card>
  );
}
