'use client';

import { ArrowDown } from 'lucide-react';
import { useEffect, useState } from 'react';

export function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToNextSection = () => {
    const passionSection = document.getElementById('passion');
    if (passionSection) {
      passionSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-cyan-50 relative"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 text-center">
        <div
          className={`transition-all duration-1000 ${
            isVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-10'
          }`}
        >
          <p className="text-cyan-600 font-medium text-lg mb-4">
            Hi, my name is
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-slate-900 mb-6">
            Your Name
          </h1>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-slate-600 mb-8">
            I build things for the web.
          </h2>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed mb-12">
            I'm a software engineering undergraduate passionate about creating
            exceptional digital experiences. Currently focused on building
            accessible, human-centered products.
          </p>
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              const projectsSection = document.getElementById('projects');
              if (projectsSection) {
                projectsSection.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="inline-block px-8 py-4 bg-cyan-600 text-white font-medium rounded-lg hover:bg-cyan-700 transition-all hover:shadow-lg hover:scale-105"
          >
            View My Work
          </a>
        </div>
      </div>

      <button
        onClick={scrollToNextSection}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-400 hover:text-cyan-600 transition-colors animate-bounce"
        aria-label="Scroll to next section"
      >
        <ArrowDown size={32} />
      </button>
    </section>
  );
}
