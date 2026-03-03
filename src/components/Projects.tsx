import React from 'react';
import { motion } from 'motion/react';
import { Github, ExternalLink, Code2, Terminal, Cpu } from 'lucide-react';
import resumeData from '../data/resume.json';

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-purple-500 font-mono text-sm mb-4 tracking-widest uppercase"
          >
            Technical Portfolio
          </motion.div>
          <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tighter">
            Featured <span className="text-white/40">Projects</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {resumeData.projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col rounded-3xl bg-white/5 border border-white/10 overflow-hidden group hover:border-white/20 transition-all"
            >
              <div className="p-8 flex-1">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform">
                    {idx === 2 ? <Cpu className="text-emerald-500 w-6 h-6" /> : <Terminal className="text-blue-500 w-6 h-6" />}
                  </div>
                  <div className="text-xs font-mono text-white/40 uppercase tracking-widest">
                    {project.dates}
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-emerald-400 transition-colors">
                  {project.title}
                </h3>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-1 rounded-md bg-white/5 border border-white/10 text-[10px] text-white/60 font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <ul className="space-y-3 mb-8">
                  {project.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="text-sm text-white/40 leading-relaxed flex items-start space-x-2">
                      <div className="w-1 h-1 rounded-full bg-white/20 mt-2 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 bg-white/[0.02] border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <button className="text-white/40 hover:text-white transition-colors">
                    <Github className="w-5 h-5" />
                  </button>
                  <button className="text-white/40 hover:text-white transition-colors">
                    <ExternalLink className="w-5 h-5" />
                  </button>
                </div>
                <div className="text-[10px] font-bold text-white/20 uppercase tracking-widest">
                  Case Study
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
