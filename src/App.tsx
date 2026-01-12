import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Contact } from './components/Contact';
import { FAQ } from './components/faq/FAQ';
import { BottomNav } from './components/navigation/BottomNav';

function App() {
  return (
    <div className="min-h-screen pb-20">
      <Header />
      <Hero />
      <Services />
      <Contact />
      <FAQ />
      <BottomNav />
      
      <footer className="py-12 border-t border-slate-200 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-slate-600">
              © 2025 <span className="font-semibold text-slate-900">PDC</span>. All rights reserved.
            </p>
            <div className="flex gap-8 text-sm">
              <a href="#services" className="text-slate-600 hover:text-slate-900 transition-colors">Services</a>
              <a href="#contact" className="text-slate-600 hover:text-slate-900 transition-colors">Contact</a>
              <a href="mailto:info@pdc.com" className="text-slate-600 hover:text-slate-900 transition-colors">Email</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;