
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { useState } from "react";
import Dashbord from "../pages/Dashbord.jsx";
export default function Layout() {
  const [open, setOpen] = useState(true);
  return (
    <>
      <div className="h-screen flex flex-col overflow-hidden">
          
          <Navbar setOpen={setOpen} />
          <div className="flex flex-1 min-h-0">
            <Sidebar open={open}/>
            
            <main className="flex-1 min-w-0 overflow-y-auto bg-green-50 p-6">
              <Dashbord />
            </main>
          </div>
        </div>

     
    </>
  );
}
