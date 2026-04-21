"use client";

import { motion } from "framer-motion";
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

export default function ProjectCard({ project, index }: ProjectCardProps) {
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
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
      className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 hover:shadow-2xl hover:border-blue-500 border-2 border-transparent transition-all duration-300"
    >
      <div className="flex items-start justify-between mb-4">
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
          className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 dark:from-blue-400 dark:to-purple-500 rounded-lg flex items-center justify-center text-white shadow-lg"
        >
          <Icon className="w-6 h-6" />
        </motion.div>
        <div className="flex gap-3">
          {project.github && (
            <motion.a
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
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
              className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              <ExternalIcon className="w-5 h-5" />
            </motion.a>
          )}
        </div>
      </div>
      <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
        {project.title}
      </h3>
      <p className="text-gray-600 dark:text-gray-300 mb-4">
        {project.description}
      </p>
      <div className="flex flex-wrap gap-2">
        {project.technologies.map((tech) => (
          <motion.span
            key={tech}
            whileHover={{ scale: 1.05 }}
            className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm"
          >
            {tech}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}
