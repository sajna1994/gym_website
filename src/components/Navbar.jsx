import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Home, Info, Dumbbell, Users, Phone, ArrowRight } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  const links = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'About', path: '/about', icon: Info },
    { name: 'Classes', path: '/classes', icon: Dumbbell },
    { name: 'Trainers', path: '/trainers', icon: Users },
    { name: 'Contact', path: '/contact', icon: Phone },
  ];

  // Scroll effect to change navbar background
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent background scrolling when sidebar is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <>
      {/* --- MAIN NAVBAR --- */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
          isScrolled
            ? 'bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-white/10 py-4 shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
            : 'bg-transparent py-6 lg:py-8' // INCREASED: Larger padding when not scrolled
        }`}
      >
        <div className="max-w-[1500px] mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between">
            
            {/* LOGO & BRANDING */}
            <div className="flex items-center z-50">
              <Link to="/" className="flex items-center gap-5 group">
                {/* INCREASED: Logo container size */}
                <div className={`relative shrink-0 flex items-center justify-center transition-all duration-500 ${
                  isScrolled ? 'w-16 h-16' : 'w-20 h-20 lg:w-24 lg:h-24'
                }`}>
                  <img 
                    src="/myo-logo.png" 
                    alt="MYO Fitness Logo" 
                    className="w-full h-full object-contain transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110" 
                  />
                </div>
                
                <div className="flex flex-col justify-center">
                  {/* INCREASED: Brand text size */}
                  <span className={`font-bold leading-none tracking-wider text-white transition-all duration-500 ${
                    isScrolled ? 'text-2xl' : 'text-3xl lg:text-4xl'
                  }`}>
                    MYO
                  </span>
                  <span className={`font-bold tracking-[0.3em] text-orange-500 transition-all duration-500 ${
                    isScrolled ? 'text-xs mt-1' : 'text-sm mt-1.5'
                  }`}>
                    FITNESS
                  </span>
                </div>
              </Link>
            </div>
            
            {/* DESKTOP MENU */}
            {/* INCREASED: Gap between links and text size */}
            <nav className="hidden md:flex flex-1 justify-center items-center gap-10 xl:gap-14">
              {links.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`relative flex items-center gap-1 text-sm xl:text-[15px] font-bold uppercase tracking-[0.15em] transition-all duration-300 py-3 group ${
                      isActive ? 'text-white' : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    {link.name}
                    
                    {/* Elegant Underline - Slightly thicker */}
                    <span className={`absolute bottom-0 left-0 w-full h-[3px] bg-orange-500 transform transition-transform duration-300 origin-center ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`} />
                  </Link>
                );
              })}
            </nav>

            {/* DESKTOP CTA */}
            <div className="hidden md:flex items-center z-50">
              {/* INCREASED: Button padding and text size */}
              <Link
                to="/contact"
                className="bg-white text-black px-10 py-4 rounded-full text-xs xl:text-sm font-bold tracking-wider uppercase transition-all duration-300 hover:bg-orange-500 hover:text-white hover:shadow-[0_0_25px_rgba(249,115,22,0.5)] hover:-translate-y-0.5"
              >
                Get Started
              </Link>
            </div>

            {/* MOBILE MENU BUTTON - INCREASED ICON SIZE */}
            <div className="md:hidden flex items-center z-50">
              <button
                onClick={() => setIsOpen(true)}
                className="text-white hover:text-orange-500 transition-colors focus:outline-none p-2"
              >
                <Menu size={36} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* --- MOBILE SIDEBAR OVERLAY --- */}
      <div 
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] transition-opacity duration-300 md:hidden ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
        onClick={() => setIsOpen(false)}
      />

      {/* The Sidebar Drawer */}
      <div 
        className={`fixed top-0 left-0 h-full w-[85%] max-w-sm bg-[#0a0a0a] z-[70] shadow-2xl transform transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] md:hidden flex flex-col border-r border-white/10 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <Link to="/" className="flex items-center gap-3" onClick={() => setIsOpen(false)}>
            <img 
              src="/myo-logo.png" 
              alt="MYO Fitness Logo" 
              className="w-12 h-12 object-contain" 
            />
            <span className="font-bold text-xl tracking-widest text-white">
              MYO <span className="text-orange-500">FITNESS</span>
            </span>
          </Link>
          <button
            onClick={() => setIsOpen(false)}
            className="text-gray-400 hover:text-white hover:rotate-90 transition-all duration-300 rounded-full p-2 bg-white/5"
          >
            <X size={24} />
          </button>
        </div>

        {/* Sidebar Navigation Links */}
        <div className="flex-1 overflow-y-auto py-8 px-4">
          <nav className="flex flex-col gap-2">
            {links.map((link, index) => {
              const isActive = location.pathname === link.path;
              const Icon = link.icon;

              return (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`relative flex items-center gap-4 px-4 py-4 rounded-r-2xl transition-all duration-300 border-l-4 ${
                    isActive
                      ? 'bg-gradient-to-r from-orange-500/20 to-transparent text-white border-orange-500' 
                      : 'text-gray-400 hover:bg-white/5 hover:text-white border-transparent'
                  }`}
                  style={{ transitionDelay: `${index * 50}ms` }}
                >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                    isActive ? 'bg-orange-500 text-white shadow-[0_0_15px_rgba(249,115,22,0.5)]' : 'bg-white/5 text-gray-400'
                  }`}>
                    <Icon size={20} />
                  </div>
                  
                  <span className="font-bold tracking-widest uppercase text-sm">
                    {link.name}
                  </span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer CTA */}
        <div className="p-6 border-t border-white/10 bg-[#050505]">
          <Link
            to="/contact"
            onClick={() => setIsOpen(false)}
            className="group flex items-center justify-center w-full bg-white hover:bg-orange-500 text-black hover:text-white px-6 py-4 rounded-full font-bold text-xs tracking-[0.2em] uppercase transition-all duration-300"
          >
            Join Now
            <ArrowRight size={16} className="ml-2 transition-transform duration-300 group-hover:translate-x-2" />
          </Link>
        </div>
      </div>
    </>
  );
}