import React, { useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight, MessageSquareQuote } from 'lucide-react';

import rob from '../assets/image/rob.jpg';

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Robert Chen",
      role: "Development Director",
      company: "Metro Development Group",
      image: rob,
      rating: 5,
      testimonial: "Oakridge Infrastructure delivered exceptional structural engineering for our 45-story tower. Their 3D modeling and mega-structure analysis capabilities are unmatched.",
      project: "Metro Tower - 45 floors",
      completion: "2024"
    },
    {
      id: 2,
      name: "Maria Rodriguez",
      role: "Project Manager",
      company: "Hillside Residential",
      image: "https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg",
      rating: 5,
      testimonial: "The foundation work for our luxury project was flawless. Oakridge’s team provided innovative solutions and showed outstanding attention to detail.",
      project: "Hillside Estates - 85 units",
      completion: "2023"
    },
    {
      id: 3,
      name: "James Patterson",
      role: "Infrastructure Director",
      company: "State Transportation Dept",
      image: "https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg",
      rating: 5,
      testimonial: "The bridge design and traffic solutions were innovative and cost-effective. Oakridge Infrastructure exceeded expectations throughout.",
      project: "Interstate Bridge - 2.5 miles",
      completion: "2024"
    },
    {
      id: 4,
      name: "Dr. Susan Walsh",
      role: "Facilities Director",
      company: "University Medical Center",
      image: "https://images.pexels.com/photos/3823488/pexels-photo-3823488.jpeg",
      rating: 5,
      testimonial: "Their structural expertise brought our medical center to life. The team delivered with precision, using advanced modeling tools and engineering insight.",
      project: "Medical Center - 8 floors",
      completion: "2023"
    }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[currentTestimonial];

  return (
    <section className="py-24 bg-slate-950 text-slate-100 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold mb-4">
            <MessageSquareQuote className="w-3.5 h-3.5" />
            <span>Proven Track Record</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold mb-4 tracking-tight">
            Client <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">Testimonials</span>
          </h2>
          <p className="text-base text-slate-400">
            Real feedback from government agencies, real estate developers, and municipal authorities.
          </p>
        </div>

        <div className="relative">
          <div className="bg-slate-900/60 backdrop-blur-2xl rounded-3xl p-8 sm:p-12 border border-white/10 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="grid md:grid-cols-2 gap-8 items-center relative z-10">
              <div className="space-y-6">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
                  <Quote className="w-6 h-6 text-white" />
                </div>

                <div className="flex items-center space-x-1">
                  {[...Array(current.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
                  ))}
                </div>

                <blockquote className="text-base sm:text-xl text-slate-100 leading-relaxed font-light italic">
                  "{current.testimonial}"
                </blockquote>

                <div className="pt-2 text-xs font-medium text-slate-400 border-t border-white/10">
                  <span className="text-emerald-400 font-semibold">{current.project}</span> — Completed {current.completion}
                </div>
              </div>

              <div className="flex items-center md:justify-end space-x-4">
                <img
                  src={current.image}
                  alt={current.name}
                  className="w-20 h-20 rounded-2xl object-cover border-2 border-emerald-500/40 shadow-xl"
                />
                <div>
                  <h4 className="text-white font-bold text-lg">{current.name}</h4>
                  <p className="text-emerald-400 text-sm font-medium">{current.role}</p>
                  <p className="text-slate-400 text-xs">{current.company}</p>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={prevTestimonial}
            aria-label="Previous Testimonial"
            className="absolute left-2 sm:-left-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-slate-900/90 border border-white/10 rounded-full flex items-center justify-center text-slate-300 hover:text-emerald-400 hover:border-emerald-500/40 transition-all cursor-pointer backdrop-blur-xl shadow-xl"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextTestimonial}
            aria-label="Next Testimonial"
            className="absolute right-2 sm:-right-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-slate-900/90 border border-white/10 rounded-full flex items-center justify-center text-slate-300 hover:text-emerald-400 hover:border-emerald-500/40 transition-all cursor-pointer backdrop-blur-xl shadow-xl"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        <div className="flex justify-center space-x-3 mt-8">
          {testimonials.map((testimonial, index) => (
            <button
              key={testimonial.id}
              onClick={() => setCurrentTestimonial(index)}
              aria-label={`View testimonial from ${testimonial.name}`}
              className={`relative w-12 h-12 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                index === currentTestimonial
                  ? 'border-emerald-400 scale-110 shadow-lg shadow-emerald-500/30'
                  : 'border-slate-800 opacity-60 hover:opacity-100'
              }`}
            >
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center mt-16 p-8 bg-slate-900/40 rounded-2xl border border-white/5">
          <div>
            <div className="text-3xl font-extrabold text-emerald-400">750+</div>
            <div className="text-xs text-slate-400 uppercase tracking-wider mt-1">Happy Clients</div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-cyan-400">4.9 / 5</div>
            <div className="text-xs text-slate-400 uppercase tracking-wider mt-1">Satisfaction Rating</div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-teal-300">99%</div>
            <div className="text-xs text-slate-400 uppercase tracking-wider mt-1">On-Time Delivery</div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-amber-400">25+</div>
            <div className="text-xs text-slate-400 uppercase tracking-wider mt-1">Industry Awards</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
