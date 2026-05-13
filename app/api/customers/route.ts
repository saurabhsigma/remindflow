import { NextResponse } from "next/server";

import { requireApiUser } from "@/lib/api-auth";
import { connectToDatabase } from "@/lib/db";
import { Customer } from "@/lib/models/customer";
import { customerSchema } from "@/lib/validations";

export async function GET() {
  const authResult = await requireApiUser();
  if ("error" in authResult) return authResult.error;

  await connectToDatabase();

  const customers = await Customer.find({ userId: authResult.userId }).sort({
    createdAt: -1
  });

  return NextResponse.json(customers);
}

export async function POST(request: Request) {
  const authResult = await requireApiUser();
  if ("error" in authResult) return authResult.error;

  try {
    const body = await request.json();
    const values = customerSchema.parse(body);

    await connectToDatabase();

    const customer = await Customer.create({
      userId: authResult.userId,
      ...values
    });

    return NextResponse.json(customer, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Invalid request" },
      { status: 400 }
    );
  }
}
