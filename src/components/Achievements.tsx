import React from 'react';
import { motion } from 'motion/react';
import { Trophy, Star, Award, Zap, ExternalLink, Code2 } from 'lucide-react';
import resumeData from '../data/resume.json';

export const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="py-32 px-6 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-blue-500 font-mono text-sm mb-4 tracking-widest uppercase"
          >
            Recognition & Impact
          </motion.div>
          <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tighter">
            Awards & <span className="text-white/40">Milestones</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {resumeData.achievements.map((ach, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -10 }}
              className="p-8 rounded-3xl bg-white/5 border border-white/10 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                {idx === 0 ? <Star className="w-24 h-24 text-white" /> : <Award className="w-24 h-24 text-white" />}
              </div>
              
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-6 border border-white/10">
                {idx === 0 ? <Trophy className="text-yellow-500 w-6 h-6" /> : <Zap className="text-blue-500 w-6 h-6" />}
              </div>

              <h3 className="text-2xl font-bold text-white mb-4">{ach.title}</h3>
              <p className="text-white/50 leading-relaxed">{ach.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 rounded-3xl bg-emerald-500/5 border border-emerald-500/10">
            <h4 className="text-emerald-500 font-bold mb-6 flex items-center space-x-2">
              <Code2 className="w-5 h-5" />
              <span>Certifications</span>
            </h4>
            <div className="space-y-6">
              {resumeData.certificates.map((cert, idx) => (
                <div key={idx} className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-white font-bold text-lg mb-1">{cert.name}</div>
                    <div className="text-white/40 text-sm">{cert.issuer || cert.description}</div>
                    {cert.id && <div className="text-white/20 text-xs font-mono mt-1">ID: {cert.id}</div>}
                  </div>
                  {cert.status && (
                    <span className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-500 text-[10px] font-bold uppercase tracking-widest shrink-0">
                      {cert.status}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="p-8 rounded-3xl bg-blue-500/5 border border-blue-500/10">
            <h4 className="text-blue-500 font-bold mb-6 flex items-center space-x-2">
              <Star className="w-5 h-5" />
              <span>Languages</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {resumeData.languages.map((lang, idx) => (
                <div key={idx}>
                  <div className="text-white font-bold mb-1">{lang.name}</div>
                  <div className="text-white/40 text-sm">{lang.proficiency}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
