'use client';

import { projects } from '@/lib/data/projects';
import ProjectCard from '../molecules/ProjectCard';

export default function ProjectGrid() {
  return (
    <section className="w-full max-w-5xl mx-auto px-6 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
