
import React from 'react';

interface SectionProps {
  title: string;
  id: string;
  children: React.ReactNode;
}

export const Section: React.FC<SectionProps> = ({ title, id, children }) => {
  return (
    <section id={id} className="py-16 border-b border-slate-800 last:border-b-0">
      <h2 className="text-2xl font-bold tracking-tight text-slate-200 sm:text-3xl mb-8">
        <span className="text-cyan-400">/</span> {title}
      </h2>
      {children}
    </section>
  );
};
