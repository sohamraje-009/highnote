import { useState } from "react";
import API from "../utils/api";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1);
  const navigate = useNavigate();

  const sendOtp = async () => {
    await API.post("/auth/send-otp", { email });
    setStep(2);
  };

  const verifyOtp = async () => {
    const { data } = await API.post("/auth/verify-otp", { email, otp });
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));
    navigate("/notes");
  };

  return (
    <div className="flex flex-col items-center mt-20">
      {step === 1 ? (
        <>
          <input type="email" placeholder="Email" className="border p-2" value={email} onChange={(e) => setEmail(e.target.value)} />
          <button className="bg-blue-500 text-white p-2 mt-2" onClick={sendOtp}>Send OTP</button>
        </>
      ) : (
        <>
          <input type="text" placeholder="Enter OTP" className="border p-2" value={otp} onChange={(e) => setOtp(e.target.value)} />
          <button className="bg-green-500 text-white p-2 mt-2" onClick={verifyOtp}>Verify OTP</button>
        </>
      )}
    </div>
  );
}