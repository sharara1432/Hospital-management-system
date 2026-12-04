import React from "react";
import { BrowserRouter } from "react-router";
import Navbar from "./components/Navbar.jsx";
import Sidebar from "./components/Sidebar.jsx";
import Dashbord from "./pages/Dashbord.jsx";
export default function App() {
  return (
    <>
      <BrowserRouter>
        <div className="h-screen flex flex-col overflow-hidden">
          <Navbar />
          <div className="flex flex-1 min-h-0">
            <Sidebar />
            <main className="flex-1 min-w-0 overflow-y-auto bg-green-50 p-6">
              <Dashbord />
            </main>
          </div>
        </div>
      </BrowserRouter>
    </>
  );
}
