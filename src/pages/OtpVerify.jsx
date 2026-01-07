import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function OtpVerify() {
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();
  const email = localStorage.getItem("email");

  const verifyOtp = async () => {
    try {
      const res = await api.post("/referral/auth/verify-otp", {
        email,
        otp
      });

      localStorage.setItem("token", res.data.token);
      navigate("/referral");
    } catch (err) {
      alert(err.response?.data?.detail || "Invalid OTP");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">

        {/* Header */}
        <h2 className="text-2xl font-bold text-gray-800 text-center mb-2">
          Verify OTP
        </h2>
        <p className="text-sm text-gray-500 text-center mb-6">
          Enter the OTP sent to <span className="font-medium">{email}</span>
        </p>

        {/* OTP Input */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            One-Time Password
          </label>
          <input
            type="text"
            placeholder="Enter 6-digit OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="w-full px-4 py-2 text-center tracking-widest text-lg border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Verify Button */}
        <button
          onClick={verifyOtp}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition duration-200"
        >
          Verify & Continue
        </button>

        {/* Footer */}
        <p className="text-xs text-gray-400 text-center mt-4">
          Powered by DigiHire AI
        </p>

      </div>
    </div>
  );
}
