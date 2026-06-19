import React from 'react';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import { FiChevronRight, FiCpu } from 'react-icons/fi';

const Hero = ({ onScrollToRegister }) => {
  return (
    <section className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden">
      {/* Decorative Radial Background Lights */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-brand-purple/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-brand-teal/10 blur-[120px] pointer-events-none" />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Text Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="flex flex-col gap-6"
          >
            {/* Tag Badge */}
            <div className="inline-flex items-center gap-2 self-start px-4 py-1.5 rounded-full border border-brand-purple/30 bg-brand-purple/10 text-brand-teal text-sm font-semibold tracking-wide">
              <FiCpu className="animate-spin-slow" />
              <span>Ages 8-14 • Summer Camp 2026</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
              AI & Robotics <br />
              <span className="bg-gradient-to-r from-brand-purple via-pink-500 to-brand-orange bg-clip-text text-transparent">
                Summer Workshop
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-dark-300 font-medium leading-relaxed max-w-xl">
              Equip your child with tomorrow's skills today. Dive into neural networks, build interactive robots, and learn coding in a fun, hands-on online summer course.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 mt-2">
              <Button onClick={onScrollToRegister} variant="secondary" className="px-8 py-4">
                Enroll Now <FiChevronRight className="text-lg" />
              </Button>
              <button
                onClick={() => document.getElementById('details').scrollIntoView({ behavior: 'smooth' })}
                className="px-6 py-4 rounded-xl border border-white/10 hover:border-brand-purple/40 text-white font-semibold flex items-center gap-2 hover:bg-white/5 transition-all duration-300"
              >
                Learn More
              </button>
            </div>

            {/* Quick trust metrics */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/5 mt-4">
              <div>
                <span className="block text-2xl font-bold text-white">4 Weeks</span>
                <span className="text-sm text-dark-400">Duration</span>
              </div>
              <div>
                <span className="block text-2xl font-bold text-white">100%</span>
                <span className="text-sm text-dark-400">Online & Live</span>
              </div>
              <div>
                <span className="block text-2xl font-bold text-white">Mini AI</span>
                <span className="text-sm text-dark-400">Projects</span>
              </div>
            </div>
          </motion.div>

          {/* Right SVG Graphic Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="flex justify-center relative"
          >
            {/* Background Glow */}
            <div className="absolute inset-0 bg-brand-purple/5 rounded-full filter blur-[80px]" />

            {/* Animated Interactive Robot SVG */}
            <svg
              className="w-full max-w-[420px] sm:max-w-[460px] drop-shadow-[0_0_50px_rgba(99,102,241,0.2)]"
              viewBox="0 0 500 500"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Outer Orbit Ring */}
              <motion.circle
                cx="250"
                cy="250"
                r="220"
                stroke="rgba(20, 184, 166, 0.15)"
                strokeWidth="2"
                strokeDasharray="10 15"
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
              />

              {/* Inner Orbit Ring */}
              <motion.circle
                cx="250"
                cy="250"
                r="180"
                stroke="rgba(99, 102, 241, 0.2)"
                strokeWidth="1"
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
              />

              {/* Glowing Background Circuits */}
              <path d="M100 250 H 150 M400 250 H 350 M250 100 V 150 M250 400 V 350" stroke="rgba(255,255,255,0.06)" strokeWidth="2" />
              <circle cx="150" cy="250" r="4" fill="#14B8A6" />
              <circle cx="350" cy="250" r="4" fill="#F97316" />
              <circle cx="250" cy="150" r="4" fill="#6366F1" />
              <circle cx="250" cy="350" r="4" fill="#EC4899" />

              {/* Floating Icons */}
              <motion.g
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                {/* Robot Main Body */}
                <rect x="175" y="180" width="150" height="150" rx="30" fill="url(#paint0_linear)" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />

                {/* Robot Head */}
                <rect x="200" y="110" width="100" height="60" rx="20" fill="url(#paint1_linear)" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />

                {/* Neck */}
                <rect x="238" y="165" width="24" height="20" rx="4" fill="#171E32" />

                {/* Ears / Antennas */}
                <path d="M210 110 L195 85 M290 110 L305 85" stroke="#6366F1" strokeWidth="4" strokeLinecap="round" />
                <circle cx="195" cy="85" r="6" fill="#14B8A6" className="animate-ping" style={{ transformOrigin: '195px 85px' }} />
                <circle cx="305" cy="85" r="6" fill="#F97316" className="animate-ping" style={{ transformOrigin: '305px 85px' }} />
                <circle cx="195" cy="85" r="4" fill="#14B8A6" />
                <circle cx="305" cy="85" r="4" fill="#F97316" />

                {/* Animated Eyes / Visor */}
                <rect x="215" y="125" width="70" height="25" rx="12" fill="#070A13" stroke="rgba(99,102,241,0.5)" />
                <motion.circle
                  cx="235"
                  cy="137"
                  r="6"
                  fill="#14B8A6"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <motion.circle
                  cx="265"
                  cy="137"
                  r="6"
                  fill="#14B8A6"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
                />

                {/* Robot Chest Plate Display */}
                <rect x="195" y="210" width="110" height="60" rx="10" fill="#070A13" stroke="rgba(255,255,255,0.05)" />
                <path d="M205 240 Q 225 220, 250 240 T 295 240" stroke="#6366F1" strokeWidth="2" fill="none" className="animate-pulse" />
                <line x1="205" y1="255" x2="275" y2="255" stroke="#14B8A6" strokeWidth="2" strokeDasharray="4 4" />

                {/* Robot Limbs / Arms */}
                <path d="M175 220 H150 V280" stroke="#171E32" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M325 220 H350 V280" stroke="#171E32" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
              </motion.g>

              {/* Defs / Gradients */}
              <defs>
                <linearGradient id="paint0_linear" x1="175" y1="180" x2="325" y2="330" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#0D1222" />
                  <stop offset="1" stopColor="#171E32" />
                </linearGradient>
                <linearGradient id="paint1_linear" x1="200" y1="110" x2="300" y2="170" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#171E32" />
                  <stop offset="1" stopColor="#232D48" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
