import { NextResponse } from "next/server";

import { requireApiUser } from "@/lib/api-auth";
import { connectToDatabase } from "@/lib/db";
import { Reminder } from "@/lib/models/reminder";
import { reminderSchema } from "@/lib/validations";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const authResult = await requireApiUser();
  if ("error" in authResult) return authResult.error;

  try {
    const body = await request.json();
    const values = reminderSchema.parse(body);
    const { id } = await params;

    await connectToDatabase();

    const reminder = await Reminder.findOneAndUpdate(
      { _id: id, userId: authResult.userId },
      {
        ...values,
        scheduledFor: new Date(values.scheduledFor)
      },
      { new: true }
    );

    return NextResponse.json(reminder);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Invalid request" },
      { status: 400 }
    );
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const authResult = await requireApiUser();
  if ("error" in authResult) return authResult.error;

  await connectToDatabase();
  const { id } = await params;

  await Reminder.findOneAndDelete({ _id: id, userId: authResult.userId });

  return NextResponse.json({ success: true });
}
