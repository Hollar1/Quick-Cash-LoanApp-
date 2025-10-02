import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/home/Home";
import Login from "./pages/login/Login";
import SignUp from "./pages/signUp/SignUp";
import ForgotPassEmail from "./pages/forgotPassEmail/ForgotPassEmail";
import SignUpOTP from "./pages/signUpOTP/SignUpOTP";
import CreateNewPass from "./pages/createNewPass/CreateNewPass";
import Collateral from "./pages/collateral/Collateral";
import ScrollToTop from "./utilities/ScrollToTop";
import LoanForm from "./pages/loanForm/LoanForm";
import Profile from "./pages/profile/Profile";
import Homepage from "./ADMIN/homePage/Homepage";
import Applications from "../src/ADMIN/applications/Applications";
import Application from "./ADMIN/application/Application";
import Guarantors from "./pages/guarantors/Guarantors";
import LoanSummary from "./pages/loanSummary/LoanSummary";

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/sign-up" element={<SignUp />} />
        <Route path="/sign-up-otp" element={<SignUpOTP />} />
        <Route path="/forgot-pass-email" element={<ForgotPassEmail />} />
        <Route path="/create-new-pass" element={<CreateNewPass />} />
        <Route path="/collateral" element={<Collateral />} />
        <Route path="/loan-form" element={<LoanForm />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/loan-summary" element={<LoanSummary />} />
        <Route path="/guarantors" element={<Guarantors />} />

        {/* ADMIN */}
        <Route path="/home-page" element={<Homepage />} />
        <Route path="/applications" element={<Applications />} />
        <Route path="/application" element={<Application />} />
      </Routes>
    </Router>
  );
}

export default App;
