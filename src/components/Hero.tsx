import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, Download, Mail, Phone, MapPin, Github, Linkedin } from 'lucide-react';
import resumeData from '../data/resume.json';

export const Hero: React.FC = () => {
  const { basics } = resumeData;

  const scrollToExperience = () => {
    document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex flex-col justify-center px-6 pt-20">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/60 text-xs font-medium mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Available for new opportunities</span>
          </motion.div>

          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-none mb-6">
            <span className="text-white">{basics.name.split(' ')[0]}</span> <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-500">{basics.name.split(' ')[1]}</span>
          </h1>

          <h2 className="text-xl md:text-2xl font-medium mb-8 text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40">
            {basics.title}
          </h2>

          <p className="text-white/80 text-lg max-w-xl mb-10 leading-relaxed font-medium">
            {basics.summary}
          </p>

          <div className="flex flex-wrap gap-4 mb-12">
            <button
              onClick={scrollToExperience}
              className="px-8 py-4 bg-white text-black font-bold rounded-full flex items-center space-x-2 hover:bg-white/90 transition-all group"
            >
              <span>View Experience</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => window.print()}
              className="px-8 py-4 bg-white/5 text-white border border-white/10 font-bold rounded-full flex items-center space-x-2 hover:bg-white/10 transition-all"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </button>
          </div>

          <div className="flex items-center space-x-6">
            {basics.links.map((link, idx) => (
              <a
                key={idx}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/40 hover:text-white transition-colors flex items-center space-x-2 text-sm"
              >
                {link.name === 'GitHub' ? <Github className="w-4 h-4" /> : <Linkedin className="w-4 h-4" />}
                <span>{link.label}</span>
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="relative hidden lg:block"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          <div className="aspect-square rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-3xl relative group">
            <img
              src="https://picsum.photos/seed/jayesh/800/800"
              alt="Profile"
              className="w-full h-full object-cover opacity-90 transition-all duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            
            {/* Floating Info Cards */}
            <motion.div
              className="absolute top-8 -right-8 p-4 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="text-xs text-white/40 uppercase tracking-widest mb-1">Experience</div>
              <div className="text-2xl font-bold text-white">3+ Years</div>
            </motion.div>

            <motion.div
              className="absolute bottom-12 -left-8 p-4 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            >
              <div className="text-xs text-white/40 uppercase tracking-widest mb-1">Defects Found</div>
              <div className="text-2xl font-bold text-white">80+ Critical</div>
            </motion.div>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute -top-12 -left-12 w-64 h-64 bg-emerald-500/10 blur-[100px] rounded-full" />
          <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-blue-500/10 blur-[100px] rounded-full" />
        </motion.div>
      </div>

      {/* Top 3 Impact Strip */}
      <div className="max-w-7xl mx-auto w-full mt-24 border-t border-white/5 pt-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col">
            <span className="text-4xl font-bold text-white mb-2 tracking-tighter">100%</span>
            <span className="text-white/40 text-sm uppercase tracking-widest">UAT Acceptance Rate</span>
          </div>
          <div className="flex flex-col">
            <span className="text-4xl font-bold text-white mb-2 tracking-tighter">95%</span>
            <span className="text-white/40 text-sm uppercase tracking-widest">Automation Coverage</span>
          </div>
          <div className="flex flex-col">
            <span className="text-4xl font-bold text-white mb-2 tracking-tighter">60%</span>
            <span className="text-white/40 text-sm uppercase tracking-widest">Reduction in Regression Time</span>
          </div>
        </div>
      </div>
    </section>
  );
};
