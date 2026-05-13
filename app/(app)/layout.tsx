import type { ReactNode } from "react";

import { AppSidebar } from "@/components/dashboard/app-sidebar";
import { startReminderCron } from "@/lib/cron";
import { requireUser } from "@/lib/current-user";

export default async function AppLayout({
  children
}: {
  children: ReactNode;
}) {
  startReminderCron();
  const user = await requireUser();

  return (
    <main className="container py-6">
      <div className="gap-6 lg:flex">
        <AppSidebar userName={user.name ?? "User"} />
        <div className="min-w-0 flex-1 rounded-[30px] border border-white/8 bg-white/[0.02] p-6 sm:p-8">
          {children}
        </div>
      </div>
    </main>
  );
}
