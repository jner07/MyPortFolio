import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, MapPin, Calendar, Briefcase, CheckCircle2, TrendingUp } from 'lucide-react';
import resumeData from '../data/resume.json';

export const Experience: React.FC = () => {
  const [expandedIdx, setExpandedIdx] = useState<number | null>(0);

  return (
    <section id="experience" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-emerald-500 font-mono text-sm mb-4 tracking-widest uppercase"
            >
              Career Path
            </motion.div>
            <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tighter">
              Professional <span className="text-white/40">Experience</span>
            </h2>
          </div>
          
          <div className="p-6 rounded-3xl bg-white/5 border border-white/10 max-w-md">
            <div className="flex items-center space-x-3 mb-4">
              <TrendingUp className="text-emerald-500 w-5 h-5" />
              <span className="text-white font-bold">Impact Highlights</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Consistently delivering zero post-production integration defects and maintaining 98% client satisfaction across 26+ projects.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {resumeData.experience.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group"
            >
              <div
                className={`rounded-3xl border transition-all duration-500 overflow-hidden ${
                  expandedIdx === idx
                    ? 'bg-white/10 border-white/20 shadow-2xl'
                    : 'bg-white/5 border-white/5 hover:border-white/10'
                }`}
              >
                <button
                  onClick={() => setExpandedIdx(expandedIdx === idx ? null : idx)}
                  className="w-full p-8 flex flex-col md:flex-row md:items-center justify-between text-left gap-6"
                >
                  <div className="flex items-start space-x-6">
                    <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center shrink-0 border border-white/10 group-hover:scale-110 transition-transform">
                      <Briefcase className="text-white w-8 h-8" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-1">{exp.role}</h3>
                      <div className="text-white/60 font-medium mb-2">{exp.company}</div>
                      <div className="flex flex-wrap gap-4 text-xs text-white/40 font-mono uppercase tracking-widest">
                        <span className="flex items-center space-x-1">
                          <Calendar className="w-3 h-3" />
                          <span>{exp.dates}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <MapPin className="w-3 h-3" />
                          <span>{exp.location}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="hidden lg:flex items-center space-x-2">
                      <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[10px] font-bold uppercase tracking-widest">
                        95% Automation
                      </span>
                      <span className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-500 text-[10px] font-bold uppercase tracking-widest">
                        26+ Projects
                      </span>
                      <span className="px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-500 text-[10px] font-bold uppercase tracking-widest">
                        100% UAT
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-6 h-6 text-white/20 transition-transform duration-500 ${
                        expandedIdx === idx ? 'rotate-180 text-white' : ''
                      }`}
                    />
                  </div>
                </button>

                <AnimatePresence>
                  {expandedIdx === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: "easeInOut" }}
                    >
                      <div className="px-8 pb-8 pt-4 border-t border-white/5">
                        <p className="text-white/60 mb-8 italic">{exp.description}</p>
                        
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                          {exp.categories.map((cat, catIdx) => (
                            <div key={catIdx}>
                              <h4 className="text-white font-bold mb-4 flex items-center space-x-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                <span>{cat.title}</span>
                              </h4>
                              <ul className="space-y-3">
                                {cat.bullets.map((bullet, bIdx) => (
                                  <li key={bIdx} className="flex items-start space-x-3 text-sm text-white/50 leading-relaxed">
                                    <CheckCircle2 className="w-4 h-4 text-white/20 shrink-0 mt-0.5" />
                                    <span>{bullet}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
