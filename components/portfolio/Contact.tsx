'use client';

import { Github, Linkedin, Mail, Twitter } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const socialLinks = [
  {
    name: 'GitHub',
    icon: Github,
    href: 'https://github.com/yourusername',
    color: 'hover:text-slate-900',
  },
  {
    name: 'LinkedIn',
    icon: Linkedin,
    href: 'https://linkedin.com/in/yourusername',
    color: 'hover:text-blue-600',
  },
  {
    name: 'Twitter',
    icon: Twitter,
    href: 'https://twitter.com/yourusername',
    color: 'hover:text-sky-500',
  },
  {
    name: 'Email',
    icon: Mail,
    href: 'mailto:your.email@example.com',
    color: 'hover:text-cyan-600',
  },
];

export function Contact() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-20 lg:py-32 bg-white"
    >
      <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <div
          className={`transition-all duration-1000 ${
            isVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Get In Touch
          </h2>
          <div className="w-20 h-1 bg-cyan-600 mb-12 mx-auto" />

          <p className="text-lg text-slate-600 leading-relaxed mb-12 max-w-2xl mx-auto">
            I'm currently looking for new opportunities and my inbox is always
            open. Whether you have a question or just want to say hi, I'll try
            my best to get back to you!
          </p>

          <a
            href="mailto:your.email@example.com"
            className="inline-block px-8 py-4 bg-cyan-600 text-white font-medium rounded-lg hover:bg-cyan-700 transition-all hover:shadow-lg hover:scale-105 mb-16"
          >
            Say Hello
          </a>

          <div className="flex justify-center items-center space-x-6 mb-8">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-3 rounded-full bg-slate-100 text-slate-600 transition-all hover:scale-110 ${link.color}`}
                aria-label={link.name}
              >
                <link.icon size={24} />
              </a>
            ))}
          </div>

          <p className="text-sm text-slate-500">
            Designed & Built by Your Name
          </p>
        </div>
      </div>
    </section>
  );
}
