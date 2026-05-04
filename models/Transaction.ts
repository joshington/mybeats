import mongoose, { Schema, model, models } from "mongoose";

const TransactionSchema = new Schema({
  userId: { type: String, required: true },
  userEmail: { type: String, required: true },
  beatId: { type: Schema.Types.ObjectId, ref: "Beat", required: true },
  amount: { type: Number, required: true },
  licenseType: { type: String, required: true },
  status: { type: String, enum: ["pending", "completed", "failed"], default: "pending" },
  paymentReference: { type: String, unique: true },
  flutterwaveId: { type: String },
  createdAt: { type: Date, default: Date.now }
});

const Transaction = models.Transaction || model("Transaction", TransactionSchema);
export default Transaction;
