import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const projectsDirectory = path.join(process.cwd(), 'projects');

export interface Project {
  slug: string;
  title: string;
  description: string;
  image: string;
  technologies: string;
  github?: string;
  demo?: string;
  featured: boolean;
  order: number;
  content: string;
}

export function getAllProjects(): Project[] {
  if (!fs.existsSync(projectsDirectory)) {
    return [];
  }

  const fileNames = fs.readdirSync(projectsDirectory);
  const allProjectsData = fileNames
    .filter((fileName) => fileName.endsWith('.md'))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, '');
      const fullPath = path.join(projectsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const { data, content } = matter(fileContents);

      return {
        slug,
        title: data.title || '',
        description: data.description || '',
        image: data.image || '',
        technologies: data.technologies || '',
        github: data.github,
        demo: data.demo,
        featured: data.featured || false,
        order: data.order || 999,
        content,
      };
    });

  return allProjectsData.sort((a, b) => a.order - b.order);
}

export function getFeaturedProjects(): Project[] {
  const allProjects = getAllProjects();
  return allProjects.filter((project) => project.featured);
}
