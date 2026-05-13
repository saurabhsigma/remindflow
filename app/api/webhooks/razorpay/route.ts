import crypto from "crypto";
import { NextResponse } from "next/server";

import { connectToDatabase } from "@/lib/db";
import { Subscription } from "@/lib/models/subscription";

export async function POST(request: Request) {
  const body = await request.text();
  const signature = request.headers.get("x-razorpay-signature");

  const expected = crypto
    .createHmac("sha256", process.env.RAZORPAY_WEBHOOK_SECRET ?? "")
    .update(body)
    .digest("hex");

  if (!signature || signature !== expected) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  const event = JSON.parse(body) as {
    event: string;
    payload?: {
      subscription?: {
        entity?: {
          id: string;
          status: string;
          current_end?: number;
        };
      };
    };
  };

  if (event.payload?.subscription?.entity) {
    const entity = event.payload.subscription.entity;
    await connectToDatabase();

    await Subscription.findOneAndUpdate(
      { razorpaySubscriptionId: entity.id },
      {
        status: entity.status,
        currentPeriodEnd: entity.current_end
          ? new Date(entity.current_end * 1000)
          : undefined
      }
    );
  }

  return NextResponse.json({ received: true });
}
