import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { 
  FiArrowUpRight, 
  FiHome, 
  FiUser, 
  FiSettings, 
  FiMail,
  FiStar,
  FiZap
} from "react-icons/fi";

const Navbar = () => {
  const location = useLocation();
  const [activeNav, setActiveNav] = useState(() => {
    // Set initial active nav based on current path
    const path = location.pathname;
    if (path === '/') return 'Home';
    if (path === '/about') return 'About';
    if (path === '/services') return 'Services';
    if (path === '/contact') return 'Contact';
    return 'Home';
  });

  const navItems = [
    { name: 'Home', icon: FiHome, path: '/' },
    { name: 'About', icon: FiUser, path: '/about' },
    { name: 'Services', icon: FiSettings, path: '/services' },
    { name: 'Contact', icon: FiMail, path: '/contact' }
  ];

  const handleNavClick = (navName) => {
    setActiveNav(navName);
  };

  return (
    <div>
      
      <header className="fixed top-0 left-0 right-0 z-[999] py-3 lg:py-5 md:px-10 lg:px-20">
        <div>
          {/* Top Header */}
          <div className="flex justify-between">
            <Link to="/" className="text-xl text-white flex items-center gap-2 group cursor-pointer">
              <div className="relative">
                <FiZap className="text-2xl text-[#00B8D9] group-hover:rotate-12 transition-all duration-500" />
                <div className="absolute inset-0 text-[#00B8D9] animate-pulse opacity-50">
                  <FiZap className="text-2xl" />
                </div>
              </div>
              <span className="font-bold bg-gradient-to-r from-white to-[#00B8D9] bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-500">
                Itech DigiServices
              </span>
            </Link>
            <div>
              <Link to="/contact">
                <button className="bg-[#ffffff24] text-white pl-10 pr-14 py-3 backdrop-blur-3xl rounded-full border border-[#ffffff1b] relative flex items-center shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] cursor-pointer hover:bg-[#ffffff20] hover:border-[#00B8D9] hover:shadow-[0_0_20px_rgba(0,184,217,0.3)] hover:scale-105 transition-all duration-500 group">
                  <span className="font-medium">Connect Us</span>
                  <span className="absolute right-2 p-2 rounded-full bg-[#fff] text-[#1F3C88] text-lg border border-[#00B8D9] group-hover:bg-[#00B8D9] group-hover:text-white group-hover:rotate-45 group-hover:scale-110 transition-all duration-300">
                    <FiArrowUpRight />
                  </span>
                  <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 bg-gradient-to-r from-[#00B8D920] to-[#ffffff10] transition-opacity duration-300"></div>
                </button>
              </Link>
            </div>
          </div>

          {/* Bottom Header */}
          <div className="fixed bottom-0 left-0 right-0 z-[999] py-3 lg:py-5 md:px-10 lg:px-20">
            <nav className="flex justify-center items-center">
              <ul className="flex justify-center items-center gap-2 text-white shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] bg-[#ffffff13] px-3 md:px-6 lg:px-8 rounded-full backdrop-blur-3xl border border-[#ffffff1b] py-3 lg:py-4">
                {navItems.map((item, index) => {
                  const Icon = item.icon;
                  const isActive = activeNav === item.name;
                  return (
                    <li key={item.name}>
                      <Link to={item.path}>
                        <button
                          onClick={() => handleNavClick(item.name)}
                          className={`relative flex items-center gap-2 cursor-pointer px-4 py-2 rounded-full transition-all duration-300 group ${
                            isActive 
                              ? 'bg-[#00B8D9] text-white shadow-[0_0_15px_rgba(0,184,217,0.5)]' 
                              : 'hover:bg-[#ffffff20] hover:text-[#00B8D9] hover:shadow-[0_0_10px_rgba(0,184,217,0.3)]'
                          }`}
                        >
                          <Icon className={`text-lg transition-all duration-500 ${
                            isActive 
                              ? 'scale-110' 
                              : 'group-hover:scale-110 group-hover:rotate-12'
                          }`} />
                          <span className={`font-medium transition-all duration-500 ${
                            isActive 
                              ? 'scale-105' 
                              : 'group-hover:scale-105'
                          }`}>
                            {item.name}
                          </span>
                          
                          {/* Active indicator */}
                          {isActive && (
                            <div className="absolute -top-1 left-1/2 transform -translate-x-1/2">
                              <FiStar className="text-xs text-white animate-pulse" />
                            </div>
                          )}
                          
                          {/* Hover glow effect */}
                          <div className={`absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 bg-gradient-to-r from-[#00B8D90e] to-[#ffffff10] transition-opacity duration-300 ${
                            isActive ? 'opacity-0' : ''
                          }`}></div>
                          
                          {/* Ripple effect on click */}
                          <div className="absolute inset-0 rounded-full opacity-0 group-active:opacity-100 bg-[#ffffff30] animate-ping"></div>
                        </button>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
        </div>
      </header>
    </div>
  );
};

export default Navbar;