import { NextResponse } from "next/server";

import { requireApiUser } from "@/lib/api-auth";
import { connectToDatabase } from "@/lib/db";
import { Reminder } from "@/lib/models/reminder";
import { reminderSchema } from "@/lib/validations";

export async function GET() {
  const authResult = await requireApiUser();
  if ("error" in authResult) return authResult.error;

  await connectToDatabase();

  const reminders = await Reminder.find({ userId: authResult.userId })
    .populate("customerId")
    .sort({ scheduledFor: 1 });

  return NextResponse.json(reminders);
}

export async function POST(request: Request) {
  const authResult = await requireApiUser();
  if ("error" in authResult) return authResult.error;

  try {
    const body = await request.json();
    const values = reminderSchema.parse(body);

    await connectToDatabase();

    const reminder = await Reminder.create({
      userId: authResult.userId,
      ...values,
      scheduledFor: new Date(values.scheduledFor)
    });

    return NextResponse.json(reminder, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Invalid request" },
      { status: 400 }
    );
  }
}
