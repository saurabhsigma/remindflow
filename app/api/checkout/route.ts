import { NextResponse } from "next/server";

import { requireApiUser } from "@/lib/api-auth";
import { connectToDatabase } from "@/lib/db";
import { Subscription } from "@/lib/models/subscription";
import { PLANS, getRazorpayClient } from "@/lib/razorpay";

export async function POST(request: Request) {
  const authResult = await requireApiUser();
  if ("error" in authResult) return authResult.error;

  try {
    const { plan } = (await request.json()) as { plan: keyof typeof PLANS };
    const selectedPlan = PLANS[plan];

    if (!selectedPlan) {
      return NextResponse.json({ error: "Invalid plan." }, { status: 400 });
    }

    const razorpay = getRazorpayClient();
    const subscription = await razorpay.subscriptions.create({
      plan_id: plan === "pro" ? process.env.RAZORPAY_PRO_PLAN_ID! : process.env.RAZORPAY_STARTER_PLAN_ID!,
      customer_notify: 1,
      total_count: 12
    });

    await connectToDatabase();

    await Subscription.findOneAndUpdate(
      { userId: authResult.userId },
      {
        plan,
        razorpaySubscriptionId: subscription.id,
        status: subscription.status
      },
      { upsert: true, new: true }
    );

    return NextResponse.json({
      subscriptionId: subscription.id,
      key: process.env.RAZORPAY_KEY_ID
    });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Checkout failed" },
      { status: 400 }
    );
  }
}
