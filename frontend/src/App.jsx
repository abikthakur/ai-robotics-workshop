import React from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import Details from './sections/Details';
import WhyJoin from './sections/WhyJoin';
import Outcomes from './sections/Outcomes';
import Timeline from './sections/Timeline';
import FAQ from './sections/FAQ';
import Registration from './sections/Registration';
import { FiMail, FiPhone, FiMapPin, FiHeart } from 'react-icons/fi';

function App() {
  const handleScrollToRegister = () => {
    const el = document.getElementById('register');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-dark-950 text-white select-none">
      {/* Decorative top radial gradient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.08)_0%,transparent_50%)] pointer-events-none" />

      {/* Sticky header navbar */}
      <Navbar onScrollToRegister={handleScrollToRegister} />

      {/* Interactive Main landing sections */}
      <main>
        <Hero onScrollToRegister={handleScrollToRegister} />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/5">
          <Details />
          <WhyJoin />
          <Outcomes />
          <Timeline />
          <FAQ />
          <Registration />
        </div>
      </main>

      {/* Professional educational footer details */}
      <footer className="border-t border-white/5 bg-dark-950 py-12 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col gap-2">
            <span className="text-xl font-bold tracking-tight text-white select-none">
              Robo<span className="text-brand-purple">Camp</span>
            </span>
            <p className="text-sm text-dark-400 max-w-xs">
              Empowering the next generation of engineers, coders, and logical thinkers.
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-6 md:gap-12">
            <div className="flex items-center gap-3 text-sm text-dark-300">
              <FiMail className="text-brand-teal text-base" />
              <span>info@robocamp.edu</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-dark-300">
              <FiPhone className="text-brand-orange text-base" />
              <span>+91 98765 43210</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-dark-300">
              <FiMapPin className="text-brand-pink text-base" />
              <span>Online Learning Portal</span>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 pt-8 border-t border-white/5 text-center text-xs text-dark-500 flex flex-col sm:flex-row justify-between items-center gap-4">
          <span>&copy; 2026 RoboCamp. All rights reserved.</span>
          <span className="flex items-center gap-1.5 justify-center">
            Made with <FiHeart className="text-red-500 fill-current" /> for learning.
          </span>
        </div>
      </footer>
    </div>
  );
}

export default App;
