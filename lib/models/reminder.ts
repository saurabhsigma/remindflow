import { Schema, model, models } from "mongoose";

const reminderLogSchema = new Schema(
  {
    attemptedAt: { type: Date, default: Date.now },
    status: { type: String, enum: ["pending", "sent", "failed"], required: true },
    response: { type: String, default: "" }
  },
  { _id: false }
);

const reminderSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    customerId: { type: Schema.Types.ObjectId, ref: "Customer", required: true },
    title: { type: String, required: true },
    message: { type: String, required: true },
    reminderType: {
      type: String,
      enum: ["payment", "appointment", "renewal", "follow-up"],
      required: true
    },
    scheduledFor: { type: Date, required: true, index: true },
    recurringFrequency: {
      type: String,
      enum: ["none", "daily", "weekly", "monthly"],
      default: "none"
    },
    status: {
      type: String,
      enum: ["pending", "sent", "failed"],
      default: "pending"
    },
    lastSentAt: { type: Date },
    retries: { type: Number, default: 0 },
    logs: [reminderLogSchema]
  },
  { timestamps: true }
);

export const Reminder = models.Reminder || model("Reminder", reminderSchema);
