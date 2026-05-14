const Review = require("../models/Review");
const sendEmail = require("../utils/sendEmail");

exports.createReview = async (req, res) => {
  try {
    const { productId, rating, comment, name, email } = req.body;

    if (!productId || !rating || !comment || !name || !email) {
      return res.status(400).json({ message: "All fields required" });
    }

    const review = await Review.create({
      productId,
      rating,
      comment,
      name,
      email,
    });

    // Email to user
    await sendEmail(
      email,
    "We Received Your Review — Odd Giraffe",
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
        THANK YOU FOR YOUR REVIEW
      </h2>
    </div>

    <!-- Body -->
    <div style="padding:25px;color:#222;font-size:14px;line-height:1.6;">

      <p>
        Hello ${name},
      </p>

      <p>
        Thank you for taking the time to share your feedback with Odd Giraffe.
        Your review has been successfully recorded.
      </p>

      <p>
        <strong>Your Rating:</strong><br>
        ${"★".repeat(rating)}${"☆".repeat(5 - rating)} (${rating}/5)
      </p>

      <p style="margin-top:20px;">
        Customer feedback helps us improve our products and services.
        We truly appreciate your contribution.
      </p>

      <div style="margin-top:25px;
                  padding:14px;
                  background:#f9fafb;
                  border:1px solid #e5e7eb;
                  border-radius:8px;
                  font-size:13px;
                  color:#555;">
        If you have any additional feedback, feel free to reply to this email.
      </div>

    </div>

    <!-- Footer -->
    <div style="background:#fafafa;
                padding:15px;
                text-align:center;
                font-size:12px;
                color:#777;">
      Odd Giraffe • Customer Experience Team
    </div>

  </div>

</div>
`
    );

    // Email to admin
    await sendEmail(
      process.env.EMAIL_USER,
      "New Review Submitted — Odd Giraffe",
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
        NEW CUSTOMER REVIEW
      </h2>
    </div>

    <!-- Body -->
    <div style="padding:25px;color:#222;font-size:14px;line-height:1.6;">

      <p>
        <strong>Submitted At:</strong><br>
        ${new Date().toLocaleString()}
      </p>

      <hr style="border:none;border-top:1px solid #eee;margin:20px 0;">

      <p>
        <strong>Customer Name:</strong><br>
        ${name}
      </p>

      <p>
        <strong>Rating:</strong><br>
        ${"★".repeat(rating)}${"☆".repeat(5 - rating)} (${rating}/5)
      </p>

      <p>
        <strong>Review Comment:</strong>
      </p>

      <div style="background:#f4f6f8;
                  padding:15px;
                  border-left:4px solid #ffcc00;
                  border-radius:6px;
                  margin-top:8px;
                  white-space:pre-wrap;">
        ${comment}
      </div>

      <div style="margin-top:25px;
                  padding:14px;
                  background:#fff8e1;
                  border:1px solid #ffe08a;
                  border-radius:8px;
                  font-size:13px;
                  color:#444;">
        Action Required: Review and moderate this feedback if necessary.
      </div>

    </div>

    <!-- Footer -->
    <div style="background:#fafafa;
                padding:15px;
                text-align:center;
                font-size:12px;
                color:#777;">
      Odd Giraffe • Review Management System
    </div>

  </div>

</div>
`
    );

    res.status(201).json(review);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getReviews = async (req, res) => {
  try {
    const { productId } = req.params;

    const reviews = await Review.find({ productId }).sort({
      createdAt: -1,
    });

    res.json(reviews);

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
exports.getAllReviews = async (req, res) => {
  try {
    const reviews = await Review.find().sort({
      createdAt: -1,
    });

    res.json(reviews);

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
