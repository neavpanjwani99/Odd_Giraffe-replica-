const ContactMessage = require("../models/ContactMessage");
const sendEmail = require("../utils/sendEmail");

exports.sendContactMessage = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const ip =
      req.headers["x-forwarded-for"]?.split(",")[0] ||
      req.socket.remoteAddress;

    const newMessage = await ContactMessage.create({
      name,
      email,
      message,
      ipAddress: ip,
    });

    // Send Email To Admin
    await sendEmail(
      process.env.EMAIL_USER,
      "New Contact Form Submission — Odd Giraffe",
`
<div style="background:#f5f7fa;padding:30px;font-family:Arial,sans-serif;">

  <div style="max-width:600px;margin:auto;background:#ffffff;
              border-radius:12px;
              box-shadow:0 10px 25px rgba(0,0,0,0.1);
              overflow:hidden;">

    <!-- Header -->
    <div style="background:#000;color:#ffcc00;
                padding:20px;text-align:center;">
      <h2 style="margin:0;letter-spacing:1px;">
        NEW CONTACT MESSAGE
      </h2>
    </div>

    <!-- Body -->
    <div style="padding:25px;color:#222;font-size:14px;line-height:1.6;">

      <p>
        <strong>Received At:</strong><br>
        ${new Date().toLocaleString()}
      </p>

      <hr style="border:none;border-top:1px solid #eee;margin:20px 0;">

      <p>
        <strong>Full Name:</strong><br>
        ${name}
      </p>

      <p>
        <strong>Email Address:</strong><br>
        ${email}
      </p>

      <p>
        <strong>Message Content:</strong>
      </p>

      <div style="background:#f4f6f8;
                  padding:15px;
                  border-left:4px solid #ffcc00;
                  border-radius:6px;
                  margin-top:8px;
                  white-space:pre-wrap;">
        ${message}
      </div>

      <div style="margin-top:25px;
                  padding:14px;
                  background:#fff8e1;
                  border:1px solid #ffe08a;
                  border-radius:8px;
                  font-size:13px;
                  color:#444;">
        Action Required: Please respond to this inquiry within 24 hours.
      </div>

    </div>

    <!-- Footer -->
    <div style="background:#fafafa;
                padding:15px;
                text-align:center;
                font-size:12px;
                color:#777;">
      Odd Giraffe • Admin Notification System
    </div>

  </div>

</div>
`
    );

    //  Send Confirmation Email To User
    await sendEmail(
      email,
     "We Received Your Message — Odd Giraffe Support",
`
<div style="background:#ffffff;padding:40px 0;font-family:Arial,sans-serif;">
  <div style="max-width:600px;margin:auto;background:#ffcc00;border-radius:18px;overflow:hidden;
              box-shadow:0 20px 40px rgba(0,0,0,0.4);color:#000;">
    
    <!-- Header -->
    <div style="text-align:center;padding:26px;background:#ffffff;border-bottom:3px solid #000;">
      <h1 style="margin:0;font-weight:900;letter-spacing:2px;">
        ODD GIRAFFE
      </h1>
      <p style="margin:6px 0 0;font-size:12px;letter-spacing:1px;">
        Customer Support
      </p>
    </div>

    <!-- Body -->
    <div style="padding:32px;">
      <h2 style="margin-top:0;font-weight:800;">
        Hello ${name},
      </h2>

      <p style="font-size:15px;line-height:1.6;">
        Thank you for reaching out to Odd Giraffe.
        We’ve received your message and it has been forwarded to our support team.
      </p>

      <p style="font-size:14px;line-height:1.6;">
        A member of our team will review your request and respond as soon as possible.
        We appreciate your patience.
      </p>

      <div style="background:#ffffff;padding:18px;border-radius:12px;
                  border:2px solid #000;margin:22px 0;font-size:14px;">
        <p style="margin:0 0 8px;"><strong>Your Message:</strong></p>
        <p style="margin:0;white-space:pre-wrap;">${message}</p>
      </div>

      <p style="margin-top:20px;font-size:14px;line-height:1.6;">
        If you have additional information that may help us resolve your request,
        feel free to reply to this email.
      </p>
    </div>

    <!-- Footer -->
    <div style="background:#000;padding:16px;text-align:center;
                font-size:12px;color:#ffffff;line-height:1.5;">
      This is an automated confirmation message.
      <br/>
      If you did not submit this request, you may safely ignore this email.
      <br/>
      © Odd Giraffe. All rights reserved.
    </div>

  </div>
</div>
`

    );

    res.json({
      message:
        "Your message has been received. We'll get back to you shortly.",
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
