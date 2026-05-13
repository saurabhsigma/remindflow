import cron from "node-cron";

import { processPendingReminders } from "@/lib/reminder-runner";

declare global {
  // eslint-disable-next-line no-var
  var remindFlowCronStarted: boolean | undefined;
}

export function startReminderCron() {
  if (global.remindFlowCronStarted) {
    return;
  }

  global.remindFlowCronStarted = true;

  cron.schedule("*/10 * * * *", async () => {
    try {
      await processPendingReminders();
    } catch (error) {
      console.error("Reminder cron failed:", error);
    }
  });
}
