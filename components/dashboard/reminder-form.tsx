"use client";

import type { ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import type { z } from "zod";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useSubmit } from "@/hooks/use-submit";
import { reminderSchema } from "@/lib/validations";

type ReminderValues = z.infer<typeof reminderSchema>;

export function ReminderForm({
  customers,
  initialValues,
  reminderId
}: {
  customers: Array<{ _id: string; fullName: string }>;
  initialValues?: ReminderValues;
  reminderId?: string;
}) {
  const router = useRouter();
  const form = useForm<ReminderValues>({
    resolver: zodResolver(reminderSchema),
    defaultValues:
      initialValues ?? {
        customerId: customers[0]?._id ?? "",
        title: "",
        message: "",
        reminderType: "payment",
        scheduledFor: "",
        recurringFrequency: "none",
        status: "pending"
      }
  });

  const { onSubmit, isSubmitting } = useSubmit<ReminderValues>(async (values) => {
    const response = await fetch(reminderId ? `/api/reminders/${reminderId}` : "/api/reminders", {
      method: reminderId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values)
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error);
    }

    toast.success(reminderId ? "Reminder updated." : "Reminder created.");
    router.refresh();
  });

  return (
    <Card className="p-6">
      <h2 className="text-xl font-semibold text-white">
        {reminderId ? "Edit reminder" : "Create reminder"}
      </h2>
      <form
        className="mt-6 grid gap-4 md:grid-cols-2"
        onSubmit={form.handleSubmit((values) => onSubmit(values).catch((error) => toast.error(error.message)))}
      >
        <Field label="Customer">
          <Select {...form.register("customerId")}>
            {customers.map((customer) => (
              <option key={customer._id} value={customer._id}>
                {customer.fullName}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Reminder type">
          <Select {...form.register("reminderType")}>
            <option value="payment">Payment reminder</option>
            <option value="appointment">Appointment reminder</option>
            <option value="renewal">Renewal reminder</option>
            <option value="follow-up">Follow-up reminder</option>
          </Select>
        </Field>
        <Field label="Reminder title">
          <Input {...form.register("title")} placeholder="Monthly membership reminder" />
        </Field>
        <Field label="Scheduled date and time">
          <Input {...form.register("scheduledFor")} type="datetime-local" />
        </Field>
        <Field label="Recurring frequency">
          <Select {...form.register("recurringFrequency")}>
            <option value="none">One-time</option>
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
          </Select>
        </Field>
        <Field label="Status">
          <Select {...form.register("status")}>
            <option value="pending">Pending</option>
            <option value="sent">Sent</option>
            <option value="failed">Failed</option>
          </Select>
        </Field>
        <div className="md:col-span-2">
          <Field label="Reminder message">
            <Textarea
              {...form.register("message")}
              placeholder="Hi Riya, this is a gentle reminder about your upcoming renewal due tomorrow."
            />
          </Field>
        </div>
        <div className="md:col-span-2 flex justify-end">
          <Button disabled={isSubmitting || customers.length === 0} type="submit">
            {isSubmitting ? "Saving..." : reminderId ? "Update reminder" : "Create reminder"}
          </Button>
        </div>
      </form>
    </Card>
  );
}

function Field({
  label,
  children
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      {children}
    </div>
  );
}
