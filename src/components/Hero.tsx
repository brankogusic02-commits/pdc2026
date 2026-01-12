import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { images } from '../assets/images';

export function Hero() {
  return (
    <div className="container mx-auto px-4 py-24 md:py-32">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div className="animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/5 border border-slate-200 mb-6">
            <Sparkles className="h-4 w-4 text-slate-700" />
            <span className="text-sm font-medium text-slate-700">Professional Diamond Cutting</span>
          </div>
          <h2 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-8 leading-[0.95] bg-gradient-to-br from-slate-900 via-slate-700 to-slate-900 bg-clip-text text-transparent">
            Precision cutting for modern construction
          </h2>
          <p className="text-xl md:text-2xl mb-12 max-w-lg text-slate-600 leading-relaxed">
            Advanced diamond technology delivering unmatched accuracy and efficiency for your projects.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#contact" className="neo-button text-center group">
              Get a Quote
              <ArrowRight className="inline-block ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#services" className="px-8 py-4 text-slate-700 font-medium rounded-xl border-2 border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all duration-300 text-center">
              Our Services
            </a>
          </div>
        </div>
        <div className="relative animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/20 to-slate-700/20 rounded-3xl blur-3xl"></div>
          <img
            src={images.hero}
            alt="Concrete cutting"
            className="relative w-full aspect-square object-cover rounded-3xl shadow-2xl shadow-slate-900/20"
          />
          <div className="absolute -bottom-6 -right-6 bg-gradient-to-br from-slate-900 to-slate-700 text-white p-6 rounded-2xl shadow-xl backdrop-blur-sm">
            <p className="text-sm font-semibold">Certified Professionals</p>
            <p className="text-xs text-slate-300 mt-1">Industry Leading Standards</p>
          </div>
        </div>
      </div>
    </div>
  );
}