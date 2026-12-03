import react from "react";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faBell, faUser, faMoon} from "@fortawesome/free-solid-svg-icons";
import logo from '../assets/Hospital logo.png';
function Navbar(){
    return(
        <nav className="w-full bg-green-200 h-15 shadow-md text-center items-center flex">
            <div className="flex gap-2 items-center" >
                <img src={logo}
                 alt="Hospital logo"
                 className="w-20 h-20"
                 />
                 <h2 className="text-2xl font-bold text-green-700">
                    NEWLIFE 
                 </h2>
               
            </div>
             <div>
                <input type="text"
                placeholder="search hear..."
                className="w-120 px-4 ml-120 py-2 border-green-300 border rounded-lg outline-none
                focus:ring-2 focus:ring-green-600 focus:border-transparent"
                />
             </div>
             <div className="items-center gap-6 flex ml-5">
                <button className="text-xl">
                    <FontAwesomeIcon icon={faMoon} 
                    className="text-green-700"
                    />
                </button>
                 <button className="text-1xl">
                    <FontAwesomeIcon icon={faBell}
                    className="text-green-700"
                    />
                </button>
                 <button className="text-1xl">
                    <FontAwesomeIcon icon={faUser} 
                    className="text-green-700"
                    />
                </button>
             </div>
        </nav>
    );
}
export default Navbar;