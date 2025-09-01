const User = require("../models/User");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

// Fake OTP for demo
let currentOtp = "123456";

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "1h" });
};

exports.sendOtp = async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ message: "Email required" });
  currentOtp = "123456"; // Normally generate + send with nodemailer
  res.json({ message: "OTP sent to email", otp: currentOtp });
};

exports.verifyOtp = async (req, res) => {
  const { email, otp } = req.body;
  if (otp !== currentOtp) return res.status(400).json({ message: "Invalid OTP" });

  let user = await User.findOne({ email });
  if (!user) user = await User.create({ email });

  res.json({ token: generateToken(user._id), user });
};