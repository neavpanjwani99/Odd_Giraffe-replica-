const mongoose = require("mongoose");

const loginActivitySchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  email: String,
  ipAddress: String,
  device: String,
  browser: String,
  location: {
    city: String,
    region: String,
    country: String,
  },
  gpsLocation: {
    latitude: Number,
    longitude: Number,
  },
  loginType: {
    type: String,
    enum: ["register", "login", "reset"],
  },
  success: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("LoginActivity", loginActivitySchema);
