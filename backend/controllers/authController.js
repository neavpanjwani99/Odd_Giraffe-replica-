const bcrypt = require("bcryptjs");
const User = require("../models/User");
const LoginActivity = require("../models/LoginActivity");
const { generateAccessToken, generateRefreshToken } = require("../utils/generateToken");
const sendEmail = require("../utils/sendEmail");
const getLocationFromIP = require("../utils/getLocation");
const crypto = require("crypto");
exports.register = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      password,
      address,
      latitude,
      longitude,
    } = req.body;

    // Basic validation
    if (!firstName || !lastName || !email || !password || !address) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    if (!passwordRegex.test(password)) {
      return res.status(400).json({
        message:
          "Password must be at least 8 characters and include uppercase, lowercase, number, and special character.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
      firstName,
      lastName,
      email,
      password: hashedPassword,
      address,
    });

    const accessToken = generateAccessToken(user._id);
    const refreshToken = generateRefreshToken(user._id);

    // Get IP properly (important if deployed later)
    const ip =
      req.headers["x-forwarded-for"]?.split(",")[0] ||
      req.socket.remoteAddress;

    const location = await getLocationFromIP(ip);
    console.log("Resolved Location:", location);


    await LoginActivity.create({
      user: user._id,
      email,
      ipAddress: ip,
      device: req.headers["user-agent"],
      location,
      gpsLocation:
        latitude && longitude
          ? { latitude, longitude }
          : undefined,
      loginType: "register",
      success: true,
    });

    await sendEmail(
      email,
      "You Just Joined Odd Giraffe",
      `
<div style="background:#ffffff;padding:40px 0;font-family:Arial,sans-serif;">
  <div style="max-width:600px;margin:auto;background:#ffcc00;border-radius:18px;overflow:hidden;box-shadow:0 20px 40px rgba(0,0,0,0.4);color:#000;">
    
    <!-- Header -->
    <div style="text-align:center;padding:28px;background:#ffffff;border-bottom:3px solid #000;">
      <h1 style="margin:0;color:#000;letter-spacing:2px;font-weight:900;">
        ODD GIRAFFE
      </h1>
      <p style="margin:6px 0 0;font-size:12px;letter-spacing:1px;">
        Stories. Knowledge. Imagination.
      </p>
    </div>

    <!-- Body -->
    <div style="padding:35px;">
      <h2 style="margin-top:0;font-weight:800;">
        Welcome, ${firstName}. Your Story Begins Here.
      </h2>
      
      <p style="color:#111;font-size:15px;line-height:1.6;">
        We’re glad to have you with us. You are now officially part of the
        Odd Giraffe reading community, a place for curious minds and meaningful stories.
      </p>

      <!-- Optional Image -->
      <div style="text-align:center;margin:25px 0;">
        <img 
          src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f"
          alt="Books"
          style="width:100%;max-width:480px;border-radius:12px;border:2px solid #000;"
        />
      </div>

      <div style="background:#ffffff;padding:18px;border-radius:12px;margin-top:22px;font-size:13px;border:2px solid #000;">
        <p><strong> Login Time:</strong> ${new Date().toLocaleString()}</p>
        <p><strong> Location:</strong> ${location.city}, ${location.country}</p>
        <p><strong> Device:</strong> ${req.headers["user-agent"]}</p>
      </div>

      <p style="margin-top:28px;font-size:15px;font-weight:600;line-height:1.6;">
        Every book holds a new perspective.  
        Every page carries a new possibility.  
        Your journey starts now.
      </p>

      <p style="color:#000;font-size:14px;margin-top:12px;font-style:italic;">
        “Not just words on paper,  
        but ideas that inspire and stories that stay.”
      </p>

      <div style="text-align:center;margin-top:35px;">
        <a href="${process.env.FRONTEND_URL}/login"
           style="background:#000;color:#ffcc00;padding:13px 34px;border-radius:40px;text-decoration:none;font-weight:bold;letter-spacing:1px;">
           ACCESS YOUR LIBRARY
        </a>
      </div>
    </div>

    <!-- Footer -->
    <div style="background:#000;padding:16px;text-align:center;font-size:12px;color:#ffffff;line-height:1.5;">
      If you did not create this account, please secure it by changing your password immediately.
      <br/>
      © Odd Giraffe. All rights reserved.
    </div>

  </div>
</div>
`
    );
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: "Strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.status(201).json({
      message: "User registered successfully",
      accessToken,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password, latitude, longitude } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      await LoginActivity.create({
        email,
        ipAddress:
          req.headers["x-forwarded-for"]?.split(",")[0] ||
          req.socket.remoteAddress,
        device: req.headers["user-agent"],
        loginType: "login",
        success: false,
      });

      return res.status(400).json({ message: "Invalid email or password" });
    }

    const accessToken = generateAccessToken(user._id);
    const refreshToken = generateRefreshToken(user._id);

    const ip =
      req.headers["x-forwarded-for"]?.split(",")[0] ||
      req.socket.remoteAddress;

    const location = await getLocationFromIP(ip);

    await LoginActivity.create({
      user: user._id,
      email,
      ipAddress: ip,
      device: req.headers["user-agent"],
      location,
      gpsLocation:
        latitude && longitude
          ? { latitude, longitude }
          : undefined,
      loginType: "login",
      success: true,
    });

    await sendEmail(
      email,
      "New Login Detected",
      `
<div style="background:#ffffff;padding:40px 0;font-family:Arial,sans-serif;">
  <div style="max-width:600px;margin:auto;background:#ffcc00;border-radius:18px;overflow:hidden;box-shadow:0 20px 40px rgba(0,0,0,0.4);color:#000;">
    
    <!-- Header -->
    <div style="text-align:center;padding:26px;background:#ffffff;border-bottom:3px solid #000;">
      <h1 style="margin:0;color:#000;letter-spacing:2px;font-weight:900;">
        ODD GIRAFFE
      </h1>
      <p style="margin:6px 0 0;font-size:12px;letter-spacing:1px;">
        Account Security Notice
      </p>
    </div>

    <!-- Body -->
    <div style="padding:32px;">
      <h2 style="margin-top:0;font-weight:800;">
        New Login Detected
      </h2>
      
      <p style="color:#111;font-size:15px;line-height:1.6;">
        We noticed a new sign-in to your Odd Giraffe account.
        If this was you, no action is required.
      </p>

      <div style="background:#ffffff;padding:18px;border-radius:12px;margin-top:22px;font-size:13px;border:2px solid #000;">
        <p><strong> Login Time:</strong> ${new Date().toLocaleString()}</p>
        <p><strong> Location:</strong> ${location.city}, ${location.country}</p>
        <p><strong> Device:</strong> ${req.headers["user-agent"]}</p>
      </div>

      <p style="margin-top:25px;font-size:14px;line-height:1.6;">
        If you do not recognize this activity, please secure your account immediately
        by resetting your password and reviewing recent activity.
      </p>

      <div style="text-align:center;margin-top:30px;">
        <a href="${process.env.FRONTEND_URL}/reset-password"
           style="background:#000;color:#ffcc00;padding:12px 30px;border-radius:40px;text-decoration:none;font-weight:bold;letter-spacing:1px;">
           SECURE MY ACCOUNT
        </a>
      </div>
    </div>

    <!-- Footer -->
    <div style="background:#000;padding:16px;text-align:center;font-size:12px;color:#ffffff;line-height:1.5;">
      This is an automated security message. Please do not reply.
      <br/>
      © Odd Giraffe. All rights reserved.
    </div>

  </div>
</div>
`
    );
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: "Strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.json({
      message: "Login successful",
      accessToken,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email: email.toLowerCase() });

    // Always return success message (security reason)
    if (!user) {
      return res.json({
        message:
          "If an account exists, we'll send you an email shortly.",
      });
    }

    // Generate token
    const resetToken = crypto.randomBytes(32).toString("hex");

    // Hash token before saving (important)
    const hashedToken = crypto
      .createHash("sha256")
      .update(resetToken)
      .digest("hex");

    user.resetPasswordToken = hashedToken;
    user.resetPasswordExpire = Date.now() + 10 * 60 * 1000; // 10 min

    await user.save();

    const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;

    await sendEmail(
      user.email,
      "Reset Your Password",
      `
<div style="background:#ffffff;padding:40px 0;font-family:Arial,sans-serif;">
  <div style="max-width:600px;margin:auto;background:#ffcc00;border-radius:18px;overflow:hidden;box-shadow:0 20px 40px rgba(0,0,0,0.4);color:#000;">
    
    <!-- Header -->
    <div style="text-align:center;padding:26px;background:#ffffff;border-bottom:3px solid #000;">
      <h1 style="margin:0;color:#000;letter-spacing:2px;font-weight:900;">
        ODD GIRAFFE
      </h1>
      <p style="margin:6px 0 0;font-size:12px;letter-spacing:1px;">
        Account Recovery Center
      </p>
    </div>

    <!-- Body -->
    <div style="padding:32px;">
      <h2 style="margin-top:0;font-weight:800;">
        Reset Your Password
      </h2>
      
      <p style="color:#111;font-size:15px;line-height:1.6;">
        We received a request to reset the password for your Odd Giraffe account.
        For your security, please use the button below to create a new password.
      </p>

      <div style="text-align:center;margin:30px 0;">
        <a href="${resetUrl}"
           style="display:inline-block;padding:14px 34px;background:#000;color:#ffcc00;text-decoration:none;border-radius:40px;font-weight:bold;letter-spacing:1px;">
           RESET MY PASSWORD
        </a>
      </div>

      <div style="background:#ffffff;padding:16px;border-radius:12px;border:2px solid #000;font-size:13px;">
        <p><strong> Link Validity:</strong> 10 minutes</p>
        <p><strong> Security Tip:</strong> Do not share this link with anyone.</p>
      </div>

      <p style="margin-top:22px;font-size:14px;line-height:1.6;">
        If you did not request a password reset, please ignore this email.
        Your account will remain secure.
      </p>
    </div>

    <!-- Footer -->
    <div style="background:#000;padding:16px;text-align:center;font-size:12px;color:#ffffff;line-height:1.5;">
      This is an automated security message. Please do not reply.
      <br/>
      © Odd Giraffe. All rights reserved.
    </div>

  </div>
</div>
`
    );

    res.json({
      message:
        "We’ve sent a secure reset link to the registered email address. Please check your inbox to continue.",
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

exports.resetPassword = async (req, res) => {
  try {
    const { token } = req.params;
    const { password } = req.body;

    const hashedToken = crypto
      .createHash("sha256")
      .update(token)
      .digest("hex");

    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpire: { $gt: Date.now() },
    });

    if (!user) {
      return res.status(400).json({ message: "Invalid or expired token" });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    user.password = hashedPassword;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;

    await user.save();
    await sendEmail(
  user.email,
  "Your Password Was Changed",
`
<div style="background:#ffffff;padding:40px 0;font-family:Arial,sans-serif;">
  <div style="max-width:600px;margin:auto;background:#ffcc00;border-radius:18px;overflow:hidden;box-shadow:0 20px 40px rgba(0,0,0,0.4);color:#000;">
    
    <!-- Header -->
    <div style="text-align:center;padding:26px;background:#ffffff;border-bottom:3px solid #000;">
      <h1 style="margin:0;color:#000;letter-spacing:2px;font-weight:900;">
        ODD GIRAFFE
      </h1>
      <p style="margin:6px 0 0;font-size:12px;letter-spacing:1px;">
        Security Confirmation
      </p>
    </div>

    <!-- Body -->
    <div style="padding:32px;">
      <h2 style="margin-top:0;font-weight:800;">
        Your Password Has Been Updated
      </h2>
      
      <p style="color:#111;font-size:15px;line-height:1.6;">
        This is a confirmation that the password for your Odd Giraffe account
        has been successfully changed.
      </p>

      <div style="background:#ffffff;padding:16px;border-radius:12px;border:2px solid #000;font-size:13px;margin-top:20px;">
        <p><strong> Change Time:</strong> ${new Date().toLocaleString()}</p>
        <p><strong> Status:</strong> Secured</p>
      </div>

      <p style="margin-top:22px;font-size:14px;line-height:1.6;">
        If you made this change, no further action is required.
        If you do not recognize this activity, please reset your password immediately
        and contact our support team.
      </p>

      <div style="text-align:center;margin-top:30px;">
        <a href="${process.env.FRONTEND_URL}/reset-password"
           style="background:#000;color:#ffcc00;padding:12px 30px;border-radius:40px;text-decoration:none;font-weight:bold;letter-spacing:1px;">
           SECURE MY ACCOUNT
        </a>
      </div>
    </div>

    <!-- Footer -->
    <div style="background:#000;padding:16px;text-align:center;font-size:12px;color:#ffffff;line-height:1.5;">
      This is an automated security notification. Please do not reply.
      <br/>
      © Odd Giraffe. All rights reserved.
    </div>

  </div>
</div>
`);

    res.json({ message: "Password reset successful" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
