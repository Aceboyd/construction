import React, { useState } from 'react';
import { Phone, Menu, X, Mail } from 'lucide-react';
import OakridgeLogo from './OakridgeLogo';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-emerald-500/15 shadow-2xl shadow-slate-950/80">
      <div className="max-w-7xl mx-auto px-6 py-3.5 flex items-center justify-between">
        <OakridgeLogo variant="dark" size="md" />

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-6 text-sm font-medium text-slate-300">
          {['services', 'portfolio', 'team', 'contact'].map((section) => (
            <button
              key={section}
              onClick={() => scrollTo(section)}
              className="hover:text-emerald-400 capitalize transition-colors duration-200 cursor-pointer font-medium hover:scale-105"
            >
              {section}
            </button>
          ))}
          <div className="flex items-center space-x-2 border-l border-white/10 pl-6 text-emerald-400 font-medium">
            <Mail className="w-4 h-4 text-emerald-400" />
            <span>info@oakridgeinfrastructure.com</span>
          </div>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center space-x-3 md:hidden">
          <a href="tel:18006257434" className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400 border border-emerald-500/20">
            <Phone className="w-4 h-4" />
          </a>
          <button 
            onClick={() => setMenuOpen(!menuOpen)} 
            className="text-white p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="md:hidden bg-slate-950/95 border-t border-emerald-500/20 px-6 py-4 space-y-3 backdrop-blur-2xl">
          {['services', 'portfolio', 'team', 'contact'].map((section) => (
            <button
              key={section}
              onClick={() => scrollTo(section)}
              className="block w-full text-left text-slate-200 hover:text-emerald-400 py-1.5 font-medium capitalize border-b border-white/5 last:border-0"
            >
              {section}
            </button>
          ))}
          <div className="pt-2 text-xs text-emerald-400 flex items-center space-x-2">
            <Mail className="w-3.5 h-3.5" />
            <span>info@oakridgeinfrastructure.com</span>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
