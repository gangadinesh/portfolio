
import React from 'react';
import { Section } from './Section';
import { EDUCATION, LANGUAGES } from '../constants';

export const EducationSection: React.FC = () => {
  return (
    <Section title="Education & Languages" id="education">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-700">
                <h3 className="text-xl font-bold text-slate-100">{EDUCATION.institution}</h3>
                <p className="text-cyan-400 mt-1">{EDUCATION.degree}</p>
                <div className="flex justify-between items-center mt-3 text-sm text-slate-400">
                    <span>{EDUCATION.period}</span>
                    <span>{EDUCATION.cgpa}</span>
                </div>
            </div>
             <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-700">
                <h3 className="text-xl font-bold text-slate-100">Languages</h3>
                <div className="flex flex-wrap gap-3 mt-4">
                    {LANGUAGES.map((lang, index) => (
                         <span key={index} className="bg-slate-700 text-slate-200 text-sm font-medium px-4 py-2 rounded-full">{lang}</span>
                    ))}
                </div>
            </div>
        </div>
    </Section>
  );
};
