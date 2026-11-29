"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Buy Gold", href: "/buy-gold" },
    { name: "Buy Silver", href: "/buy-silver" },
    { name: "Sell", href: "/sell" },
    { name: "SIP", href: "/sip" },
    { name: "Coins & Bars", href: "/coins-bars" },
    { name: "Gift", href: "/gift" },
    { name: "Partner with us", href: "/partner" },
  ];

  return (
    <>
      {/* Top Banner */}
      
      <header 
        className={`sticky top-0 z-50 overflow-hidden transition-all duration-300 ${
          isScrolled ? "bg-white shadow-md py-2" : "bg-white py-4"
        }`}
      >
        <div className="container mx-auto px-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="relative flex items-center justify-center w-10 h-10">
              <div className="absolute inset-0 border-4 border-gold rounded-full opacity-30 animate-pulse"></div>
              <div className="text-gold text-2xl font-bold italic">DB</div>
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-maroon text-2xl font-black tracking-tighter">DIGIBULLION<span className="text-xs align-top">™</span></span>
              <span className="text-[8px] text-gray-500 tracking-[0.2em] font-bold uppercase mt-0.5">RESERVING TODAY & TOMORROW</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href}
                className="text-maroon font-semibold hover:text-gold transition-colors text-sm"
              >
                {link.name}
              </Link>
            ))}
            <Link 
              href="/login"
              className="bg-maroon hover:bg-maroon-light text-white px-8 py-2 rounded-xl font-bold transition-all transform hover:scale-105"
            >
              Login
            </Link>
          </nav>

          {/* Mobile Menu Toggle (Simplified) */}
          <div className="lg:hidden">
             <button className="text-maroon p-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
             </button>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
