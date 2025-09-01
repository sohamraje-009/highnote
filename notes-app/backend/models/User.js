const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  email: { type: String, unique: true, required: true },
  password: { type: String }, // for Google login, password can be null
  otp: { type: String },
});

module.exports = mongoose.model("User", userSchema);