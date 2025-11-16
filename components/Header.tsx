import React, { useState, useEffect } from 'react';
import { NAME } from '../constants';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  const navLinks = [
    { href: '#experience', label: 'Experience' },
    { href: '#projects', label: 'Projects' },
    { href: '#skills', label: 'Skills' },
    { href: '#education', label: 'Education' },
    { href: '#hero', label: 'Contact' },
  ];

  useEffect(() => {
    const sections = navLinks.map(link => document.getElementById(link.href.slice(1)));

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);

      const scrollPosition = window.scrollY;
      const headerOffset = 70; // A little more than h-16 (64px)
      
      let currentSectionId = '';

      if (scrollPosition < sections[0]!.offsetTop - headerOffset) {
          currentSectionId = '#hero';
      } else {
          for (let i = sections.length - 1; i >= 0; i--) {
              const section = sections[i];
              if (section && section.offsetTop - headerOffset <= scrollPosition) {
                  currentSectionId = `#${section.id}`;
                  break;
              }
          }
      }
      setActiveSection(currentSectionId);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.slice(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
        const headerOffset = 64; // h-16 from header
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
  };

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-900/80 backdrop-blur-sm shadow-lg' : 'bg-transparent'}`}>
      <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({top: 0, behavior: 'smooth'})}} className="text-xl font-bold text-slate-200 hover:text-cyan-400 transition-colors">
            {NAME}
          </a>
          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <a 
                key={link.href} 
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`text-sm font-medium transition-colors ${activeSection === link.href ? 'text-cyan-400' : 'text-slate-400 hover:text-cyan-400'}`}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};