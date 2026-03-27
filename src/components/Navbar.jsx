import { useState } from "react";
import log_com from "../assets/log_com.png";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="h-[70px] w-full px-6 md:px-16 flex items-center justify-between bg-[#0f0c29]/80 backdrop-blur-md text-white fixed top-0 left-0 z-50">

      
      <div className="flex-1">
        <img
          src={log_com}
          alt="logo"
          className="w-28 md:w-32 object-contain"
        />
      </div>

      {/* Desktop Menu */}
      <ul className="hidden md:flex gap-10 absolute left-1/2 -translate-x-1/2 font-medium">
        <li><a className="hover:text-pink-500 transition" href="#home">Home</a></li>
        <li><a className="hover:text-pink-500 transition" href="#about">About</a></li>
        <li><a className="hover:text-pink-500 transition" href="#services">Services</a></li>
        <li><a className="hover:text-pink-500 transition" href="#contact">Contact</a></li>
      </ul>

      {/* Right Side */}
      <div className="flex-1 flex justify-end items-center gap-4">

<a href="#contact">
        <button className="bg-pink-500 hover:bg-pink-600 px-5 py-2 rounded-full text-sm font-medium transition">
          Get started
        </button>
        </a>

        {/* Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden active:scale-90 transition"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="white">
            <path d="M3 7h24M3 14h24M3 21h24" stroke="white" strokeWidth="2" />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="absolute top-[70px] left-0 w-full bg-[#0f0c29] p-6 md:hidden">
          <ul className="flex flex-col space-y-4 text-lg">
            <li><a href="#home" onClick={() => setOpen(false)}>Home</a></li>
            <li><a href="#about" onClick={() => setOpen(false)}>About</a></li>
            <li><a href="#services" onClick={() => setOpen(false)}>Services</a></li>
            <li><a href="#contact" onClick={() => setOpen(false)}>Contact</a></li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;