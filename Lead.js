import mongoose from "mongoose";

const leadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    phone: String,
    email: String,
    address: String,
    source: String,
    status: {
      type: String,
      enum: [
        "New",
        "Contacted",
        "Follow-up",
        "Interested",
        "Not Interested",
        "Converted"
      ],
      default: "New"
    },
    followUp: Date,
    notes: String,
    totalAmount: Number,
    paidAmount: Number,
    pendingAmount: Number,
    paymentDate: Date,
    employee: String
  },
  { timestamps: true }
);

const Lead = mongoose.model("Lead", leadSchema);

export default Lead;
