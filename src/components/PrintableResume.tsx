import React from 'react';
import resumeData from '../data/resume.json';

export const PrintableResume: React.FC = () => {
  const { basics, experience, projects, skills, achievements, education, languages, certificates } = resumeData;

  return (
    <div className="hidden print:block p-10 bg-white text-black font-serif">
      <div className="border-b-2 border-black pb-4 mb-6 flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-bold uppercase tracking-tighter">{basics.name}</h1>
          <p className="text-xl font-medium text-gray-700">{basics.title}</p>
        </div>
        <div className="text-right text-sm">
          <p>{basics.email} | {basics.phone}</p>
          <p>{basics.location}</p>
          <p>{basics.links.map(l => l.url).join(' | ')}</p>
        </div>
      </div>

      <section className="mb-6">
        <h2 className="text-lg font-bold border-b border-gray-300 mb-2 uppercase">Summary</h2>
        <p className="text-sm leading-relaxed">{basics.summary}</p>
      </section>

      <section className="mb-6">
        <h2 className="text-lg font-bold border-b border-gray-300 mb-2 uppercase">Experience</h2>
        {experience.map((exp, idx) => (
          <div key={idx} className="mb-4">
            <div className="flex justify-between font-bold">
              <span>{exp.company}</span>
              <span>{exp.dates}</span>
            </div>
            <div className="italic text-sm mb-1">{exp.role} | {exp.location}</div>
            {exp.categories.map((cat, cIdx) => (
              <div key={cIdx} className="mb-2">
                <p className="text-xs font-bold text-gray-800">{cat.title}</p>
                <ul className="list-disc list-inside text-xs space-y-1 ml-2">
                  {cat.bullets.map((b, bIdx) => <li key={bIdx}>{b}</li>)}
                </ul>
              </div>
            ))}
          </div>
        ))}
      </section>

      <section className="mb-6">
        <h2 className="text-lg font-bold border-b border-gray-300 mb-2 uppercase">Projects</h2>
        {projects.map((p, idx) => (
          <div key={idx} className="mb-3">
            <div className="flex justify-between font-bold">
              <span>{p.title}</span>
              <span>{p.dates}</span>
            </div>
            <p className="text-xs italic mb-1">Tech: {p.technologies.join(', ')}</p>
            <ul className="list-disc list-inside text-xs space-y-1 ml-2">
              {p.bullets.map((b, bIdx) => <li key={bIdx}>{b}</li>)}
            </ul>
          </div>
        ))}
      </section>

      <div className="grid grid-cols-2 gap-8">
        <section>
          <h2 className="text-lg font-bold border-b border-gray-300 mb-2 uppercase">Skills</h2>
          {skills.map((s, idx) => (
            <div key={idx} className="mb-2">
              <span className="text-xs font-bold">{s.category}: </span>
              <span className="text-xs">{s.items.join(', ')}</span>
            </div>
          ))}
        </section>
        <section>
          <h2 className="text-lg font-bold border-b border-gray-300 mb-2 uppercase">Education</h2>
          {education.map((e, idx) => (
            <div key={idx} className="mb-2">
              <p className="text-xs font-bold">{e.degree}</p>
              <p className="text-xs">{e.institution}</p>
              <p className="text-[10px] text-gray-500">{e.dates} | {e.location}</p>
            </div>
          ))}
          <h2 className="text-lg font-bold border-b border-gray-300 mb-2 mt-4 uppercase">Achievements</h2>
          {achievements.map((a, idx) => (
            <div key={idx} className="mb-1">
              <p className="text-xs font-bold">{a.title}</p>
              <p className="text-[10px]">{a.description}</p>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
};
