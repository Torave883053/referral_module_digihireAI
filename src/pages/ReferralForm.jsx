import { useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";

export default function ReferralForm() {
  // ✅ Get employee_id from URL
  const { employee_id } = useParams();

  const [form, setForm] = useState({
    candidate_name: "",
    candidate_email: "",
    job_id: ""
  });

  const submitReferral = async () => {
    try {
      await api.post(
        `/referral/submit?employee_id=${employee_id}`,
        form
      );
      alert("Referral submitted successfully");
    } catch (err) {
      alert(err.response?.data?.detail || "Failed to submit referral");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">

        <h2 className="text-2xl font-bold text-gray-800 text-center mb-2">
          Submit Candidate Referral
        </h2>

        <p className="text-sm text-gray-500 text-center mb-6">
          Refer a candidate for open positions
        </p>

        {/* Candidate Name */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Candidate Name
          </label>
          <input
            placeholder="Enter candidate full name"
            onChange={(e) =>
              setForm({ ...form, candidate_name: e.target.value })
            }
            className="w-full px-4 py-2 border rounded-lg"
          />
        </div>

        {/* Candidate Email */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Candidate Email
          </label>
          <input
            type="email"
            placeholder="candidate@email.com"
            onChange={(e) =>
              setForm({ ...form, candidate_email: e.target.value })
            }
            className="w-full px-4 py-2 border rounded-lg"
          />
        </div>

        {/* Job ID */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Job ID
          </label>
          <input
            placeholder="Job ID / Requisition ID"
            onChange={(e) =>
              setForm({ ...form, job_id: e.target.value })
            }
            className="w-full px-4 py-2 border rounded-lg"
          />
        </div>

        <button
          onClick={submitReferral}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg"
        >
          Submit Referral
        </button>

        <p className="text-xs text-gray-400 text-center mt-4">
          Powered by DigiHire AI
        </p>

      </div>
    </div>
  );
}
