"use client";

import { motion } from "framer-motion";
import { useState, useRef, MouseEvent } from "react";
import * as Icons from "lucide-react";

interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  icon: string;
  github?: string;
  demo?: string;
}

interface ProjectCardProps {
  project: Project;
  index: number;
}

const cardVariants = {
  hidden: { opacity: 0, y: 100 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.2,
      ease: [0.76, 0, 0.24, 1],
    },
  },
};

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const GithubIcon = Icons.Github || Icons.Code;
  const ExternalIcon = Icons.ExternalLink || Icons.Globe;

  const iconMap: Record<string, any> = {
    AgriTrack: Icons.Leaf || Icons.Folder,
    ScreenSense: Icons.Brain || Icons.Folder,
    StockPulse: Icons.Package || Icons.Folder,
    "Hand-2-Plate": Icons.Heart || Icons.Folder,
    Portfolio: Icons.Code || Icons.Folder,
    DataLens: Icons.BarChart3 || Icons.Folder,
  };

  const Icon = iconMap[project.title] || Icons.Folder;

  return (
    <div className="overflow-hidden">
      <motion.div
        ref={cardRef}
        variants={cardVariants}
        onMouseMove={handleMouseMove}
        className="spotlight-card group relative glass-card rounded-2xl p-8 hover:border-white/20 transition-all duration-500"
        style={{
          '--mouse-x': `${mousePosition.x}px`,
          '--mouse-y': `${mousePosition.y}px`,
        } as React.CSSProperties}
      >
        <div className="relative z-10">
          <div className="flex items-start justify-between mb-6">
            <div className="w-14 h-14 bg-gradient-to-br from-white/10 to-white/5 rounded-xl flex items-center justify-center border border-white/10 group-hover:border-white/20 transition-colors">
              <Icon className="w-7 h-7 text-white/80" />
            </div>
            <div className="flex gap-3">
              {project.github && (
                <motion.a
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-400 hover:text-white transition-colors"
                >
                  <GithubIcon className="w-5 h-5" />
                </motion.a>
              )}
              {project.demo && (
                <motion.a
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-400 hover:text-white transition-colors"
                >
                  <ExternalIcon className="w-5 h-5" />
                </motion.a>
              )}
            </div>
          </div>
          
          <h3 className="text-2xl font-playfair tracking-tighter mb-3 text-white">
            {project.title}
          </h3>
          <p className="text-zinc-300 mb-6 leading-relaxed">
            {project.description}
          </p>
          
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 bg-white/5 border border-white/10 text-zinc-300 rounded-full text-xs tracking-[0.15em] uppercase"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
