// src/components/auth/OtpForm.jsx
import { useState } from "react";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";

export default function OtpForm({ onSubmit, loading }) {
  const [otp, setOtp] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (otp.trim().length === 0) return;
    onSubmit(otp);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        type="text"
        placeholder="Enter OTP"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
        className="tracking-widest text-center text-lg"
        maxLength={6}
        required
      />

      <Button type="submit" disabled={loading} className="w-full">
        {loading ? "Verifying..." : "Verify OTP"}
      </Button>
    </form>
  );
}