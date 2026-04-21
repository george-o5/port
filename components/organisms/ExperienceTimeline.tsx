'use client';

import { motion } from 'framer-motion';

interface ExperienceEntry {
  role: string;
  company: string;
  location: string;
  duration: string;
  achievements: string[];
}

const experiences: ExperienceEntry[] = [
  {
    role: 'Software Engineer Intern',
    company: 'Gem3s Technologies',
    location: 'Remote',
    duration: 'Jun 2025 – Jul 2025',
    achievements: [
      'Developed a full-stack CRUD web application using RESTful API architecture, handling structured request-response cycles with proper HTTP methods and status codes',
      'Built an Online Library Management System applying OOP and OOSE principles; designed modular service, repository, and controller layers for books, users, and transactions',
      'Worked on backend integration, data modelling, and debugging in a real-world codebase; documented root causes and resolutions for encountered bugs',
    ],
  },
];

export default function ExperienceTimeline() {
  return (
    <div className="relative max-w-4xl mx-auto">
      {experiences.map((exp, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: index * 0.2 }}
          className="relative pl-12 pb-16 last:pb-0"
        >
          <div className="absolute left-0 top-2 w-4 h-4 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 shadow-lg shadow-blue-500/50 animate-pulse" />
          
          {index < experiences.length - 1 && (
            <div className="absolute left-[7px] top-6 bottom-0 w-0.5 bg-gradient-to-b from-gray-700 to-transparent" />
          )}

          <div className="space-y-3">
            <div>
              <h3 className="text-2xl font-semibold text-white mb-1">
                {exp.role}
              </h3>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-gray-400 text-sm">
                <span className="font-medium text-gray-300">{exp.company}</span>
                <span>•</span>
                <span>{exp.location}</span>
                <span>•</span>
                <span>{exp.duration}</span>
              </div>
            </div>

            <ul className="space-y-3 text-gray-300 leading-relaxed">
              {exp.achievements.map((achievement, i) => (
                <li key={i} className="flex gap-3">
                  <span className="text-blue-400 mt-1.5 flex-shrink-0">▹</span>
                  <span>{achievement}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
