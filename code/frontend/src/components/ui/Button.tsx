import React from 'react';
import { Link } from 'react-router-dom';

interface ButtonProps {
  linkPath: string;
  linkText: string;
  buttonCSS?: string;
  icon?: React.ReactNode;
  linkCSS?: string;
}

function Button({ linkPath, linkText, buttonCSS = '', icon, linkCSS = '' }: ButtonProps) {
  return (
    <button
      className={`group relative overflow-hidden bg-[#4a4036] text-white px-10 py-4 rounded-full text-sm tracking-[0.2em] uppercase transition-all duration-500 hover:bg-[#2d2620] shadow-xl hover:shadow-2xl ${buttonCSS}`}
    >
      <Link to={linkPath} className={`relative z-10 ${linkCSS}`}>
        {icon && icon}
        <span className='relative z-10'>{linkText}</span>
      </Link>
      <div className='absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out'></div>
    </button>
  );
}

export default Button;
