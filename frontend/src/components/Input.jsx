import React from 'react';

const Input = ({
  label,
  id,
  type = 'text',
  value,
  onChange,
  onBlur,
  error,
  placeholder = '',
  required = false,
  className = '',
  ...props
}) => {
  return (
    <div className={`flex flex-col gap-1.5 w-full ${className}`}>
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-dark-300 flex justify-between">
          <span>
            {label} {required && <span className="text-brand-orange">*</span>}
          </span>
        </label>
      )}
      <div className="relative">
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          className={`w-full px-4 py-3 bg-dark-900 border rounded-xl text-white placeholder-dark-500 focus:outline-none transition-all duration-300 ${
            error
              ? 'border-red-500/80 focus:border-red-500 focus:ring-1 focus:ring-red-500'
              : 'border-dark-700/80 focus:border-brand-purple focus:ring-1 focus:ring-brand-purple'
          }`}
          {...props}
        />
      </div>
      {error && (
        <span className="text-xs text-red-400 font-medium mt-0.5">
          {error}
        </span>
      )}
    </div>
  );
};

export default Input;
