import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBell, faUser, faMoon, faBars } from "@fortawesome/free-solid-svg-icons";
import logo from "../assets/Hospital logo.png";
function Navbar({setOpen}) {
  
  return (
    <nav className="w-full bg-blue-500 h-15 shadow-md text-center items-center flex rounded-lg">
      <div className="flex gap-2 items-center">
        <img src={logo} alt="Hospital logo" className="w-20 h-20 ml-4" />
        <h2 className="text-2xl font-bold text-white">NEWLIFE</h2>
      </div>
      <div className="text-white ml-4">
        <button onClick={() => setOpen(prev => !prev)}>
          <FontAwesomeIcon icon={faBars} />
        </button>
      </div>
      <div>
        <input
          type="text"
          placeholder="search hear..."
          className="w-120 px-4 ml-110 py-2 border-white border rounded-lg outline-none
          focus:ring-2 focus:ring-white focus:border-transparent"
        />
      </div>
      <div className="items-center gap-6 flex ml-5">
        <button className="text-xl">
          <FontAwesomeIcon icon={faMoon} className=" text-white
           hover:text-2xl transition-transform duration-300 hover:scale-100 cursor-pointer" />
        </button>
        <button className="text-1xl">
          <FontAwesomeIcon icon={faBell} className="text-white
          hover:text-2xl transition-transform duration-300 hover:scale-100 cursor-pointer" />
        </button>
        <button className="text-1xl">
          <FontAwesomeIcon icon={faUser} className="text-white
          hover:text-2xl transition-transform duration-300 hover:scale-100 cursor-pointer" />
        </button>
      </div>
    </nav>
  );
}
export default Navbar;
