const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    orderId: {
      type: String,
      unique: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false,
    },
    items: [
      {
        title: String,
        price: Number,
        quantity: Number,
        binding: String,
        firstName: String,
        lastName: String,
        image: String,
      },
    ],
    email: String,
    firstName: String,
    lastName: String,
    address: String,
    city: String,
    country: String,
    phone: String,
    subtotal: Number,
    shipping: Number,
    total: Number,
    orderStatus: {
  type: String,
  enum: ["pending_verification", "confirmed", "cancelled"],
  default: "pending_verification",
},
otp: String,
otpExpires: Date,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
