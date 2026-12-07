import react, { useState } from "react";
import React from "react";
import { NavLink } from "react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faXmark,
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
} from "@fortawesome/free-solid-svg-icons";

export default function Sidebar({ open, setOpen }) {
  const [openMenu, setOpenMenu] = useState("");
  const togleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? "" : menu);
  };
  return (
    <>
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/40 z-30 md:hidden"
        />
      )}
      <aside
        onClick={(e) => {
          if (window.innerWidth < 768 && e.target.closest("a")) setOpen(false);
        }}
        className={`${open ? "w-72 max-w-[85vw] p-4 shadow-md" : "w-0 p-0"} fixed md:static top-0 bottom-0 left-0 z-40 md:z-auto md:h-full shrink-0 overflow-y-auto overflow-x-hidden [scrollbar-gutter:stable] bg-white md:rounded-lg transition-all duration-200`}
      >
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-2xl font-bold">Main</h3>
          <button
            onClick={() => setOpen(false)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            aria-label="Close menu"
          >
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>
        <div className="flex gap-3 flex-col text-gray-500 ">
          <NavLink
            to="/"
            end
            className="hover:text-blue-400 hover:bg-gray-100 rounded-lg p-1 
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
                className="flex items-center justify-between whitespace-nowrap hover:text-blue-400 hover:bg-gray-100 rounded-lg p-1
            cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <FontAwesomeIcon icon={faHospital} />
                  Hospital Management
                </div>
                <FontAwesomeIcon icon={faChevronDown} className="shrink-0" />
              </div>
              {openMenu === "hospital" && (
                <ul className="ml-4 mt-2 space-y-1">
                  <li>
                    <NavLink
                      to="/doctors"
                      className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                    >
                      <FontAwesomeIcon icon={faUserDoctor} />
                      Doctors
                    </NavLink>
                    <NavLink
                      to="/patients"
                      className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                    >
                      <FontAwesomeIcon icon={faUsers} />
                      Patients
                    </NavLink>
                    <NavLink
                      to="/appointments"
                      className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                    >
                      <FontAwesomeIcon icon={faCalendarCheck} />
                      Appointments
                    </NavLink>
                    <NavLink
                      to="/departments"
                      className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                    >
                      <FontAwesomeIcon icon={faBuilding} />
                      Departments
                    </NavLink>
                    <NavLink
                      to="/doctorschedule"
                      className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                    >
                      <FontAwesomeIcon icon={faCalendarDays} />
                      DoctorSchedule
                    </NavLink>
                    <NavLink
                      to="/nurses"
                      className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                    >
                      <FontAwesomeIcon icon={faUserNurse} />
                      Nurses
                    </NavLink>
                  </li>
                </ul>
              )}
            </li>
            {/* Medical Services */}

            <li>
              <div
                onClick={() => togleMenu("medical")}
                className="flex items-center justify-between whitespace-nowrap hover:text-blue-400 hover:bg-gray-100 rounded-lg p-1
            cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <FontAwesomeIcon icon={faFlask} />
                  Medical Services
                </div>
                <FontAwesomeIcon icon={faChevronDown} className="shrink-0" />
              </div>
              {openMenu === "medical" && (
                <ul className="ml-4 mt-2 space-y-1">
                  <li>
                    <NavLink
                      to="/medicalrecords"
                      className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                    >
                      <FontAwesomeIcon icon={faFileMedical} />
                      MedicalRecords
                    </NavLink>
                    <NavLink
                      to="/pharmacy"
                      className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                    >
                      <FontAwesomeIcon icon={faCapsules} />
                      Pharmacy
                    </NavLink>
                    <NavLink
                      to="/laboratory"
                      className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                    >
                      <FontAwesomeIcon icon={faFlask} />
                      Laboratory
                    </NavLink>
                  </li>
                </ul>
              )}
            </li>

            {/* Hospital Resources */}

            <li>
              <div
                onClick={() => togleMenu("hospitalResourcs")}
                className="flex items-center justify-between whitespace-nowrap hover:text-blue-400 hover:bg-gray-100 rounded-lg p-1
            cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <FontAwesomeIcon icon={faHospital} />
                  Hospital Resources
                </div>
                <FontAwesomeIcon icon={faChevronDown} className="shrink-0" />
              </div>
              {openMenu === "hospitalResourcs" && (
                <ul className="ml-4 mt-2 space-y-1">
                  <li>
                    <NavLink
                      to="/bedmanagement"
                      className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                    >
                      <FontAwesomeIcon icon={faBed} />
                      BedManagement
                    </NavLink>
                    <NavLink
                      to="/wards"
                      className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                    >
                      <FontAwesomeIcon icon={faHospital} />
                      Wards
                    </NavLink>
                  </li>
                </ul>
              )}
            </li>

            {/* Human Resources */}

            <li>
              <div
                onClick={() => togleMenu("humanresources")}
                className="flex items-center justify-between whitespace-nowrap hover:text-blue-400 hover:bg-gray-100 rounded-lg p-1
            cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <FontAwesomeIcon icon={faUsers} />
                  Human Resources
                </div>
                <FontAwesomeIcon icon={faChevronDown} className="shrink-0" />
              </div>
              {openMenu === "humanresources" && (
                <ul className="ml-4 mt-2 space-y-1">
                  <li>
                    <NavLink
                      to="/users"
                      className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                    >
                      <FontAwesomeIcon icon={faUsers} />
                      Users
                    </NavLink>
                    <NavLink
                      to="/admin"
                      className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                    >
                      <FontAwesomeIcon icon={faUserShield} />
                      Admin
                    </NavLink>
                    <NavLink
                      to="/doctors"
                      className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                    >
                      <FontAwesomeIcon icon={faUserDoctor} />
                      Doctors
                    </NavLink>
                    <NavLink
                      to="/nurses"
                      className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                    >
                      <FontAwesomeIcon icon={faUserNurse} />
                      Nurses
                    </NavLink>
                    <NavLink
                      to="/receptionists"
                      className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                    >
                      <FontAwesomeIcon icon={faHeadset} />
                      Receptionists
                    </NavLink>
                  </li>
                </ul>
              )}
            </li>

            {/*Communication */}

            <li>
              <div
                onClick={() => togleMenu("Communication")}
                className="flex items-center justify-between whitespace-nowrap hover:text-blue-400 hover:bg-gray-100 rounded-lg p-1
            cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <FontAwesomeIcon icon={faCommentAlt} />
                  Communication
                </div>
                <FontAwesomeIcon icon={faChevronDown} className="shrink-0" />
              </div>
              {openMenu === "Communication" && (
                <ul className="ml-4 mt-2 space-y-1">
                  <li>
                    <NavLink
                      to="/chat"
                      className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                    >
                      <FontAwesomeIcon icon={faComment} />
                      Chat
                    </NavLink>
                    <NavLink
                      to="/email"
                      className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                    >
                      <FontAwesomeIcon icon={faEnvelope} />
                      Email
                    </NavLink>
                    <NavLink
                      to="/notifications"
                      className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                    >
                      <FontAwesomeIcon icon={faBell} />
                      Notifications
                    </NavLink>
                  </li>
                </ul>
              )}
            </li>

            {/*Finance */}

            <li>
              <div
                onClick={() => togleMenu("Finance")}
                className="flex items-center justify-between whitespace-nowrap hover:text-blue-400 hover:bg-gray-100 rounded-lg p-1
            cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <FontAwesomeIcon icon={faMoneyBill1Wave} />
                  Finance
                </div>
                <FontAwesomeIcon icon={faChevronDown} className="shrink-0" />
              </div>
              {openMenu === "Finance" && (
                <ul className="ml-4 mt-2 space-y-1">
                  <li>
                    <NavLink
                      to="/invoice"
                      className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                    >
                      <FontAwesomeIcon icon={faFileInvoice} />
                      Invoice
                    </NavLink>
                    <NavLink
                      to="/billing"
                      className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                    >
                      <FontAwesomeIcon icon={faReceipt} />
                      Billing
                    </NavLink>
                    <NavLink
                      to="/payment"
                      className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                    >
                      <FontAwesomeIcon icon={faCreditCard} />
                      Payment
                    </NavLink>
                  </li>
                </ul>
              )}
            </li>

            {/*Reports */}

            <li>
              <div
                onClick={() => togleMenu("Report")}
                className="flex items-center justify-between whitespace-nowrap hover:text-blue-400 hover:bg-gray-100 rounded-lg p-1
            cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <FontAwesomeIcon icon={faFileLines} />
                  Reports
                </div>
                <FontAwesomeIcon icon={faChevronDown} className="shrink-0" />
              </div>
              {openMenu === "Report" && (
                <ul className="ml-4 mt-2 space-y-1">
                  <li>
                    <NavLink
                      to="/reports"
                      className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                    >
                      <FontAwesomeIcon icon={faFileLines} />
                      Reports
                    </NavLink>
                    <NavLink
                      to="/account"
                      className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                    >
                      <FontAwesomeIcon icon={faUserCircle} />
                      Account
                    </NavLink>
                    <NavLink
                      to="/settings"
                      className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                    >
                      <FontAwesomeIcon icon={faGear} />
                      Settings
                    </NavLink>
                  </li>
                </ul>
              )}
            </li>
          </ul>
        </div>
      </aside>
    </>
  );
}