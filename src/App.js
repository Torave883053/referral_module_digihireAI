import { BrowserRouter, Routes, Route } from "react-router-dom";
import EmailLogin from "./pages/EmailLogin";
import EmployeeRegister from "./pages/EmployeeRegister";
import OtpVerify from "./pages/OtpVerify";
import ReferralForm from "./pages/ReferralForm";
import EmployeeLogin from "./pages/EmployeeLogin";
import ReferralDashboard from "./pages/ReferralDashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<EmailLogin />} />
        <Route path="/register" element={<EmployeeRegister />} />
        <Route path="/refer/:empId" element={<ReferralForm />} />
        <Route path="/login" element={<EmployeeLogin />} />
        <Route path="/dashboard" element={<ReferralDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
