import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navigationbar from "./components/Navigationbar";
import Slider from "./components/Slider";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Education from "./ourwork/Education";
import Health from "./ourwork/Health";
import Disaster from "./ourwork/Disaster";
import Women from "./ourwork/Women";
import Shiksha from "./campaigns/Shiksha";
import SheCanFly from "./campaigns/SheCanFly";
import DisasterResponse from "./campaigns/DisasterResponse";
import HealthCannotWait from "./campaigns/HealthCannotWait";
import DonateNow from "./components/DonateNow";
import Login from "./components/Login";
import SignUp from "./components/SignUp";
import VolunteerForm from "./components/VolunteerForm";
import AdminDashboard from "./components/AdminDashboard";

function App() {
  const location = useLocation();
  const isLoginPage = location.pathname === "/login";

  return (
    <>
      {!isLoginPage && <Navigationbar />}

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Slider />
              <About />
              <Contact />
              <Footer />
            </>
          }
        />

        <Route path="/education" element={<Education />} />
        <Route path="/health" element={<Health />} />
        <Route path="/disaster" element={<Disaster />} />
        <Route path="/women" element={<Women />} />
        <Route path="/shiksha" element={<Shiksha />} />
        <Route path="/SheCanFly" element={<SheCanFly />} />
        <Route path="/DisasterResponse" element={<DisasterResponse />} />
        <Route path="/healthcannotwait" element={<HealthCannotWait />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/donate" element={<DonateNow />} />
        <Route path="/volunteer-form" element={<VolunteerForm />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
      </Routes>
    </>
  );
}

export default App;
