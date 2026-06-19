import React from 'react';

const Card = ({
  children,
  className = '',
  glowColor = 'purple', // 'purple' | 'teal' | 'orange' | 'none'
  hoverEffect = true,
  onClick,
}) => {
  const glowStyles = {
    purple: 'hover:border-brand-purple/40 hover:shadow-[0_0_30px_rgba(99,102,241,0.12)]',
    teal: 'hover:border-brand-teal/40 hover:shadow-[0_0_30px_rgba(20,184,166,0.12)]',
    orange: 'hover:border-brand-orange/40 hover:shadow-[0_0_30px_rgba(249,115,22,0.12)]',
    none: '',
  };

  return (
    <div
      onClick={onClick}
      className={`glass-panel p-6 rounded-2xl border border-white/5 transition-all duration-300 relative overflow-hidden ${
        hoverEffect ? 'hover:-translate-y-1.5 ' + glowStyles[glowColor] : ''
      } ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {/* Decorative top-border line on hover */}
      {hoverEffect && glowColor !== 'none' && (
        <div
          className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${
            glowColor === 'purple'
              ? 'from-brand-purple to-transparent'
              : glowColor === 'teal'
              ? 'from-brand-teal to-transparent'
              : 'from-brand-orange to-transparent'
          } opacity-0 hover:opacity-100 transition-opacity duration-300`}
        />
      )}
      {children}
    </div>
  );
};

export default Card;
