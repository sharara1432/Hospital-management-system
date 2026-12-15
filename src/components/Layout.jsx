import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { useState } from "react";
import { Routes, Route } from "react-router";
import Dashbord from "../pages/Dashbord.jsx";
import Doctors from "../pages/Doctors/Doctors.jsx";

export default function Layout() {
  const [open, setOpen] = useState(true);
  return (
    <>
      <div className="h-screen flex flex-col overflow-hidden">
        <Navbar setOpen={setOpen} />
        <div className="flex flex-1 min-h-0">
          <Sidebar open={open} setOpen={setOpen} />

          {/* Keep your own background class here if it was different */}
          <main className="flex-1 min-w-0 overflow-y-auto bg-gray-50 p-6">
            <Routes>
              <Route path="/doctors" element={<Doctors />} />
              <Route path="*" element={<Dashbord />} />
            </Routes>
          </main>
        </div>
      </div>
    </>
  );
}