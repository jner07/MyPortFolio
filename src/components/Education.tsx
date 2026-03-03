import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, MapPin, Calendar } from 'lucide-react';
import resumeData from '../data/resume.json';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-emerald-500 font-mono text-sm mb-4 tracking-widest uppercase"
          >
            Academic Foundation
          </motion.div>
          <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tighter">
            Education & <span className="text-white/40">Background</span>
          </h2>
        </div>

        <div className="space-y-8">
          {resumeData.education.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl bg-white/5 border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-8 group hover:bg-white/10 transition-all"
            >
              <div className="flex items-start space-x-6">
                <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center shrink-0 border border-white/10 group-hover:scale-110 transition-transform">
                  <GraduationCap className="text-white w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-emerald-400 transition-colors">
                    {edu.degree}
                  </h3>
                  <div className="text-white/60 font-medium mb-4">{edu.institution}</div>
                  <div className="flex flex-wrap gap-4 text-xs text-white/40 font-mono uppercase tracking-widest">
                    <span className="flex items-center space-x-1">
                      <Calendar className="w-3 h-3" />
                      <span>{edu.dates}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <MapPin className="w-3 h-3" />
                      <span>{edu.location}</span>
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="hidden md:block">
                <div className="px-6 py-3 rounded-full bg-white/5 border border-white/10 text-white/40 text-xs font-bold uppercase tracking-widest">
                  Completed
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
