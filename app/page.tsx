import { Navigation } from '@/components/portfolio/Navigation';
import { Hero } from '@/components/portfolio/Hero';
import { Passion } from '@/components/portfolio/Passion';
import { Projects } from '@/components/portfolio/Projects';
import { Contact } from '@/components/portfolio/Contact';
import { getAllProjects } from '@/lib/markdown';

export default function Home() {
  const projects = getAllProjects();

  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <Passion />
      <Projects projects={projects} />
      <Contact />
    </main>
  );
}
