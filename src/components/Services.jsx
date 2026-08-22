import React, { useState } from 'react';
import {
  Building,
  Hammer,
  Truck,
  Wrench,
  Calculator,
  Shield,
  ArrowUpRight,
} from 'lucide-react';

const Services = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  const services = [
    {
      icon: Building,
      title: '3D Structural Engineering',
      description: 'Advanced 3D modeling and structural load analysis for complex high-rise and mega structures.',
      features: ['Structural Load Analysis', 'BIM & 3D CAD Modeling', 'Seismic Resilience Testing'],
      badge: 'Popular',
    },
    {
      icon: Hammer,
      title: 'Construction Engineering',
      description: 'End-to-end engineering supervision from deep foundations to structural erection.',
      features: ['Deep Foundation Design', 'Quality Assurance & QA/QC', 'Material Strength Analysis'],
    },
    {
      icon: Truck,
      title: 'Civil & Infrastructure',
      description: 'Comprehensive site civil engineering, highway systems, and municipal utility networks.',
      features: ['Highway & Transit Design', 'Stormwater & Drainage', 'Subsurface Utility Engineering'],
    },
    {
      icon: Wrench,
      title: 'Project Engineering',
      description: 'Streamlined resource management, critical path scheduling, and constructability reviews.',
      features: ['Constructability Audits', 'Resource Scheduling', 'Risk Mitigation'],
    },
    {
      icon: Calculator,
      title: 'Advanced Engineering Analysis',
      description: 'Finite element analysis (FEA), stress simulation, and structural integrity modeling.',
      features: ['Finite Element Analysis', 'Thermal & Stress Modeling', 'Lifecycle Assessment'],
    },
    {
      icon: Shield,
      title: 'Code Compliance & Safety',
      description: 'Ensuring structural safety compliance and regulatory approvals across all project phases.',
      features: ['Building Code Audits', 'Regulatory Compliance', 'Safety Risk Inspections'],
    },
  ];

  return (
    <section
      id="services"
      className="py-24 bg-slate-950 text-slate-100 relative overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold mb-4">
            <span>Specialized Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold mb-4 tracking-tight">
            Engineering <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">Excellence</span>
          </h2>
          <p className="text-base text-slate-400">
            Innovative, technology-driven engineering solutions tailored for heavy civil, mega-infrastructure, and commercial developments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
                className="group relative bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-2xl p-6 transition-all duration-300 hover:border-emerald-500/40 hover:bg-slate-900/80 hover:-translate-y-1 shadow-lg hover:shadow-emerald-500/10 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 rounded-xl flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    {service.badge ? (
                      <span className="px-2.5 py-1 text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 rounded-full">
                        {service.badge}
                      </span>
                    ) : (
                      <ArrowUpRight className="w-5 h-5 text-slate-500 group-hover:text-emerald-400 transition-colors" />
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-400 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-xs text-slate-300 font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-2.5" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="w-full py-2.5 px-4 text-xs font-semibold text-slate-300 hover:text-white bg-slate-800/80 hover:bg-emerald-600 rounded-xl border border-slate-700/60 hover:border-emerald-500 transition-all duration-300 flex items-center justify-center space-x-1.5 cursor-pointer"
                >
                  <span>Request Proposal</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-16">
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-3.5 text-sm font-semibold bg-gradient-to-r from-emerald-500 to-cyan-500 text-white rounded-xl hover:from-emerald-600 hover:to-cyan-600 transition-all duration-300 shadow-lg shadow-emerald-500/20 hover:scale-105 cursor-pointer"
          >
            Get Engineering Consultation
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;
