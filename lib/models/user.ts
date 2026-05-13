import { Schema, model, models } from "mongoose";

const userSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    businessName: { type: String, required: true },
    phone: { type: String },
    plan: { type: String, enum: ["starter", "pro"], default: "starter" },
    role: { type: String, default: "owner" }
  },
  { timestamps: true }
);

export const User = models.User || model("User", userSchema);
