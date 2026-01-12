import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-6xl mb-6 bg-gradient-to-br from-slate-900 to-slate-600 bg-clip-text text-transparent">Get In Touch</h2>
          <p className="text-xl text-slate-600 mb-12">Ready to start your project? Contact us today for a free consultation.</p>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-8 shadow-lg shadow-slate-200/50 border border-slate-100 hover:shadow-xl hover:shadow-slate-200/70 transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-br from-slate-900 to-slate-700 rounded-xl flex items-center justify-center mb-4">
                <Phone className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-2">Phone</h3>
              <p className="text-xl font-semibold text-slate-900 mb-4">+385 91 945 1637</p>
              <a
                href="tel:+385919451637"
                className="text-sm text-slate-600 hover:text-slate-900 font-medium transition-colors"
              >
                Call us now →
              </a>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg shadow-slate-200/50 border border-slate-100 hover:shadow-xl hover:shadow-slate-200/70 transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-br from-slate-900 to-slate-700 rounded-xl flex items-center justify-center mb-4">
                <Mail className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-2">Email</h3>
              <p className="text-xl font-semibold text-slate-900 mb-4">info@pdc.com</p>
              <a
                href="mailto:info@pdc.com"
                className="text-sm text-slate-600 hover:text-slate-900 font-medium transition-colors"
              >
                Send a message →
              </a>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg shadow-slate-200/50 border border-slate-100 hover:shadow-xl hover:shadow-slate-200/70 transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-br from-slate-900 to-slate-700 rounded-xl flex items-center justify-center mb-4">
                <MapPin className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-2">Location</h3>
              <p className="text-xl font-semibold text-slate-900 mb-4">Lučinići 19, Marinići</p>
              <p className="text-sm text-slate-600">
                Viškovo 51216, Croatia
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}