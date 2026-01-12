import React from 'react';

interface LogoProps {
  small?: boolean;
}

export function Logo({ small = false }: LogoProps) {
  const baseClasses = "logo transform hover:scale-[1.02] transition-transform cursor-pointer";
  const sizeClasses = small ? "text-2xl md:text-3xl" : "text-4xl md:text-5xl";
  
  return (
    <h1 className={`${baseClasses} ${sizeClasses}`}>
      <span className="inline-block hover:translate-x-[2px] transition-transform">P</span>
      <span className="inline-block hover:-translate-y-[2px] transition-transform">D</span>
      <span className="inline-block hover:translate-y-[2px] transition-transform">C</span>
    </h1>
  );
}