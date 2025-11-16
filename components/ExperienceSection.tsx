import React from 'react';
import { Section } from './Section';
import { EXPERIENCES } from '../constants';
import { Experience } from '../types';

const ExperienceCard: React.FC<Experience> = ({ role, company, period, location, description, technologies }) => (
  <div className="relative pl-8 sm:pl-12 py-4 group">
    <div className="absolute top-5 left-0 w-px h-full bg-slate-700 sm:w-0.5"></div>
    <div className="absolute top-5 left-[-4px] sm:left-[-6px] w-3 h-3 sm:w-4 sm:h-4 bg-slate-900 border-2 sm:border-3 border-cyan-400 rounded-full transition-transform duration-300 group-hover:scale-110"></div>
    <div className="transition-transform duration-300 group-hover:translate-x-1">
        <p className="text-sm text-slate-400">{period}</p>
        <h3 className="text-xl font-bold text-slate-100 mt-1">{role}</h3>
        <p className="text-md text-cyan-400 font-semibold">{company} &middot; {location}</p>
        <ul className="mt-4 space-y-2.5 list-disc list-inside text-slate-400">
            {description.map((item, index) => (
            <li key={index}>{item}</li>
            ))}
        </ul>
        <div className="mt-4 flex flex-wrap gap-2">
            {technologies.map((tech, index) => (
                <span key={index} className="bg-slate-800 text-cyan-400 text-xs font-medium px-2.5 py-1 rounded-full">
                    {tech}
                </span>
            ))}
        </div>
    </div>
  </div>
);

export const ExperienceSection: React.FC = () => {
  return (
    <Section title="Professional Experience" id="experience">
      <div className="space-y-8">
        {EXPERIENCES.map((exp, index) => (
          <ExperienceCard key={index} {...exp} />
        ))}
      </div>
    </Section>
  );
};