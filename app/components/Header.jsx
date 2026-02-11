"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import { FaChevronDown, FaRegMoon, FaBars, FaXmark, FaBell, FaShareNodes } from "react-icons/fa6";
import { CiSearch } from "react-icons/ci";
import { HiOutlineLightBulb } from "react-icons/hi";

// --- NAVIGATION DATA ---
const menuItems = [
  { label: "Home", hasDropdown: false, links: ["/"] },
  { label: "Screeners", hasDropdown: true, links: ["stock", "etf", "custom"] },
  { label: "TrendnTrades", hasDropdown: true, links: ["list", "portfolios", "latest"] },
  { label: "Insiders", hasDropdown: true, links: ["trades", "trends", "ceobuys"] },
  { label: "Market", hasDropdown: true, links: ["overview", "economic", "global"] },
  { label: "News", hasDropdown: true, links: ["latest", "interviews", "analysis"] },
  { label: "Tools", hasDropdown: true, links: ["dcf", "comparison", "excel"] },
  { label: "Discussion", hasDropdown: true, links: [ "discussion","forums", "polls", "articles"] },
  { label: "Pricing", hasDropdown: false, links: ["pricing"] },
];


export default function GuruFocusHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname(); // Detect current path

  return (
    <header className="sticky top-0 z-[100] w-full font-sans shadow-lg">
      {/* 1. YELLOW PROMO BANNER */}
      <div className="bg-[#FFC107] py-2 px-4 text-center border-b border-yellow-500">
        <p className="text-[#333] text-sm font-bold">
           Enjoy a 7-Day Free Trial Thru Feb 09, 2026! 
        </p>
      </div>

      {/* 2. MAIN BLUE NAVBAR */}
      <div className="bg-[#1D63B0] text-white">
        <div className="flex items-center justify-between h-[54px] max-w-[1600px] mx-auto px-2 lg:px-4">
          
          {/* Logo Section */}
          <div className="flex items-center h-full">
            <div className="flex items-center pr-6 py-2 cursor-pointer">
              <span className="text-[#FFC107] text-[26px] font-black italic tracking-tighter leading-none">Trend n</span>
              <span className="text-white text-[26px] font-light tracking-tight leading-none ml-0.5">Trades</span>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden xl:flex h-full">
              {menuItems.map((item, idx) => {
                const isActive = item.label.toLowerCase() === "pricing" && pathname === "/pricing";
                return (
                  <NavDropdown
                    key={idx}
                    label={item.label}
                    active={isActive}
                    links={item.links}
                    hasDropdown={item.hasDropdown}
                  />
                );
              })}
            </nav>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-3 lg:gap-5">
            <button className="text-xl hover:text-yellow-400 transition transform hover:rotate-12">
              <FaRegMoon />
            </button>
            <button className="font-bold text-sm hover:underline hidden md:block">Login</button>
            <button className="bg-white text-[#1D63B0] px-5 py-1.5 rounded-[3px] font-bold text-sm hover:bg-gray-100 transition shadow-sm">
              Sign Up
            </button>
            
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
              className="xl:hidden text-2xl"
            >
              {isMobileMenuOpen ? <FaXmark /> : <FaBars />}
            </button>
          </div>
        </div>
      </div>

      {/* 3. WHITE TOOLBAR */}
      <div className="bg-white border-b border-gray-200 py-2.5 px-4 lg:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 max-w-[1600px] mx-auto">
          
          {/* Search Box */}
          <div className="relative w-full md:w-[360px]">
            <div className="absolute inset-y-0 left-3 flex items-center text-gray-400">
              <CiSearch className="text-xl stroke-[0.5]" />
            </div>
            <input
              type="text"
              placeholder="Search for Ticker, etc."
              className="w-full pl-10 pr-10 py-1.5 border border-gray-300 rounded focus:border-[#1D63B0] focus:ring-1 focus:ring-[#1D63B0] outline-none text-[13px]"
            />
            <div className="absolute inset-y-0 right-3 flex items-center">
              <span className="text-[10px] text-gray-400 font-mono border border-gray-200 px-1.5 rounded bg-gray-50">/</span>
            </div>
          </div>

          {/* Toolbar Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <button className="bg-[#FFC107] hover:bg-yellow-500 text-black px-4 py-1.5 rounded font-bold text-[13px] flex items-center gap-2 transition">
              <HiOutlineLightBulb className="text-lg" />
              7-Day Free Trial
            </button>
            
            <div className="h-6 w-[1px] bg-gray-200 mx-1 hidden sm:block"></div>

            <ToolbarDropdown label="Site Overview" />
            <ToolbarDropdown label="TrendnTrades" hasDot />
            <ToolbarDropdown label="Portfolios" />
            
            <div className="flex items-center gap-1 ml-2">
              <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded transition"><FaShareNodes /></button>
              <div className="relative p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded transition">
                <FaBell />
                <span className="absolute top-1 right-1 bg-red-500 text-white text-[9px] w-3.5 h-3.5 flex items-center justify-center rounded-full font-bold">0</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE MENU PANEL */}
      {isMobileMenuOpen && (
        <div className="xl:hidden bg-white border-t border-gray-100 shadow-2xl absolute w-full left-0 max-h-[calc(100vh-120px)] overflow-y-auto">
          {menuItems.map((item, idx) => {
            const isActive = item.label.toLowerCase() === "pricing" && pathname === "/pricing";
            return (
              <a 
                key={idx} 
                href="#" 
                className={`block py-3 px-6 text-gray-800 font-semibold border-b border-gray-50 hover:bg-gray-50 ${isActive ? 'border-b-2 border-yellow-400 font-bold' : ''}`}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      )}
    </header>
  );
}

// --- REUSABLE COMPONENTS ---

function NavDropdown({ label, active, links, hasDropdown }) {
  const [hover, setHover] = useState(false);

  // If it has no dropdown, clicking should navigate to the first link
  const handleClick = () => {
    if (!hasDropdown && links.length > 0) {
      window.location.href = links[0]; // Navigate to the page
    }
  };

  return (
    <div 
      className="relative h-full"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <button 
        onClick={handleClick}
        className={`flex items-center gap-1 px-4 h-full text-[14px] font-bold transition-colors
          ${active ? 'bg-[#004A9C] border-b-2 border-yellow-400' : 'hover:bg-[#004A9C]'}
        `}
      >
        {label}
        {hasDropdown && <FaChevronDown className={`text-[9px] mt-0.5 transition-transform duration-200 ${hover ? 'rotate-180' : ''}`} />}
      </button>

      {/* Dropdown Menu */}
      {hasDropdown && links.length > 0 && hover && (
        <div className="absolute top-full left-0 w-52 bg-white border border-gray-200 shadow-2xl py-2 animate-in fade-in slide-in-from-top-1">
          {links.map((link, i) => (
            <a 
              key={i} 
              href={link} 
              className="block px-4 py-2 text-[13px] text-gray-700 hover:bg-[#F0F7FF] hover:text-[#1D63B0] font-medium"
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}


function ToolbarDropdown({ label, hasDot = false }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button className="border border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-600 px-3 py-1.5 rounded text-[13px] font-semibold flex items-center gap-2 transition">
        {hasDot && <span className="w-2 h-2 bg-black rounded-full"></span>}
        {label}
        <FaChevronDown className="text-[9px] opacity-50" />
      </button>

      {open && (
        <div className="absolute top-full left-0 w-44 bg-white border border-gray-200 shadow-xl py-2 mt-1 rounded-sm z-50">
          <a href="#" className="block px-4 py-2 text-[12px] text-gray-600 hover:bg-gray-50 font-medium">Quick View</a>
          <a href="#" className="block px-4 py-2 text-[12px] text-gray-600 hover:bg-gray-50 font-medium">Settings</a>
        </div>
      )}
    </div>
  );
}
