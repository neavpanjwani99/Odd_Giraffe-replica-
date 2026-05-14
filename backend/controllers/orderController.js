const Order = require("../models/Order");
const generateOrderId = require("../utils/generateOrderId");
const sendEmail = require("../utils/sendEmail");
const generateOtp = require("../utils/generateOtp");

exports.placeCodOrder = async (req, res) => {
  try {
    const {
      items,
      email,
      firstName,
      lastName,
      address,
      city,
      country,
      phone,
      subtotal,
      shipping,
      total,
    } = req.body;

    if (
      !items?.length ||
      !email ||
      !firstName ||
      !lastName ||
      !address ||
      !city ||
      !phone
    ) {
      return res.status(400).json({ message: "All fields required" });
    }

    const orderId = generateOrderId();
    const otp = generateOtp();

    const order = await Order.create({
      orderId,
      items,
      email,
      firstName,
      lastName,
      address,
      city,
      country,
      phone,
      subtotal,
      shipping,
      total,
      otp,
      otpExpires: Date.now() + 10 * 60 * 1000,
    });

    await sendEmail(
      email,
     "Verify Your Order — Odd Giraffe",
`
<div style="background:#f5f7fa;padding:30px;font-family:Arial,sans-serif;">

  <div style="max-width:600px;margin:auto;background:#ffffff;
              border-radius:14px;
              box-shadow:0 12px 30px rgba(0,0,0,0.15);
              overflow:hidden;">

    <!-- Header -->
    <div style="background:#000;color:#ffcc00;
                padding:22px;text-align:center;">
      <h2 style="margin:0;letter-spacing:1.5px;">
        ORDER VERIFICATION
      </h2>
    </div>

    <!-- Body -->
    <div style="padding:28px;color:#222;font-size:14px;line-height:1.6;">

      <p>
        Hello,
      </p>

      <p>
        To complete your order with Odd Giraffe, please verify your identity
        using the One-Time Password (OTP) below.
      </p>

      <div style="margin:25px 0;
                  text-align:center;">
        <div style="display:inline-block;
                    background:#000;
                    color:#ffcc00;
                    padding:14px 32px;
                    border-radius:10px;
                    font-size:26px;
                    font-weight:bold;
                    letter-spacing:6px;">
          ${otp}
        </div>
      </div>

      <p style="text-align:center;">
        This code is valid for <strong>10 minutes</strong>.
      </p>

      <p style="margin-top:20px;">
        If you did not attempt to place this order, please secure your account
        immediately by changing your password.
      </p>

      <div style="margin-top:25px;
                  padding:14px;
                  background:#fff8e1;
                  border-left:4px solid #ffcc00;
                  border-radius:8px;
                  font-size:13px;
                  color:#444;">
        For security reasons, do not share this code with anyone.
      </div>

    </div>

    <!-- Footer -->
    <div style="background:#fafafa;
                padding:15px;
                text-align:center;
                font-size:12px;
                color:#777;">
      Odd Giraffe • Secure Checkout System
    </div>

  </div>

</div>
`
    );

    res.json({
      message: "OTP sent",
      orderId,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Order failed" });
  }
};
exports.verifyOrderOtp = async (req, res) => {
    const { orderId, otp } = req.body;

  const order = await Order.findOne({ orderId });

  if (!order)
    return res.status(404).json({ message: "Order not found" });

  // DEBUG (remove later)
  console.log("DB OTP:", order.otp);
  console.log("User OTP:", otp);

  // Normalize both
  const cleanOtp = String(otp).trim();
  const storedOtp = String(order.otp).trim();

  if (storedOtp !== cleanOtp)
    return res.status(400).json({ message: "Invalid OTP" });

  if (order.otpExpires < Date.now())
    return res.status(400).json({ message: "OTP expired" });

  order.orderStatus = "confirmed";
  order.otp = undefined;
  order.otpExpires = undefined;

  await order.save();

  await sendEmail(
    order.email,
  "Order Confirmed - Odd Giraffe",
`
<div style="background:#f5f7fa;padding:30px;font-family:Arial,sans-serif;">

  <div style="max-width:600px;margin:auto;background:#ffffff;
              border-radius:14px;
              box-shadow:0 12px 30px rgba(0,0,0,0.15);
              overflow:hidden;">

    <!-- Header -->
    <div style="background:#000;color:#ffcc00;
                padding:22px;text-align:center;">
      <h2 style="margin:0;letter-spacing:1.5px;">
        ORDER CONFIRMED
      </h2>
    </div>

    <!-- Body -->
    <div style="padding:28px;color:#222;font-size:14px;line-height:1.6;">

      <p>
        Hello ${order.firstName && order.lastName || "Customer"},
      </p>

      <p>
        Thank you for shopping with <strong>Odd Giraffe</strong>.
        Your order has been successfully placed and is now being processed.
      </p>

      <div style="margin:22px 0;
                  background:#fff8e1;
                  padding:18px;
                  border-radius:10px;
                  border-left:4px solid #ffcc00;">

        <p style="margin:0;font-size:13px;color:#555;">
          ORDER ID
        </p>

        <p style="margin:6px 0 0;
                  font-size:18px;
                  font-weight:bold;
                  letter-spacing:1px;">
          ${order.orderId}
        </p>

      </div>

      <p>
        Estimated delivery time:
        <strong>7–10 working days</strong>
      </p>

      <p>
        We will notify you once your order is shipped and provide
        tracking details.
      </p>

      <div style="margin-top:25px;
                  padding:14px;
                  background:#f4f6f8;
                  border-radius:8px;
                  font-size:13px;
                  color:#444;">
        Please keep this email for your records and future reference.
      </div>

      <div style="text-align:center;margin-top:28px;">
        <a href="${process.env.FRONTEND_URL}/track-order"
           style="background:#000;
                  color:#ffcc00;
                  padding:12px 28px;
                  border-radius:40px;
                  text-decoration:none;
                  font-weight:bold;">
          VIEW ORDER STATUS
        </a>
      </div>

    </div>

    <!-- Footer -->
    <div style="background:#fafafa;
                padding:15px;
                text-align:center;
                font-size:12px;
                color:#777;">
      Odd Giraffe • Order Management System
    </div>

  </div>

</div>
`
  );

  res.json({ success: true });
};

exports.trackOrderById = async (req, res) => {
  try {
    const { orderId } = req.params;

    const order = await Order.findOne({ orderId });

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    if (order.orderStatus !== "confirmed") {
      return res.status(400).json({ message: "Order not confirmed yet" });
    }

    res.json({
      success: true,
      orderId: order.orderId,
      status: order.orderStatus,
      estimatedDelivery: "7-10 working days"
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Something went wrong" });
  }
};
