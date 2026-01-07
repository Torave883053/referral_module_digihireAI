// src/pages/ReferralDashboard.jsx
import { useEffect, useState } from "react";
import api from "../api/axios";

export default function ReferralDashboard() {
  const [referrals, setReferrals] = useState([]);
  const employee_id = localStorage.getItem("employee_id");

  useEffect(() => {
    fetchReferrals();
  }, []);

  const fetchReferrals = async () => {
    try {
      const res = await api.get(
        `/referral/my-referrals/${employee_id}`
      );
      setReferrals(res.data);
    } catch (err) {
      alert("Failed to load referrals");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto bg-white rounded-xl shadow p-6">

        <h2 className="text-2xl font-bold mb-6 text-gray-800">
          My Referred Candidates
        </h2>

        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-3 border">Candidate Name</th>
              <th className="p-3 border">Email</th>
              <th className="p-3 border">Job ID</th>
              <th className="p-3 border"> Status</th>
            </tr>
          </thead>

          <tbody>
            {referrals.length === 0 && (
              <tr>
                <td colSpan="4" className="p-4 text-center text-gray-500">
                  No referrals yet
                </td>
              </tr>
            )}

            {referrals.map((r) => (
              <tr key={r.id} className="hover:bg-gray-50">
                <td className="p-3 border">{r.candidate_name}</td>
                <td className="p-3 border">{r.candidate_email}</td>
                <td className="p-3 border">{r.job_id}</td>
                <td className="p-3 border">
                  {(r.status)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  );
}
