import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function EmployeeRegister() {
  const email = localStorage.getItem("email");
  const company_id = localStorage.getItem("company_id");
  const navigate = useNavigate();

  const [form, setForm] = useState({
    full_name: "",
    employee_id: "",
    department: "",
    password: "",
    confirm_password: "",
  });

  const [error, setError] = useState("");

  // ✅ Regex rules
  const employeeIdRegex = /^[a-zA-Z0-9]+$/;
  const passwordRegex =
    /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/;

  const submit = async () => {
    setError("");

    // 🔴 Required field validation
    if (
      !form.full_name ||
      !form.employee_id ||
      !form.department ||
      !form.password ||
      !form.confirm_password
    ) {
      setError("All fields are mandatory.");
      return;
    }

    // 🔒 Employee ID validation
    if (!employeeIdRegex.test(form.employee_id)) {
      setError("Employee ID must be alphanumeric (letters and numbers only).");
      return;
    }

    // 🔒 Password validation
    if (!passwordRegex.test(form.password)) {
      setError(
        "Password must be at least 8 characters and include a letter, a number, and a special character."
      );
      return;
    }

    // 🔒 Confirm password check
    if (form.password !== form.confirm_password) {
      setError("Password and Confirm Password do not match.");
      return;
    }

    try {
      const res = await api.post("/referral/auth/register", {
        email,
        domain: email.split("@")[1],
        company_id,
        full_name: form.full_name,
        employee_id: form.employee_id,
        department: form.department,
        password: form.password,
      });

      alert(res.data.message);
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.detail || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">

        {/* Header */}
        <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">
          Employee Registration
        </h2>

        {/* Email */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Official Email <span className="text-red-500">*</span>
          </label>
          <input
            value={email || ""}
            disabled
            className="w-full px-4 py-2 border rounded-lg bg-gray-100 text-gray-600"
          />
        </div>

        {/* Full Name */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            onChange={(e) =>
              setForm({ ...form, full_name: e.target.value })
            }
            className="w-full px-4 py-2 border rounded-lg"
          />
        </div>

        {/* Employee ID */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Employee ID <span className="text-red-500">*</span>
          </label>
          <input
            onChange={(e) =>
              setForm({ ...form, employee_id: e.target.value })
            }
            className="w-full px-4 py-2 border rounded-lg"
            
          />
        </div>

        {/* Department */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Department <span className="text-red-500">*</span>
          </label>
          <input
            onChange={(e) =>
              setForm({ ...form, department: e.target.value })
            }
            className="w-full px-4 py-2 border rounded-lg"
          />
        </div>

        {/* Password */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Password <span className="text-red-500">*</span>
          </label>
          <input
            type="password"
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
            className="w-full px-4 py-2 border rounded-lg"
            
          />
        </div>

        {/* Confirm Password */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Confirm Password <span className="text-red-500">*</span>
          </label>
          <input
            type="password"
            onChange={(e) =>
              setForm({ ...form, confirm_password: e.target.value })
            }
            className="w-full px-4 py-2 border rounded-lg"
          />
        </div>

        {/* ❌ Error Message (NOT inside inputs) */}
        {error && (
          <p className="text-red-600 text-sm text-center mb-4">
            {error}
          </p>
        )}

        {/* Submit */}
        <button
          onClick={submit}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition"
        >
          Register
        </button>

        {/* Footer */}
        <p className="text-xs text-gray-400 text-center mt-4">
          Powered by DigiHire AI
        </p>
      </div>
    </div>
  );
}
