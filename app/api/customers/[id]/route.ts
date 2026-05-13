import { NextResponse } from "next/server";

import { requireApiUser } from "@/lib/api-auth";
import { connectToDatabase } from "@/lib/db";
import { Customer } from "@/lib/models/customer";
import { customerSchema } from "@/lib/validations";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const authResult = await requireApiUser();
  if ("error" in authResult) return authResult.error;

  try {
    const body = await request.json();
    const values = customerSchema.parse(body);
    const { id } = await params;

    await connectToDatabase();

    const customer = await Customer.findOneAndUpdate(
      { _id: id, userId: authResult.userId },
      values,
      { new: true }
    );

    return NextResponse.json(customer);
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

  await Customer.findOneAndDelete({ _id: id, userId: authResult.userId });

  return NextResponse.json({ success: true });
}
