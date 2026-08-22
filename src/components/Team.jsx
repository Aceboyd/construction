import React from 'react';
import { Linkedin, Mail, Award, Clock, Star, ShieldCheck } from 'lucide-react';

// Import local images from src/assets/
import ceoImage from '../assets/image/rand.jpg';
import michaelTorresImage from '../assets/image/mic.jpg';
import jenniferParkImage from '../assets/image/jenny.jpg';
import lisaRodriguezImage from '../assets/image/lisa.jpg';

const Team = () => {
  const team = [
    {
      name: 'Alejandro Curtis',
      role: 'CEO & Principal Engineer',
      image: ceoImage,
      experience: '25+ Years',
      specialties: ['Structural Engineering', 'Infrastructure Leadership', '3D Modeling'],
      achievements: ['PE License', 'Infrastructure Excellence Award', '750+ Projects'],
      bio: 'Principal Engineer and CEO with over 25 years of experience in heavy civil, mega-infrastructure, and structural engineering.',
    },
    {
      name: 'Michael Torres',
      role: 'Civil Engineering Manager',
      image: michaelTorresImage,
      experience: '20+ Years',
      specialties: ['Infrastructure Design', 'Transportation', 'Water Systems'],
      achievements: ['PE License', 'Infrastructure Award', 'ASCE Fellow'],
      bio: 'Seasoned civil engineer specializing in infrastructure projects, transportation systems, and municipal engineering with a focus on sustainable solutions.',
    },
    {
      name: 'Jennifer Park, LEED AP',
      role: 'Sustainability Engineer',
      image: jenniferParkImage,
      experience: '15+ Years',
      specialties: ['Green Building', 'LEED Certification', 'Energy Analysis'],
      achievements: ['LEED AP BD+C', 'Green Building Award', 'Sustainability Leader'],
      bio: 'Environmental engineer dedicated to sustainable design practices, LEED certification, and energy-efficient building systems for modern construction.',
    },
    {
      name: 'Lisa Rodriguez',
      role: 'Project Engineering Manager',
      image: lisaRodriguezImage,
      experience: '14+ Years',
      specialties: ['Project Coordination', 'Client Relations', 'Engineering Analysis'],
      achievements: ['PE License', 'Project Management Award', 'Client Excellence'],
      bio: 'Project engineering manager ensuring seamless coordination between design teams, clients, and construction phases for successful project delivery.',
    },
  ];

  return (
    <section id="team" className="py-24 bg-slate-950 text-slate-100 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold mb-4">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>World-Class Leaders</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold mb-4 tracking-tight">
            Meet Our <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">Leadership Team</span>
          </h2>
          <p className="text-base text-slate-400">
            Oakridge Infrastructure is guided by industry pioneers in heavy civil engineering, 3D modeling, and sustainable design.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, index) => (
            <div
              key={index}
              className="group relative bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-2xl p-6 transition-all duration-300 hover:border-emerald-500/40 hover:bg-slate-900/90 hover:-translate-y-1.5 shadow-xl hover:shadow-emerald-500/10 flex flex-col justify-between"
            >
              <div>
                <div className="relative mb-6 text-center">
                  <div className="w-28 h-28 mx-auto relative">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover rounded-full border-2 border-emerald-500/30 group-hover:border-emerald-400 transition-colors duration-300 shadow-md"
                    />
                    <div className="absolute inset-0 rounded-full bg-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <span className="absolute bottom-0 right-1/4 translate-x-3 w-4 h-4 bg-emerald-500 rounded-full border-2 border-slate-950" />
                </div>

                <div className="text-center mb-6">
                  <h3 className="text-lg font-bold text-white mb-1 group-hover:text-emerald-400 transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-xs text-slate-400 font-medium mb-2">{member.role}</p>
                  <div className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-slate-800/80 text-emerald-400 text-[11px]">
                    <Clock className="w-3 h-3" />
                    <span>{member.experience}</span>
                  </div>
                </div>

                <div className="mb-5">
                  <h4 className="font-semibold text-xs text-slate-400 uppercase tracking-wider mb-2">Specialties</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {member.specialties.map((specialty, specIndex) => (
                      <span
                        key={specIndex}
                        className="px-2.5 py-1 bg-slate-800/60 text-slate-300 border border-slate-700/50 rounded-lg text-[11px]"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold text-xs text-slate-400 uppercase tracking-wider mb-2 flex items-center">
                    <Award className="w-3.5 h-3.5 mr-1 text-emerald-400" />
                    Credentials
                  </h4>
                  <ul className="space-y-1">
                    {member.achievements.map((achievement, achIndex) => (
                      <li key={achIndex} className="flex items-center text-xs text-slate-300">
                        <Star className="w-3 h-3 text-amber-400 mr-1.5 flex-shrink-0 fill-amber-400" />
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                <p className="text-xs text-slate-400 line-clamp-2">{member.bio}</p>
                <div className="flex space-x-2 ml-2">
                  <button className="p-1.5 bg-slate-800 text-slate-300 hover:text-emerald-400 hover:bg-slate-700 rounded-lg transition-colors cursor-pointer">
                    <Linkedin className="w-4 h-4" />
                  </button>
                  <button className="p-1.5 bg-slate-800 text-slate-300 hover:text-emerald-400 hover:bg-slate-700 rounded-lg transition-colors cursor-pointer">
                    <Mail className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;