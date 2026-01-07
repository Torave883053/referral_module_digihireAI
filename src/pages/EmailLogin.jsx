import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function EmailLogin() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState(""); // ✅ error state
  const navigate = useNavigate();

  const submitEmail = async () => {
    setError(""); // clear previous error

    try {
      const res = await api.post("/referral/auth/check-email", { email });

      localStorage.setItem("email", email);
      localStorage.setItem("company_id", res.data.company_id);

      if (res.data.next_step === "CAPTURE_EMPLOYEE_DETAILS") {
        navigate("/register");
      } else {
        // ✅ Employee already exists → redirect to login
        navigate("/login");
      }
    } catch (err) {
      // ✅ Show backend error message in red text
      setError(err.response?.data?.detail || "Something went wrong");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">

        {/* Header */}
        <h2 className="text-2xl font-bold text-gray-800 text-center mb-2">
          Employee Referral Login
        </h2>
        <p className="text-sm text-gray-500 text-center mb-6">
          Enter your official company email
        </p>

        {/* Email Input */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Official Email
          </label>
          <input
            type="email"
            placeholder="name@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Button */}
        <button
          onClick={submitEmail}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition"
        >
          Continue
        </button>

        {/* ❌ Error Message */}
        {error && (
          <p className="text-red-600 text-sm text-center mt-4">
            {error}
          </p>
        )}

        {/* Footer */}
        <p className="text-xs text-gray-400 text-center mt-4">
          Powered by DigiHire AI
        </p>
      </div>
    </div>
  );
}
