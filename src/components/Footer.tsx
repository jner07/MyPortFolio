import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Github, Linkedin, ArrowUp } from 'lucide-react';
import resumeData from '../data/resume.json';

export const Footer: React.FC = () => {
  const { basics } = resumeData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-24 px-6 border-t border-white/5 bg-black/50 backdrop-blur-3xl">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-16">
          <div>
            <h2 className="text-4xl font-bold text-white tracking-tighter mb-8">
              Let's build something <br />
              <span className="text-white/40">exceptional together.</span>
            </h2>
            <div className="space-y-6">
              <a
                href={`mailto:${basics.email}`}
                className="flex items-center space-x-4 text-white/60 hover:text-white transition-colors group"
              >
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-white/10 transition-all">
                  <Mail className="w-5 h-5" />
                </div>
                <span className="text-lg font-medium">{basics.email}</span>
              </a>
              <div className="flex items-center space-x-4 text-white/60 group">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-white/10 transition-all">
                  <Phone className="w-5 h-5" />
                </div>
                <span className="text-lg font-medium">{basics.phone}</span>
              </div>
              <div className="flex items-center space-x-4 text-white/60 group">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-white/10 transition-all">
                  <MapPin className="w-5 h-5" />
                </div>
                <span className="text-lg font-medium">{basics.location}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between">
            <div className="flex flex-wrap gap-4 mb-12">
              {basics.links.map((link, idx) => (
                <a
                  key={idx}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-2xl bg-white/5 border border-white/10 text-white font-bold hover:bg-white/10 transition-all flex items-center space-x-2 group"
                >
                  {link.name === 'GitHub' ? <Github className="w-4 h-4 group-hover:text-emerald-400 transition-colors" /> : <Linkedin className="w-4 h-4 group-hover:text-blue-400 transition-colors" />}
                  <span>{link.label}</span>
                </a>
              ))}
            </div>

            <div className="flex items-center justify-between">
              <div className="text-white/20 text-sm font-mono uppercase tracking-widest">
                © 2026 Jayesh Ner Portfolio
              </div>
              <button
                onClick={scrollToTop}
                className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 transition-transform"
              >
                <ArrowUp className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
