import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { 
  FiArrowUpRight, 
  FiHome, 
  FiUser, 
  FiSettings, 
  FiMail,
  FiZap,
  FiMenu,
  FiX
} from "react-icons/fi";
import { gsap } from "gsap";

const Navbar = () => {
  const location = useLocation();
  const [activeNav, setActiveNav] = useState(() => {
    const path = location.pathname;
    if (path === '/') return 'Home';
    if (path === '/about') return 'About';
    if (path === '/services') return 'Services';
    if (path === '/contact') return 'Contact';
    return 'Home';
  });

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef(null);
  const mobileMenuItemsRef = useRef([]);
  const overlayRef = useRef(null);

  // Bottom nav references
  const bottomNavRef = useRef(null);
  const lastScrollY = useRef(0);
  const isScrolling = useRef(false);

  // Optimized scroll handler with throttling
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const currentScroll = window.scrollY;

          if (Math.abs(currentScroll - lastScrollY.current) > 10) {
            if (currentScroll > lastScrollY.current && currentScroll > 100) {
              // Scrolling down → hide bottom nav
              gsap.to(bottomNavRef.current, { 
                y: 100, 
                opacity: 0, 
                duration: 0.3, 
                ease: "power2.out" 
              });
            } else {
              // Scrolling up → show bottom nav
              gsap.to(bottomNavRef.current, { 
                y: 0, 
                opacity: 1, 
                duration: 0.3, 
                ease: "power2.out" 
              });
            }
            lastScrollY.current = currentScroll;
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', icon: FiHome, path: '/' },
    { name: 'About', icon: FiUser, path: '/about' },
    { name: 'Services', icon: FiSettings, path: '/services' },
    { name: 'Contact', icon: FiMail, path: '/contact' }
  ];

  const handleNavClick = (navName, event) => {
    // Smooth page transition effect
    const clickedElement = event.currentTarget;
    
    // Create ripple effect
    gsap.to(clickedElement, {
      scale: 0.95,
      duration: 0.1,
      ease: "power2.out",
      yoyo: true,
      repeat: 1
    });

    setActiveNav(navName);
    if (isMobileMenuOpen) {
      closeMobileMenu();
    }
  };

  const toggleMobileMenu = () => {
    if (isMobileMenuOpen) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  };

  const openMobileMenu = () => {
    setIsMobileMenuOpen(true);
    
    gsap.timeline()
      .set(mobileMenuRef.current, { display: 'flex' })
      .fromTo(overlayRef.current, 
        { opacity: 0 }, 
        { opacity: 1, duration: 0.3, ease: "power2.out" }
      )
      .fromTo(mobileMenuRef.current, 
        { x: '100%' }, 
        { x: '0%', duration: 0.4, ease: "power3.out" }, 
        "-=0.2"
      )
      .fromTo(mobileMenuItemsRef.current, 
        { x: 30, opacity: 0 }, 
        { x: 0, opacity: 1, duration: 0.3, stagger: 0.08, ease: "power2.out" }, 
        "-=0.2"
      );
  };

  const closeMobileMenu = () => {
    gsap.timeline()
      .to(mobileMenuItemsRef.current, 
        { x: 30, opacity: 0, duration: 0.2, stagger: 0.04, ease: "power2.in" }
      )
      .to(mobileMenuRef.current, 
        { x: '100%', duration: 0.3, ease: "power3.in" }, "-=0.1"
      )
      .to(overlayRef.current, { opacity: 0, duration: 0.2 })
      .set(mobileMenuRef.current, { display: 'none' })
      .call(() => setIsMobileMenuOpen(false));
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMobileMenuOpen && 
          mobileMenuRef.current && 
          !mobileMenuRef.current.contains(event.target) &&
          !event.target.closest('.hamburger-button')) {
        closeMobileMenu();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  return (
    <div>
      {/* Top header stays always visible */}
      <header className="fixed top-0 left-0 right-0 z-[999] py-3 lg:py-5 px-4 md:px-10 lg:px-20">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-xl text-white bg-[#fff] px-4 lg:px-6 py-2 rounded-full shadow-sm flex items-center gap-2 group cursor-pointer">
            <div className="relative">
              <FiZap className="text-xl lg:text-2xl text-[#00B8D9] group-hover:rotate-12 transition-all duration-500" />
              <div className="absolute inset-0 text-[#00B8D9] animate-pulse opacity-50">
                <FiZap className="text-xl lg:text-2xl" />
              </div>
            </div>
            <span className="font-bold bg-gradient-to-r from-[#00B8D9] via-[#FF7043] to-[#000] bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-500 text-sm lg:text-base">
              Itech DigiServices
            </span>
          </Link>

          <div className="flex items-center gap-4">
            {/* Desktop Connect Button */}
            <div className="hidden md:block">
              <Link to="/contact">
                <button className="group relative bg-gradient-to-r from-[#FF7043] to-[#1F3C88] text-white pl-6 lg:pl-10 pr-12 lg:pr-16 flex items-center py-3 lg:py-4 rounded-full text-sm lg:text-lg font-semibold overflow-hidden shadow-2xl hover:shadow-[0_0_40px_rgba(0,184,217,0.4)] transition-all duration-500">
                  <span className="font-medium">Connect Us</span>
                  <span className="absolute right-2 p-2 rounded-full bg-[#fff] text-[#1F3C88] text-lg border border-[#00B8D9] group-hover:bg-[#00B8D9] group-hover:text-white group-hover:rotate-45 group-hover:scale-110 transition-all duration-300">
                    <FiArrowUpRight />
                  </span>
                  <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 bg-gradient-to-r from-[#00B8D920] to-[#ffffff10] transition-opacity duration-300"></div>
                </button>
              </Link>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              onClick={toggleMobileMenu}
              className="md:hidden hamburger-button group relative bg-gradient-to-r from-[#FF7043] to-[#1F3C88] text-white p-3 rounded-full shadow-2xl hover:shadow-[0_0_30px_rgba(0,184,217,0.4)] transition-all duration-500"
            >
              <div className="relative z-10">
                {isMobileMenuOpen ? (
                  <FiX className="text-xl group-hover:rotate-90 transition-transform duration-300" />
                ) : (
                  <FiMenu className="text-xl group-hover:scale-110 transition-transform duration-300" />
                )}
              </div>
              <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 bg-gradient-to-r from-[#00B8D920] to-[#ffffff10] transition-opacity duration-300"></div>
            </button>
          </div>
        </div>
      </header>

      {/* Optimized Bottom Navigation */}
      <div 
        ref={bottomNavRef}
        className="hidden md:block fixed bottom-0 left-0 right-0 z-[999] py-4 px-4"
      >
        <nav className="flex justify-center">
          <div className="bg-white/20 backdrop-blur-xl border border-white/20 rounded-2xl p-2 shadow-2xl">
            <ul className="flex items-center gap-1">
              {navItems.map((item, index) => {
                const Icon = item.icon;
                const isActive = activeNav === item.name;
                return (
                  <li key={item.name} style={{ animationDelay: `${index * 0.1}s` }}>
                    <Link to={item.path}>
                      <button
                        onClick={(e) => handleNavClick(item.name, e)}
                        className={`relative flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ease-out group will-change-transform ${
                          isActive 
                            ? 'bg-[#00B8D9] text-white shadow-lg transform scale-105' 
                            : 'text-gray-700 hover:bg-white/30 hover:text-[#00B8D9] hover:scale-102'
                        }`}
                        style={{ 
                          transform: isActive ? 'translateY(-2px)' : 'translateY(0px)',
                          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                        }}
                      >
                        {/* Icon */}
                        <Icon className={`text-lg transition-transform duration-300 ease-out ${
                          isActive 
                            ? 'scale-110' 
                            : 'group-hover:scale-110'
                        }`} />
                        
                        {/* Label */}
                        <span className={`font-medium text-sm transition-all duration-300 ease-out ${
                          isActive 
                            ? 'opacity-100' 
                            : 'opacity-80 group-hover:opacity-100'
                        }`}>
                          {item.name}
                        </span>

                        {/* Active indicator */}
                        {isActive && (
                          <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-white rounded-full animate-pulse"></div>
                        )}

                        {/* Hover effect */}
                        <div className={`absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 ease-out ${
                          !isActive ? 'group-hover:opacity-100 bg-gradient-to-r from-[#00B8D9]/10 to-white/10' : ''
                        }`}></div>
                      </button>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        ref={overlayRef}
        className="md:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-[998] transition-opacity duration-300"
        style={{ display: 'none' }}
        onClick={closeMobileMenu}
      ></div>

      {/* Mobile Menu */}
      <div
        ref={mobileMenuRef}
        className="md:hidden fixed top-0 right-0 h-full w-80 max-w-[85vw] z-[999] bg-white/95 backdrop-blur-xl border-l border-gray-200/50 shadow-2xl transition-transform duration-400 ease-out"
        style={{ display: 'none', transform: 'translateX(100%)' }}
      >
        <div className="flex flex-col h-full p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-8 pt-4">
            <div className="flex items-center gap-2">
              <FiZap className="text-2xl text-[#00B8D9]" />
              <span className="font-bold text-lg bg-gradient-to-r from-[#00B8D9] to-[#FF7043] bg-clip-text text-transparent">
                Menu
              </span>
            </div>
            <button
              onClick={closeMobileMenu}
              className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors duration-200"
            >
              <FiX className="text-xl text-gray-600" />
            </button>
          </div>

          {/* Navigation Items */}
          <nav className="flex-1">
            <ul className="space-y-2">
              {navItems.map((item, index) => {
                const Icon = item.icon;
                const isActive = activeNav === item.name;
                return (
                  <li 
                    key={item.name}
                    ref={el => mobileMenuItemsRef.current[index] = el}
                  >
                    <Link to={item.path}>
                      <button
                        onClick={(e) => handleNavClick(item.name, e)}
                        className={`w-full flex items-center gap-4 px-4 py-4 rounded-xl transition-all duration-300 ease-out group ${
                          isActive 
                            ? 'bg-[#00B8D9] text-white shadow-lg' 
                            : 'text-gray-700 hover:bg-gray-100 hover:text-[#00B8D9]'
                        }`}
                      >
                        <Icon className={`text-xl transition-transform duration-300 ease-out ${
                          isActive ? 'scale-110' : 'group-hover:scale-110'
                        }`} />
                        <span className="font-medium text-lg">
                          {item.name}
                        </span>
                        {isActive && (
                          <div className="ml-auto w-2 h-2 bg-white rounded-full"></div>
                        )}
                      </button>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Footer */}
          <div className="pt-6 border-t border-gray-200/50">
            <Link to="/contact">
              <button className="w-full bg-gradient-to-r from-[#FF7043] to-[#1F3C88] text-white py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 ease-out hover:scale-105">
                Get In Touch
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Page Transition Overlay */}
      <div 
        id="page-transition-overlay" 
        className="fixed inset-0 bg-gradient-to-br from-[#00B8D9] to-[#1F3C88] z-[9999] pointer-events-none opacity-0"
        style={{ display: 'none' }}
      >
        <div className="flex items-center justify-center h-full">
          <div className="flex items-center gap-3">
            <FiZap className="text-4xl text-white animate-spin" />
            <span className="text-white text-xl font-semibold">Loading...</span>
          </div>
        </div>
      </div>

      <style jsx>{`
        /* Smooth page transitions */
        .page-enter {
          opacity: 0;
          transform: translateY(20px);
        }
        .page-enter-active {
          opacity: 1;
          transform: translateY(0);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .page-exit {
          opacity: 1;
          transform: translateY(0);
        }
        .page-exit-active {
          opacity: 0;
          transform: translateY(-20px);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.6, 1);
        }

        /* Optimized animations */
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .stagger-animation {
          animation: fadeInUp 0.4s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }

        /* Performance optimizations */
        .will-change-transform {
          will-change: transform;
        }

        /* Smooth hover transitions */
        .smooth-hover {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        /* Scale animation for better performance */
        .hover-scale:hover {
          transform: scale(1.02);
        }
      `}</style>
    </div>
  );
};

// Higher-order component for page transitions
export const withPageTransition = (WrappedComponent) => {
  return (props) => {
    useEffect(() => {
      // Smooth page enter animation
      gsap.fromTo(
        '.page-content',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
      );
    }, []);

    return (
      <div className="page-content">
        <WrappedComponent {...props} />
      </div>
    );
  };
};

// Global page transition function
export const triggerPageTransition = (callback) => {
  const overlay = document.getElementById('page-transition-overlay');
  
  if (overlay) {
    gsap.timeline()
      .set(overlay, { display: 'block' })
      .to(overlay, { 
        opacity: 1, 
        duration: 0.3, 
        ease: "power2.out" 
      })
      .call(() => {
        if (callback) callback();
      })
      .to(overlay, { 
        opacity: 0, 
        duration: 0.4, 
        ease: "power2.out",
        delay: 0.2
      })
      .set(overlay, { display: 'none' });
  }
};

export default Navbar;