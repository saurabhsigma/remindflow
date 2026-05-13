import Razorpay from "razorpay";

export const PLANS = {
  starter: {
    name: "Starter",
    amount: 19900
  },
  pro: {
    name: "Pro",
    amount: 49900
  }
} as const;

export function getRazorpayClient() {
  if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
    throw new Error("Missing Razorpay credentials");
  }

  return new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
  });
}
