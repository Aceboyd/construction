import React, { useState, useEffect } from 'react';
import { ChevronDown, ArrowRight, ShieldCheck, Sparkles, Building2 } from 'lucide-react';
import CountUp from 'react-countup';

const Hero = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-slate-950 text-white">
      {/* Dynamic Ambient Background Elements */}
      <div className="absolute inset-0 pointer-events-none opacity-50">
        <div 
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-[120px] animate-pulse"
          style={{ transform: `translateY(${scrollY * 0.3}px)` }} 
        />
        <div 
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-[120px] animate-pulse"
          style={{ transform: `translateY(${scrollY * 0.2}px)` }} 
        />
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:32px_32px] opacity-25" />
      </div>

      {/* Hero Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-6 py-20 text-center">
        <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mb-8 backdrop-blur-md shadow-lg shadow-emerald-500/5">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span>Pioneering Sustainable Infrastructure & Mega Civil Engineering</span>
        </div>

        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold leading-[1.1] mb-8 tracking-tight">
          Building Infrastructure <br />
          <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent drop-shadow-sm">
            For Tomorrow
          </span>
        </h1>

        <p className="text-base sm:text-lg md:text-xl text-slate-300 mb-12 max-w-3xl mx-auto leading-relaxed">
          <strong className="text-white font-semibold">Oakridge Infrastructure</strong> delivers premier heavy civil, structural, and mega-project engineering solutions powered by advanced 3D modeling and sustainable engineering excellence.
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
          <button
            onClick={() => scrollTo('contact')}
            className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-xl hover:from-emerald-600 hover:to-teal-700 transition-all duration-300 shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:-translate-y-0.5 flex items-center justify-center space-x-2 group cursor-pointer"
          >
            <span>Start Free Consultation</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={() => scrollTo('portfolio')}
            className="w-full sm:w-auto px-8 py-3.5 bg-slate-900/80 text-slate-200 border border-slate-700/80 rounded-xl hover:bg-slate-800 hover:border-slate-600 transition-all duration-300 backdrop-blur-md hover:-translate-y-0.5 cursor-pointer"
          >
            Explore Portfolio
          </button>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          <StatBlock number={750} label="Completed Mega Projects" suffix="+" color="emerald" />
          <StatBlock number={25} label="Years of Excellence" suffix="+" color="cyan" />
          <StatBlock number={99} label="Client Satisfaction" suffix="%" color="teal" />
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <button 
        onClick={() => scrollTo('services')}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce p-2 rounded-full text-slate-400 hover:text-emerald-400 transition-colors"
        aria-label="Scroll to services"
      >
        <ChevronDown className="w-6 h-6" />
      </button>
    </div>
  );
};

const StatBlock = ({ number, label, suffix, color }) => {
  const colorMap = {
    emerald: 'from-emerald-400 to-teal-300',
    cyan: 'from-cyan-400 to-blue-400',
    teal: 'from-teal-300 to-emerald-400',
  };

  return (
    <div className="glass-card rounded-2xl p-6 border border-white/10 bg-slate-900/60 backdrop-blur-xl hover:border-emerald-500/30 transition-all duration-300 hover:scale-[1.02]">
      <div className={`text-3xl sm:text-4xl font-extrabold mb-2 bg-gradient-to-r ${colorMap[color]} bg-clip-text text-transparent`}>
        <CountUp end={number} duration={2.5} />
        {suffix}
      </div>
      <div className="text-xs font-medium text-slate-400 uppercase tracking-wider">{label}</div>
    </div>
  );
};

export default Hero;