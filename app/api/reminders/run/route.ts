import { NextResponse } from "next/server";

import { processPendingReminders } from "@/lib/reminder-runner";

export async function GET() {
  const result = await processPendingReminders();
  return NextResponse.json({ processed: result.length, result });
}
