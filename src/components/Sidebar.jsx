import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGauge,
  faUserDoctor,
  faUsers,
  faUserNurse,
  faHospital,
  faChevronDown,
  faFlask,
  faFileMedical,
  faCapsules,
} from "@fortawesome/free-solid-svg-icons";

export default function Sidebar() {
  const [openMenu, setOpenMenu] = useState("");
  const togleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? "" : menu);
  };
  return (
    <aside className="w-64 shrink-0 h-full overflow-y-auto bg-green-100 shadow-md p-4">
      <h3 className="text-2xl font-bold mb-5">Main</h3>
      <div className="flex gap-3 flex-col text-gray-500 ">
        <NavLink
          to="/"
          end
          className="hover:text-green-700 hover:bg-green-50 rounded-lg p-1 
          cursor-pointer gap-3 flex items-center"
        >
          <FontAwesomeIcon icon={faGauge} />
          Dashboard
        </NavLink>
        {/*Hospital Menagement */}
        <ul className="space-y-2">
          <li>
            <div
              onClick={() => togleMenu("hospital")}
              className="flex items-center hover:text-green-700 hover:bg-green-50 rounded-lg p-1
            cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <FontAwesomeIcon icon={faHospital} />
                Hospital Menagement
              </div>
              <FontAwesomeIcon icon={faChevronDown} />
            </div>
            {openMenu === "hospital" && (
              <ul className="ml-4 mt-2 space-y-1">
                <li>
                  <NavLink
                    to="/doctors"
                    className="hover:text-green-700 flex gap-2 rounded-lg hover:bg-green-50 p-1"
                  >
                    <FontAwesomeIcon icon={faUserDoctor} />
                    Doctors
                  </NavLink>
                  <NavLink
                    to="/patients"
                    className="hover:text-green-700 flex gap-2 rounded-lg hover:bg-green-50 p-1"
                  >
                    <FontAwesomeIcon icon={faUsers} />
                    Patients
                  </NavLink>
                  <NavLink
                    to="/appointments"
                    className="hover:text-green-700 flex gap-2 rounded-lg hover:bg-green-50 p-1"
                  >
                    <FontAwesomeIcon icon={faUserNurse} />
                    Appointments
                  </NavLink>
                </li>
              </ul>
            )}
          </li>
           {/* Medical Services */}

             <li>
            <div
              onClick={() => togleMenu("medical")}
              className="flex items-center hover:text-green-700 hover:bg-green-50 rounded-lg p-1
            cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <FontAwesomeIcon icon={faFlask} />
                Medical Services
              </div>
              <FontAwesomeIcon icon={faChevronDown} />
            </div>
            {openMenu === "medical" && (
              <ul className="ml-4 mt-2 space-y-1">
                <li>
                  <NavLink
                    to="/medicalrecords"
                    className="hover:text-green-700 flex gap-2 rounded-lg hover:bg-green-50 p-1"
                  >
                    <FontAwesomeIcon icon={faFileMedical} />
                    MedicalRecords
                  </NavLink>
                  <NavLink
                    to="/pharmacy"
                    className="hover:text-green-700 flex gap-2 rounded-lg hover:bg-green-50 p-1"
                  >
                    <FontAwesomeIcon icon={faCapsules} />
                    Pharmacy
                  </NavLink>
                  <NavLink
                    to="/laboratory"
                    className="hover:text-green-700 flex gap-2 rounded-lg hover:bg-green-50 p-1"
                  >
                    <FontAwesomeIcon icon={faFlask} />
                    Laboratory
                  </NavLink>
                </li>
              </ul>
            )}
          </li>
          
        </ul>
      </div>
    </aside>
  );
}
