
import React from 'react';
import { Section } from './Section';
import { SKILL_CATEGORIES } from '../constants';

const SkillBadge: React.FC<{ skill: string }> = ({ skill }) => (
  <div className="bg-slate-700 text-slate-200 text-sm font-medium px-3 py-1 rounded-full">
    {skill}
  </div>
);

export const SkillsSection: React.FC = () => {
  return (
    <Section title="Technical Skills" id="skills">
      <div className="space-y-8">
        {SKILL_CATEGORIES.map((category, index) => (
          <div key={index}>
            <h3 className="text-lg font-semibold text-slate-300 mb-4">{category.title}</h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill, skillIndex) => (
                <SkillBadge key={skillIndex} skill={skill} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};
