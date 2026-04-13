import React from 'react';

interface LogoProps {
  small?: boolean;
}

export function Logo({ small = false }: LogoProps) {
  return (
    <img
      src="/logo.png"
      alt="PDC logotip"
      className={`${small ? 'h-8' : 'h-12 md:h-14'} w-auto object-contain hover:scale-105 transition-transform duration-300`}
    />
  );
}