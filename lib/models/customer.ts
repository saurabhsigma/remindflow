import { Schema, model, models } from "mongoose";

const customerSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    fullName: { type: String, required: true },
    phoneNumber: { type: String, required: true },
    category: { type: String, required: true },
    notes: { type: String, default: "" }
  },
  { timestamps: true }
);

export const Customer = models.Customer || model("Customer", customerSchema);
