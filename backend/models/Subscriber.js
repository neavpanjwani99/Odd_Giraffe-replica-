const mongoose = require("mongoose");

const subscriberSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    phone: String,

    isSubscribed: {
      type: Boolean,
      default: true,
    },

    unsubscribeToken: String,

    source: {
      type: String,
      default: "popup",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Subscriber", subscriberSchema);
