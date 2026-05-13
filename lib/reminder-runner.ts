import { addDays, addMonths, addWeeks } from "date-fns";

import { connectToDatabase } from "@/lib/db";
import { Customer } from "@/lib/models/customer";
import { Reminder } from "@/lib/models/reminder";
import { sendWhatsAppMessage } from "@/lib/whatsapp";

export async function processPendingReminders() {
  await connectToDatabase();

  const reminders = await Reminder.find({
    status: { $in: ["pending", "failed"] },
    scheduledFor: { $lte: new Date() },
    retries: { $lt: 3 }
  })
    .populate("customerId")
    .sort({ scheduledFor: 1 });

  const summary = [];

  for (const reminder of reminders) {
    const customer = await Customer.findById(reminder.customerId);

    if (!customer) {
      continue;
    }

    const result = await sendWhatsAppMessage({
      phoneNumber: customer.phoneNumber,
      message: reminder.message
    });

    if (result.success) {
      reminder.status = "sent";
      reminder.lastSentAt = new Date();
      reminder.logs.push({
        status: "sent",
        response: result.messageId ?? "Delivered"
      });

      if (reminder.recurringFrequency !== "none") {
        reminder.status = "pending";
        reminder.scheduledFor = getNextOccurrence(
          reminder.scheduledFor,
          reminder.recurringFrequency
        );
      }
    } else {
      reminder.status = "failed";
      reminder.retries += 1;
      reminder.logs.push({
        status: "failed",
        response: result.error ?? "Delivery failed"
      });
    }

    await reminder.save();

    summary.push({
      reminderId: String(reminder._id),
      status: reminder.status
    });
  }

  return summary;
}

function getNextOccurrence(current: Date, frequency: "daily" | "weekly" | "monthly") {
  if (frequency === "daily") {
    return addDays(current, 1);
  }

  if (frequency === "weekly") {
    return addWeeks(current, 1);
  }

  return addMonths(current, 1);
}
