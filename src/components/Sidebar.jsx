import React from "react";
import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGauge,
  faUserDoctor,
  faUsers,
  faUserNurse,
} from "@fortawesome/free-solid-svg-icons";
export default function Sidebar() {
  return (
    <aside className="w-64 shrink-0 h-full overflow-y-auto bg-green-100 shadow-md p-4">
      <h3 className="text-2xl font-bold mb-5">Main</h3>
      <div className="flex gap-3 flex-col text-gray-500 ">
        <NavLink to="/" end className="hover:text-green-600">
          <FontAwesomeIcon icon={faGauge} />
          Dashboard
        </NavLink>
        <NavLink to="/doctors" className="hover:text-green-600">
          <FontAwesomeIcon icon={faUserDoctor} />
          Doctors
        </NavLink>
        <NavLink to="/patients" className="hover:text-green-600">
          <FontAwesomeIcon icon={faUsers} />
          Patients
        </NavLink>
        <NavLink to="/appointments" className="hover:text-green-600">
          <FontAwesomeIcon icon={faUserNurse} />
          Appointments
        </NavLink>
      </div>
    </aside>
  );
}
