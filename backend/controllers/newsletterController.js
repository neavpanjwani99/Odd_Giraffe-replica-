const Newsletter = require("../models/Newsletter");
const sendEmail = require("../utils/sendEmail");

exports.subscribeNewsletter = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email required" });
    }

    const existing = await Newsletter.findOne({
      email: email.toLowerCase(),
    });

    if (existing) {
      return res.json({
        message: "You're already subscribed.",
      });
    }

    await Newsletter.create({
      email: email.toLowerCase(),
    });

    await sendEmail(
      email,
      "You're In! Odd Giraffe Insider Access",
`
<div style="background:#ffffff;padding:40px 0;font-family:Arial,sans-serif;">
  <div style="max-width:600px;margin:auto;background:#ffcc00;border-radius:18px;overflow:hidden;box-shadow:0 20px 40px rgba(0,0,0,0.4);color:#000;">
    
    <!-- Header -->
    <div style="text-align:center;padding:28px;background:#ffffff;border-bottom:3px solid #000;">
      <h1 style="margin:0;color:#000;letter-spacing:2px;font-weight:900;">
        ODD GIRAFFE
      </h1>
      <p style="margin:6px 0 0;font-size:12px;letter-spacing:1px;">
        Insider Newsletter
      </p>
    </div>

    <!-- Hero Image -->
    <div style="text-align:center;background:#000;">
      <img 
        src="https://images.unsplash.com/photo-1512820790803-83ca734da794"
        alt="Books and Creativity"
        style="width:100%;max-height:260px;object-fit:cover;"
      />
    </div>

    <!-- Body -->
    <div style="padding:34px;">
      <h2 style="margin-top:0;font-weight:800;">
        Welcome to the Inner Circle
      </h2>
      
      <p style="color:#111;font-size:15px;line-height:1.6;">
        You’re officially subscribed to Odd Giraffe’s private newsletter.
        This is where we share new releases, exclusive offers, early access,
        and ideas that don’t make it to social media.
      </p>

      <div style="background:#ffffff;padding:18px;border-radius:12px;border:2px solid #000;margin:22px 0;font-size:14px;">
        <p style="margin:6px 0;"><strong>What You’ll Get:</strong></p>
        <p>• First access to new collections</p>
        <p>• Limited-time offers</p>
        <p>• Behind-the-scenes updates</p>
        <p>• Handpicked reading recommendations</p>
      </div>

      <p style="font-size:15px;font-weight:600;line-height:1.6;">
        No spam. No noise.  
        Only meaningful updates worth your time.
      </p>

      <div style="text-align:center;margin-top:30px;">
        <a href="${process.env.FRONTEND_URL}"
           style="background:#000;color:#ffcc00;padding:13px 34px;border-radius:40px;text-decoration:none;font-weight:bold;letter-spacing:1px;">
           EXPLORE ODD GIRAFFE
        </a>
      </div>
    </div>

    <!-- Footer -->
    <div style="background:#000;padding:16px;text-align:center;font-size:12px;color:#ffffff;line-height:1.5;">
      You’re receiving this because you subscribed to Odd Giraffe.
      <br/>
      You can unsubscribe anytime from your account settings.
      <br/>
      © Odd Giraffe. All rights reserved.
    </div>

  </div>
</div>
`
    );

    res.json({
      message:
        "You're subscribed! Check your inbox.",
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
