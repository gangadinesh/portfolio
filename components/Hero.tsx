import React from 'react';
import { NAME, TITLE, LOCATION, PROFESSIONAL_SUMMARY, CONTACT_INFO } from '../constants';

const LinkedInIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.25 6.5 1.75 1.75 0 016.5 8.25zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.66.66 0 000 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z"></path>
  </svg>
);

const EmailIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z"></path>
    <path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z"></path>
  </svg>
);

const PhoneIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M6.62 10.79a15.82 15.82 0 006.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.02.75-.25 1.02l-2.2 2.2z"/>
    </svg>
);

const LocationIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path fillRule="evenodd" d="M12 2.25c-4.28 0-7.75 3.47-7.75 7.75 0 4.28 7.75 11.75 7.75 11.75s7.75-7.47 7.75-11.75C19.75 5.72 16.28 2.25 12 2.25zM12 12a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z" clipRule="evenodd" />
  </svg>
);


export const Hero: React.FC = () => {
  // Format phone number for display
  const formattedPhone = CONTACT_INFO.phone.replace(/(\d{5})(\d{5})/, '$1 $2');
  
  return (
    <section id="hero" className="py-24 text-center md:text-left">
      <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-slate-100">
        {NAME}
      </h1>
      <h2 className="mt-2 text-2xl md:text-3xl font-semibold text-cyan-400">
        {TITLE}
      </h2>
      <p className="mt-4 max-w-3xl mx-auto md:mx-0 text-slate-400 leading-relaxed">
        {PROFESSIONAL_SUMMARY}
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center md:justify-start gap-x-6 gap-y-4">
        <div className="inline-flex items-center gap-2 text-slate-300">
          <LocationIcon className="w-5 h-5 text-slate-500" />
          <span>{LOCATION}</span>
        </div>
        <a href={`tel:${CONTACT_INFO.phone}`} className="inline-flex items-center gap-2 text-slate-300 hover:text-cyan-400 transition-colors duration-300">
          <PhoneIcon className="w-5 h-5 text-slate-500" />
          <span>{formattedPhone}</span>
        </a>
        <a href={`mailto:${CONTACT_INFO.email}`} className="inline-flex items-center gap-2 text-slate-300 hover:text-cyan-400 transition-colors duration-300">
          <EmailIcon className="w-5 h-5 text-slate-500" />
          <span>{CONTACT_INFO.email}</span>
        </a>
        <a href={CONTACT_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-slate-300 hover:text-cyan-400 transition-colors duration-300">
          <LinkedInIcon className="w-5 h-5 text-slate-500" />
          <span>LinkedIn</span>
        </a>
      </div>
    </section>
  );
};