import React from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import Layout from "./components/Layout.jsx";
import Dashboard from "./pages/Dashbord.jsx";
import Doctors from "./pages/Doctors/Doctors.jsx";
import Chat from "./pages/Chat";
import Email from "./pages/Email";
import MedicalRecords from "./pages/MedicalRecords";
import Pharmacy from "./pages/Pharmacy";
import Laboratory from "./pages/Laboratory";
import BloodBank from "./pages/BloodBank";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/email" element={<Email />} />
          <Route path="/medicalrecords" element={<MedicalRecords />} />
          <Route path="/pharmacy" element={<Pharmacy />} />
          <Route path="/laboratory" element={<Laboratory />} />
          <Route path="/bloodbank" element={<BloodBank />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}