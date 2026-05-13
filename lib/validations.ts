import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2),
  businessName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(10),
  password: z.string().min(8)
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

export const customerSchema = z.object({
  fullName: z.string().min(2),
  phoneNumber: z.string().min(10),
  category: z.string().min(2),
  notes: z.string().optional().default("")
});

export const reminderSchema = z.object({
  customerId: z.string().min(1),
  title: z.string().min(2),
  message: z.string().min(10),
  reminderType: z.enum(["payment", "appointment", "renewal", "follow-up"]),
  scheduledFor: z.string().min(1),
  recurringFrequency: z.enum(["none", "daily", "weekly", "monthly"]),
  status: z.enum(["pending", "sent", "failed"]).default("pending")
});
