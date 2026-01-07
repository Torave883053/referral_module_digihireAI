// src/pages/EmployeeLogin.jsx
import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function EmployeeLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = async () => {
    try {
      const res = await api.post("/employee/auth/login", {
        email,
        password
      });
  
      const empId = res.data.employee_id;
  
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("employee_id", empId);
  
      // ✅ Redirect to referral page with employee id
      navigate(`/refer/${empId}`);
  
    } catch (err) {
      alert(err.response?.data?.detail || "Login failed");
    }
  };
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow w-96">
        <h2 className="text-xl font-bold text-center mb-6">
          Employee Login
        </h2>

        <input
          className="w-full border p-2 rounded mb-4"
          placeholder="Official Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="w-full border p-2 rounded mb-4"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={login}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Login
        </button>
      </div>
    </div>
  );
}
