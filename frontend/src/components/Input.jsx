import React from 'react';

const Input = ({ type, placeholder, className }) => {
  return (
    <input
      type={type}
      placeholder={placeholder}
      className={`w-full px-4 py-3 bg-beige border border-forest-green rounded-2xl text-dark-green placeholder-dark-green/50 focus:outline-none focus:ring-2 focus:ring-forest-green ${className}`}
    />
  );
};

export default Input;
