import React from 'react';
import { Menu, X } from 'lucide-react';
import { Logo } from './Logo';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <header className="py-6 backdrop-blur-md bg-white/80 sticky top-0 z-40 border-b border-slate-200/50 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          <Logo />

          <nav className="hidden md:flex space-x-12 text-sm font-medium">
            <a href="#services" className="text-slate-600 hover:text-slate-900 transition-colors relative group">
              Services
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-slate-900 transition-all group-hover:w-full"></span>
            </a>
            <a href="#about" className="text-slate-600 hover:text-slate-900 transition-colors relative group">
              About
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-slate-900 transition-all group-hover:w-full"></span>
            </a>
            <a href="#contact" className="text-slate-600 hover:text-slate-900 transition-colors relative group">
              Contact
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-slate-900 transition-all group-hover:w-full"></span>
            </a>
          </nav>

          <button
            className="md:hidden text-slate-900"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden absolute w-full bg-white/95 backdrop-blur-lg z-50 border-b border-slate-200 shadow-xl">
          <nav className="container mx-auto px-4 py-6 space-y-4 text-lg font-medium">
            <a href="#services" className="block text-slate-900 hover:text-slate-600 transition-colors">Services</a>
            <a href="#about" className="block text-slate-900 hover:text-slate-600 transition-colors">About</a>
            <a href="#contact" className="block text-slate-900 hover:text-slate-600 transition-colors">Contact</a>
          </nav>
        </div>
      )}
    </header>
  );
}