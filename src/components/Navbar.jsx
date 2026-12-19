
import { useState } from "react";
import { NavLink } from "react-router";
import profile from "../assets/profile.jpg";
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
  faBuilding,
  faCalendarDays,
  faCalendarCheck,
  faBed,
  faHeadset,
  faUserShield,
  faBell,
  faEnvelope,
  faComment,
  faCommentAlt,
  faCreditCard,
  faReceipt,
  faFileInvoice,
  faMoneyBill1Wave,
  faGear,
  faUserCircle,
  faFileLines,
  faDroplet,
} from "@fortawesome/free-solid-svg-icons";

export default function Sidebar({ open, setOpen }) {
  const [openMenu, setOpenMenu] = useState("");

  const toggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? "" : menu);
  };

  const linkClass =
    "hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-2 whitespace-nowrap";

  return (
    <aside
      className={`${
        open ? "w-64 p-4" : "w-0 p-0"
      } shrink-0 h-full overflow-y-auto overflow-x-hidden bg-white shadow-md rounded-lg flex flex-col transition-all duration-300`}
    >
      <h3 className="text-2xl font-bold mb-5">Main</h3>

      <div className="flex flex-col gap-3 text-gray-500">

        <NavLink to="/" end className={linkClass}>
          <FontAwesomeIcon icon={faGauge} />
          Dashboard
        </NavLink>

        <ul className="space-y-2">

          {/* Hospital Management */}
          <li>
            <div
              onClick={() => toggleMenu("hospital")}
              className="flex items-center justify-between cursor-pointer hover:text-blue-400 hover:bg-gray-100 rounded-lg p-2"
            >
              <span className="flex items-center gap-4 whitespace-nowrap">
                <FontAwesomeIcon icon={faHospital} />
                Hospital Management
              </span>
              <FontAwesomeIcon icon={faChevronDown} />
            </div>

            {openMenu === "hospital" && (
              <ul className="mt-2 space-y-1">
                <li>
                  <NavLink to="/doctors" className={linkClass}>
                    <FontAwesomeIcon icon={faUserDoctor} /> Doctors
                  </NavLink>
                  <NavLink to="/patients" className={linkClass}>
                    <FontAwesomeIcon icon={faUsers} /> Patients
                  </NavLink>
                  <NavLink to="/appointments" className={linkClass}>
                    <FontAwesomeIcon icon={faCalendarCheck} /> Appointments
                  </NavLink>
                  <NavLink to="/departments" className={linkClass}>
                    <FontAwesomeIcon icon={faBuilding} /> Departments
                  </NavLink>
                  <NavLink to="/doctorschedule" className={linkClass}>
                    <FontAwesomeIcon icon={faCalendarDays} /> Doctor Schedule
                  </NavLink>
                  <NavLink to="/nurses" className={linkClass}>
                    <FontAwesomeIcon icon={faUserNurse} /> Nurses
                  </NavLink>
                </li>
              </ul>
            )}
          </li>

          {/* Medical Services */}
          <li>
            <div
              onClick={() => toggleMenu("medical")}
              className="flex items-center justify-between cursor-pointer hover:text-blue-400 hover:bg-gray-100 rounded-lg p-2"
            >
              <span className="flex items-center gap-4">
                <FontAwesomeIcon icon={faFlask} />
                Medical Services
              </span>
              <FontAwesomeIcon icon={faChevronDown} />
            </div>

            {openMenu === "medical" && (
              <ul className="mt-2 space-y-1">
                <li>
                  <NavLink to="/medicalrecords" className={linkClass}>
                    <FontAwesomeIcon icon={faFileMedical} /> Medical Records
                  </NavLink>
                  <NavLink to="/pharmacy" className={linkClass}>
                    <FontAwesomeIcon icon={faCapsules} /> Pharmacy
                  </NavLink>
                  <NavLink to="/laboratory" className={linkClass}>
                    <FontAwesomeIcon icon={faFlask} /> Laboratory
                  </NavLink>
                  <NavLink to="/bloodbank" className={linkClass}>
                    <FontAwesomeIcon icon={faDroplet} /> Blood Bank
                  </NavLink>
                </li>
              </ul>
            )}
          </li>

          {/* Hospital Resources */}
          <li>
            <div
              onClick={() => toggleMenu("hospitalResources")}
              className="flex items-center justify-between cursor-pointer hover:text-blue-400 hover:bg-gray-100 rounded-lg p-2"
            >
              <span className="flex items-center gap-4">
                <FontAwesomeIcon icon={faHospital} />
                Hospital Resources
              </span>
              <FontAwesomeIcon icon={faChevronDown} />
            </div>

            {openMenu === "hospitalResources" && (
              <ul className="mt-2 space-y-1">
                <li>
                  <NavLink to="/bedmanagement" className={linkClass}>
                    <FontAwesomeIcon icon={faBed} /> Bed Management
                  </NavLink>
                  <NavLink to="/wards" className={linkClass}>
                    <FontAwesomeIcon icon={faHospital} /> Wards
                  </NavLink>
                </li>
              </ul>
            )}
          </li>

          {/* Human Resources */}
          <li>
            <div
              onClick={() => toggleMenu("humanresources")}
              className="flex items-center justify-between cursor-pointer hover:text-blue-400 hover:bg-gray-100 rounded-lg p-2"
            >
              <span className="flex items-center gap-4">
                <FontAwesomeIcon icon={faUsers} />
                Human Resources
              </span>
              <FontAwesomeIcon icon={faChevronDown} />
            </div>

            {openMenu === "humanresources" && (
              <ul className="mt-2 space-y-1">
                <li>
                  <NavLink to="/users" className={linkClass}>
                    <FontAwesomeIcon icon={faUsers} /> Users
                  </NavLink>
                  <NavLink to="/admin" className={linkClass}>
                    <FontAwesomeIcon icon={faUserShield} /> Admin
                  </NavLink>
                  <NavLink to="/doctors" className={linkClass}>
                    <FontAwesomeIcon icon={faUserDoctor} /> Doctors
                  </NavLink>
                  <NavLink to="/nurses" className={linkClass}>
                    <FontAwesomeIcon icon={faUserNurse} /> Nurses
                  </NavLink>
                  <NavLink to="/receptionists" className={linkClass}>
                    <FontAwesomeIcon icon={faHeadset} /> Receptionists
                  </NavLink>
                </li>
              </ul>
            )}
          </li>

          {/* Communication */}
          <li>
            <div
              onClick={() => toggleMenu("Communication")}
              className="flex items-center justify-between cursor-pointer hover:text-blue-400 hover:bg-gray-100 rounded-lg p-2"
            >
              <span className="flex items-center gap-4">
                <FontAwesomeIcon icon={faCommentAlt} />
                Communication
              </span>
              <FontAwesomeIcon icon={faChevronDown} />
            </div>

            {openMenu === "Communication" && (
              <ul className="mt-2 space-y-1">
                <li>
                  <NavLink to="/chat" className={linkClass}>
                    <FontAwesomeIcon icon={faComment} /> Chat
                  </NavLink>
                  <NavLink to="/email" className={linkClass}>
                    <FontAwesomeIcon icon={faEnvelope} /> Email
                  </NavLink>
                  <NavLink to="/notifications" className={linkClass}>
                    <FontAwesomeIcon icon={faBell} /> Notifications
                  </NavLink>
                </li>
              </ul>
            )}
          </li>

          {/* Finance */}
          <li>
            <div
              onClick={() => toggleMenu("Finance")}
              className="flex items-center justify-between cursor-pointer hover:text-blue-400 hover:bg-gray-100 rounded-lg p-2"
            >
              <span className="flex items-center gap-4">
                <FontAwesomeIcon icon={faMoneyBill1Wave} />
                Finance
              </span>
              <FontAwesomeIcon icon={faChevronDown} />
            </div>

            {openMenu === "Finance" && (
              <ul className="mt-2 space-y-1">
                <li>
                  <NavLink to="/invoice" className={linkClass}>
                    <FontAwesomeIcon icon={faFileInvoice} /> Invoice
                  </NavLink>
                  <NavLink to="/billing" className={linkClass}>
                    <FontAwesomeIcon icon={faReceipt} /> Billing
                  </NavLink>
                  <NavLink to="/payment" className={linkClass}>
                    <FontAwesomeIcon icon={faCreditCard} /> Payment
                  </NavLink>
                </li>
              </ul>
            )}
          </li>

          {/* Reports */}
          <li>
            <div
              onClick={() => toggleMenu("Report")}
              className="flex items-center justify-between cursor-pointer hover:text-blue-400 hover:bg-gray-100 rounded-lg p-2"
            >
              <span className="flex items-center gap-4">
                <FontAwesomeIcon icon={faFileLines} />
                Reports
              </span>
              <FontAwesomeIcon icon={faChevronDown} />
            </div>

            {openMenu === "Report" && (
              <ul className="mt-2 space-y-1">
                <li>
                  <NavLink to="/reports" className={linkClass}>
                    <FontAwesomeIcon icon={faFileLines} /> Reports
                  </NavLink>
                  <NavLink to="/account" className={linkClass}>
                    <FontAwesomeIcon icon={faUserCircle} /> Account
                  </NavLink>
                  <NavLink to="/settings" className={linkClass}>
                    <FontAwesomeIcon icon={faGear} /> Settings
                  </NavLink>
                </li>
              </ul>
            )}
          </li>

        </ul>
      </div>

      {/* User Profile */}
      <div className="mt-auto border-t p-3">
        <div className="flex items-center rounded-lg p-2 justify-between bg-gray-100 w-full gap-2">
          <img
            src={profile}
            alt="profile"
            className="w-10 h-10 rounded-full object-cover shrink-0"
          />

          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-sm whitespace-nowrap">
              Sharara Naderi
            </h3>
            <h4 className="text-gray-400 text-sm">Admin</h4>
          </div>

          <FontAwesomeIcon
            icon={faChevronDown}
            className="text-gray-400 text-sm cursor-pointer shrink-0"
          />
        </div>
      </div>
    </aside>
  );
}
