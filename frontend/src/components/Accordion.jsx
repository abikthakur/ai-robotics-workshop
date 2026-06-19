import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronDown } from 'react-icons/fi';

const Accordion = ({ question, answer, isOpen, onToggle }) => {
  return (
    <div className="border border-white/5 bg-dark-900/40 rounded-xl overflow-hidden mb-4 transition-colors duration-300 hover:border-brand-purple/20">
      <button
        onClick={onToggle}
        className="w-full px-6 py-5 text-left flex justify-between items-center gap-4 focus:outline-none"
        aria-expanded={isOpen}
      >
        <span className="font-semibold text-lg text-white hover:text-brand-purple transition-colors duration-200">
          {question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-brand-teal text-xl flex-shrink-0"
        >
          <FiChevronDown />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
          >
            <div className="px-6 pb-5 text-dark-300 leading-relaxed text-base border-t border-white/5 pt-4 bg-dark-950/20">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Accordion;
