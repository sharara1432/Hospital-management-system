import react from "react";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faBell, faUser, faMoon} from "@fortawesome/free-solid-svg-icons";
function Navbar(){
    return(
        <nav className="w-full bg-green-500 h-15 shadow-md text-center items-center flex">
             <div>
                <input type="text"
                placeholder="search hear..."
                className="w-120 px-4 ml-50 py-2 border rounded-lg outline-none
                focus:ring-2 focus:ring-green-600 focus:border-transparent"
                />
             </div>
             <div className="items-center gap-6 flex ml-5">
                <button className="text-xl">
                    <FontAwesomeIcon icon={faMoon} 
                    className="text-white"
                    />
                </button>
                 <button className="text-1xl">
                    <FontAwesomeIcon icon={faBell}
                    className="text-white"
                    />
                </button>
                 <button className="text-1xl">
                    <FontAwesomeIcon icon={faUser} 
                    className="text-white"
                    />
                </button>
             </div>
        </nav>
    );
}
export default Navbar;