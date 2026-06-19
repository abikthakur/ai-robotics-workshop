import React from 'react';
import { FiCpu } from 'react-icons/fi';

const Navbar = ({ onScrollToRegister }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-dark-950/80 backdrop-blur-md border-b border-white/5 py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <div className="flex items-center gap-2 text-xl font-bold tracking-tight select-none">
          <FiCpu className="text-brand-teal text-2xl animate-pulse" />
          <span className="bg-gradient-to-r from-white to-dark-300 bg-clip-text text-transparent">Robo</span>
          <span className="text-brand-purple">Camp</span>
        </div>

        <button
          onClick={onScrollToRegister}
          className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-brand-purple hover:bg-indigo-600 text-white transition-all duration-300 shadow-[0_0_15px_rgba(99,102,241,0.3)] hover:shadow-[0_0_25px_rgba(99,102,241,0.5)] focus:outline-none"
        >
          Enroll Now
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
