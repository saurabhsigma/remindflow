import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

import { connectToDatabase } from "@/lib/db";
import { User } from "@/lib/models/user";
import { registerSchema } from "@/lib/validations";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const values = registerSchema.parse(body);

    await connectToDatabase();

    const existingUser = await User.findOne({ email: values.email });

    if (existingUser) {
      return NextResponse.json(
        { error: "A user with this email already exists." },
        { status: 409 }
      );
    }

    const password = await bcrypt.hash(values.password, 10);

    await User.create({
      ...values,
      password
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Unable to create account."
      },
      { status: 400 }
    );
  }
}
