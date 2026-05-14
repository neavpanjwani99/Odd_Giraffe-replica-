const Subscriber = require("../models/Subscriber");
const sendEmail = require("../utils/sendEmail");
const crypto = require("crypto");

exports.subscribe = async (req, res) => {
  try {
    const { firstName, email, phone } = req.body;

    if (!firstName || !email) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    let subscriber = await Subscriber.findOne({
      email: email.toLowerCase(),
    });

    // Always generate fresh unsubscribe token
    const unsubscribeToken = crypto.randomBytes(32).toString("hex");

    if (subscriber) {
      // Reactivate user
      subscriber.isSubscribed = true;
      subscriber.phone = phone;
      subscriber.firstName = firstName;
      subscriber.unsubscribeToken = unsubscribeToken; // NEW TOKEN

      await subscriber.save();
    } else {
      subscriber = await Subscriber.create({
        firstName,
        email,
        phone,
        unsubscribeToken,
        isSubscribed: true,
      });
    }

    const unsubscribeUrl = `${process.env.BACKEND_URL}/api/subscribe/unsubscribe/${unsubscribeToken}`;

    await sendEmail(
      email,
      "Your 10% Off Is Ready — Odd Giraffe Exclusive",
`
<div style="background:#ffffff;padding:50px 0;font-family:Arial,sans-serif;">
  <div style="max-width:620px;margin:auto;background:#ffcc00;border-radius:22px;overflow:hidden;
              box-shadow:0 25px 50px rgba(0,0,0,0.45);color:#000;">
    
    <!-- Top Banner -->
    <div style="background:#000;color:#ffcc00;text-align:center;padding:16px;
                font-size:13px;letter-spacing:1px;font-weight:bold;">
      LIMITED TIME MEMBER REWARD
    </div>

    <!-- Hero Section -->
    <div style="text-align:center;padding:38px 32px 25px;">
      <h1 style="margin:0;font-size:26px;font-weight:900;letter-spacing:1px;">
        Your Exclusive Reward Is Ready
      </h1>

      <p style="margin:12px 0 0;font-size:15px;line-height:1.6;">
        Hello ${firstName},  
        You’ve unlocked a special discount as part of the Odd Giraffe community.
      </p>
    </div>

    <!-- Visual Divider -->
    <div style="width:80%;height:2px;background:#000;margin:0 auto 25px;"></div>

    <!-- Coupon Box -->
    <div style="text-align:center;padding:20px 32px 30px;">
      
      <p style="font-size:14px;margin-bottom:12px;">
        Use this code at checkout
      </p>

      <div style="
        display:inline-block;
        background:#000;
        color:#ffcc00;
        padding:16px 40px;
        border-radius:50px;
        font-weight:900;
        font-size:20px;
        letter-spacing:4px;
        box-shadow:0 0 18px rgba(0,0,0,0.5);
      ">
        ODD10
      </div>

      <p style="margin-top:16px;font-size:13px;">
        10% off • All Collections • Limited Period
      </p>
    </div>

    <!-- CTA -->
    <div style="text-align:center;padding-bottom:35px;">
      <a href="${process.env.FRONTEND_URL}/"
        style="
          display:inline-block;
          background:#000;
          color:#ffcc00;
          padding:14px 40px;
          border-radius:45px;
          text-decoration:none;
          font-weight:bold;
          letter-spacing:1px;
          box-shadow:0 8px 20px rgba(0,0,0,0.4);
        ">
        START SHOPPING
      </a>

      <p style="margin-top:18px;font-size:13px;">
        Discover handpicked stories and exclusive collections
      </p>
    </div>

    <!-- Footer -->
    <div style="background:#000;padding:18px;text-align:center;font-size:12px;color:#ffffff;">
      You’re receiving this offer because you’re part of Odd Giraffe.
      <br/>
      <a href="${unsubscribeUrl}" style="color:#ffcc00;text-decoration:underline;">
        Unsubscribe
      </a>
    </div>

  </div>
</div>
`
    );

    res.json({
      message: "Check your email for your discount code",
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
exports.unsubscribe = async (req, res) => {
  try {
    const { token } = req.params;

    const subscriber = await Subscriber.findOne({
      unsubscribeToken: token,
    });

    if (!subscriber) {
      return res.status(400).send("Invalid or expired link.");
    }

    if (!subscriber.isSubscribed) {
      return res.send("You are already unsubscribed.");
    }

    subscriber.isSubscribed = false;
    await subscriber.save();

    
    await sendEmail(
      subscriber.email,
      "You Have Been Unsubscribed — Odd Giraffe",
`
<div style="background:#ffffff;padding:40px 0;font-family:Arial,sans-serif;">
  <div style="max-width:600px;margin:auto;background:#ffcc00;border-radius:18px;overflow:hidden;box-shadow:0 20px 40px rgba(0,0,0,0.4);color:#000;">
    
    <!-- Header -->
    <div style="text-align:center;padding:26px;background:#ffffff;border-bottom:3px solid #000;">
      <h1 style="margin:0;font-weight:900;letter-spacing:2px;">
        ODD GIRAFFE
      </h1>
      <p style="margin:6px 0 0;font-size:12px;letter-spacing:1px;">
        We’ll Miss You
      </p>
    </div>

    <!-- Body -->
    <div style="padding:32px;">
      <h2 style="margin-top:0;font-weight:800;">
        Goodbye (For Now), ${subscriber.firstName}
      </h2>
      
      <p style="font-size:15px;line-height:1.6;">
        We noticed you’ve unsubscribed from our emails.
        Not going to lie — that made us a little sad.
      </p>

      <p style="font-size:15px;line-height:1.6;">
        No more book drops in your inbox.  
        No secret offers.  
        No behind-the-scenes stories.
      </p>

      <p style="font-size:15px;line-height:1.6;font-weight:600;">
        But hey… doors are always open here.
      </p>

      <div style="background:#ffffff;padding:16px;border-radius:12px;border:2px solid #000;font-size:14px;margin:22px 0;">
        <p style="margin:6px 0;"><strong>If you come back, you’ll get:</strong></p>
        <p>• Early access to new collections</p>
        <p>• Member-only discounts</p>
        <p>• Handpicked reads</p>
        <p>• Zero spam. Promise.</p>
      </div>

      <p style="font-size:14px;line-height:1.6;">
        Changed your mind? We won’t judge.
        We’ll just be happy to see you again.
      </p>

      <div style="text-align:center;margin-top:28px;">
        <a href="${process.env.FRONTEND_URL}/"
          style="background:#000;color:#ffcc00;padding:13px 32px;border-radius:40px;text-decoration:none;font-weight:bold;letter-spacing:1px;">
          COME BACK ANYTIME
        </a>
      </div>
    </div>

    <!-- Footer -->
    <div style="background:#000;padding:16px;text-align:center;font-size:12px;color:#ffffff;line-height:1.5;">
      You are no longer subscribed to promotional emails.
      <br/>
      If this wasn’t you, please contact support.
      <br/>
      © Odd Giraffe. All rights reserved.
    </div>

  </div>
</div>
`
);

   res.send(`
  <div style="font-family:Arial;text-align:center;padding:50px;">
    <h2>You’re Unsubscribed (We’ll Miss You)</h2>
    
    <p style="font-size:16px;margin-top:15px;">
      You’ve been removed from our mailing list.
    </p>

    <p style="font-size:15px;color:#444;margin-top:10px;">
      No more updates, offers, or secret drops in your inbox.
      (At least for now.)
    </p>

    <p style="font-size:15px;margin-top:20px;font-weight:600;">
      If you ever feel like coming back,
      we’ll be right here.
    </p>

    <a href="http://localhost:5173/"
      style="display:inline-block;margin-top:25px;
             background:#000;color:#ffcc00;
             padding:12px 28px;border-radius:30px;
             text-decoration:none;font-weight:bold;">
      Visit Odd Giraffe
    </a>

    <p style="margin-top:30px;font-size:12px;color:gray;">
      You can safely close this page now.
    </p>
  </div>
`);

  } catch (error) {
    console.error(error);
    res.status(500).send("Server error");
  }
};
