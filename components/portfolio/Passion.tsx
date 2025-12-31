'use client';

import { Code2, Palette, Rocket, Users } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const passions = [
  {
    icon: Code2,
    title: 'Clean Code',
    description:
      'Writing maintainable, scalable code that stands the test of time.',
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description:
      'Crafting beautiful interfaces with exceptional user experiences.',
  },
  {
    icon: Rocket,
    title: 'Innovation',
    description:
      'Exploring cutting-edge technologies and pushing boundaries.',
  },
  {
    icon: Users,
    title: 'Collaboration',
    description:
      'Working with teams to build products that make a difference.',
  },
];

const skills = [
  'JavaScript',
  'TypeScript',
  'React',
  'Next.js',
  'Node.js',
  'Python',
  'SQL',
  'MongoDB',
  'Git',
  'Docker',
  'AWS',
  'Tailwind CSS',
];

export function Passion() {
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
      id="passion"
      ref={sectionRef}
      className="py-20 lg:py-32 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div
          className={`transition-all duration-1000 ${
            isVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            About Me
          </h2>
          <div className="w-20 h-1 bg-cyan-600 mb-12" />

          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <div>
              <p className="text-lg text-slate-600 leading-relaxed mb-6">
                Hello! I'm a passionate software engineering undergraduate with
                a love for building things that live on the internet. My
                journey into development started when I created my first "Hello
                World" program, and I've been hooked ever since.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed mb-6">
                I enjoy working on projects that challenge me to learn new
                technologies and solve complex problems. My goal is to create
                software that not only functions flawlessly but also provides an
                exceptional user experience.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                When I'm not coding, you can find me exploring new technologies,
                contributing to open source, or learning about the latest
                developments in web development and software engineering.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-slate-900 mb-6">
                Technologies I work with:
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {skills.map((skill, index) => (
                  <div
                    key={skill}
                    className="flex items-center space-x-2 text-slate-700"
                    style={{
                      animationDelay: `${index * 50}ms`,
                    }}
                  >
                    <div className="w-2 h-2 bg-cyan-600 rounded-full" />
                    <span className="text-sm font-medium">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {passions.map((passion, index) => (
              <div
                key={passion.title}
                className="p-6 rounded-xl bg-slate-50 hover:bg-cyan-50 transition-all hover:shadow-lg hover:-translate-y-1 group"
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                <passion.icon className="w-10 h-10 text-cyan-600 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  {passion.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {passion.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
