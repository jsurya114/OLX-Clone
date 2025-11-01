import React, { useContext } from 'react';
import { useNavigate } from "react-router-dom";
import { AuthContext } from '../../shared/FirebaseContext';
import { signOut } from 'firebase/auth';
import { auth } from '../../firebase/config';
import OlxLogo from "../../assets/OlxLogo";
import Search from "../../assets/Search";
import Arrow from "../../assets/Arrow";
import SellButton from "../../assets/SellButton";
import SellButtonPlus from "../../assets/SellButtonPlus";
import './Header.css';

const Header = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await signOut(auth);
            console.log("User signed out");
            navigate("/login");
        } catch (error) {
            console.error("Error signing out", error.message);
        }
    };

    const handleSell = () => {
        if (user) {
            navigate('/create');
        } else {
            navigate('/login');
        }
    };

    return (
        <div className="fixed top-0 left-0 w-full bg-gray-100 p-2.5 z-[999]">
            <div className="w-full flex flex-wrap justify-center items-center gap-2 sm:gap-3 lg:gap-4 xl:justify-evenly">
                
                {/* Brand Logo */}
                <div className="flex-shrink-0">
                    <OlxLogo />
                </div>

                {/* Place Search - Hidden on mobile */}
                <div className="hidden md:flex w-40 lg:w-64 h-12 items-center px-2 border-2 border-[#002f34] rounded bg-white">
                    <Search />
                    <input 
                        type="text" 
                        placeholder="Search City or Location"
                        className="border-0 outline-0 flex-1 px-1 text-sm"
                    />
                    <Arrow />
                </div>

                {/* Product Search - Hidden on mobile */}
                <div className="hidden md:flex w-64 lg:w-[35em] h-12 border-2 border-[#002f34] rounded bg-white items-center justify-between">
                    <div className="w-full h-full flex">
                        <input 
                            type="text" 
                            placeholder="Find Cars, Mobiles and More..."
                            className="border-0 outline-0 w-full px-2 text-sm"
                        />
                    </div>
                    <div className="min-w-[48px] h-12 relative flex cursor-pointer bg-[#002f34] rounded-r">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                            <Search color="#ffffff" />
                        </div>
                    </div>
                </div>

                {/* Language Select */}
                <select className="border-0 bg-transparent font-bold text-sm px-2 py-1">
                    <option>English</option>
                    <option>हिंदी</option>
                    <option>മലയാളം</option>
                </select>

                {/* Login/User Info */}
                <div className="text-center p-0 bg-[#f9f9f9] m-0 flex-shrink-0">
                    {user ? (
                        <div className="user-info">
                            <h7 className="text-sm lg:text-base font-bold text-[#333]">{user.displayName}</h7>
                        </div>
                    ) : (
                        <button 
                            className="bg-gray-800 text-white px-3 py-2 rounded text-sm hover:bg-gray-700"
                            onClick={() => navigate("/login")}
                        >
                            Login Page
                        </button>
                    )}
                </div>

                {/* Logout Button */}
                {user && (
                    <button 
                        className="bg-gray-800 text-white px-3 py-2 rounded text-sm hover:bg-gray-700"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>
                )}

                {/* Sell Menu - Hidden on mobile */}
                <div 
                    className="hidden md:block relative cursor-pointer sellMenu"
                    onClick={handleSell}
                >
                    <SellButton />
                    <div className="sellMenuContent flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-sm font-bold tracking-wide text-[#051719]">
                        <SellButtonPlus />
                        <span className="ml-1.5">SELL</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Header;