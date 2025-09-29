const { default: mongoose } = require("mongoose");

const paymentLogSchema = new mongoose.Schema(
  {
    restaurant_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    customer_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    order_id: { type: mongoose.Schema.Types.ObjectId, ref: "Order", required: true },
    amount: { type: Number, required: true }, // in PKR
    currency: { type: String, default: "pkr" },
    reference: { type: String, required: true }, // Stripe PaymentIntent ID
    status: {
      type: String,
      enum: ["succeeded", "failed", "pending"],
      default: "succeeded",
    },
    method: { type: String, default: "card" },
    receipt_email: { type: String },
    timestamp: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = paymentLogSchema;
