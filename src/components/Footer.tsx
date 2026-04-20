import React from 'react';
import { Compass } from 'lucide-react';

export default function Footer() {
  return (
    <footer 
      className="relative text-slate-300 py-24 px-4 mt-auto bg-cover bg-center overflow-hidden"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1488085061387-422e15b408f8?auto=format&fit=crop&q=80&w=2000')" }}
    >
      <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm"></div>
      <div className="relative z-10 max-w-7xl mx-auto flex flex-col items-center text-center">
        <div className="flex items-center gap-3 text-white mb-6">
          <Compass size={40} className="text-primary-500" />
          <span className="text-4xl font-display font-bold text-white shadow-sm">Smart Travel</span>
        </div>
        <p className="text-slate-200 text-base leading-relaxed max-w-lg mx-auto mb-12 drop-shadow-md">
          Making travel planning smart, seamless, and inspiring. Your journey begins with a single click.
        </p>
        <div className="pt-8 w-full max-w-3xl border-t border-white/20 text-sm text-slate-300">
          © 2026 Smart Travel Inc. All rights reserved. Built with ❤️ for travelers.
        </div>
      </div>
    </footer>
  );
}
