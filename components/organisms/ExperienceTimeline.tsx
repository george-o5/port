'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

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

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const headerVariants = {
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

const detailsVariants = {
  hidden: { opacity: 0, x: -100 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 1.0,
      ease: [0.76, 0, 0.24, 1],
    },
  },
};

export default function ExperienceTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <div ref={containerRef} className="relative max-w-3xl mx-auto">
      {/* Cinematic Glowing Line */}
      <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-white/5">
        <motion.div
          style={{ height: lineHeight }}
          className="w-full bg-gradient-to-b from-white via-white/80 to-white/40 shadow-[0_0_20px_rgba(255,255,255,0.5)]"
        />
      </div>

      <div className="pl-12">
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="relative pb-20 last:pb-0"
          >
            {/* Timeline Dot */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
              className="absolute -left-[47px] top-2 w-4 h-4 rounded-full bg-white shadow-[0_0_20px_rgba(255,255,255,0.8)] border-2 border-[#030303]"
            />

            <div className="space-y-8">
              <div className="overflow-hidden">
                <motion.div variants={headerVariants} className="space-y-3">
                  <h3 className="text-4xl font-playfair tracking-tighter text-white">
                    {exp.role}
                  </h3>
                  <div className="flex flex-wrap gap-x-3 gap-y-1 text-zinc-500 text-xs tracking-[0.2em] uppercase">
                    <span className="text-zinc-300">{exp.company}</span>
                    <span>·</span>
                    <span>{exp.location}</span>
                    <span>·</span>
                    <span>{exp.duration}</span>
                  </div>
                </motion.div>
              </div>

              <div className="overflow-hidden">
                <motion.div variants={detailsVariants} className="space-y-4">
                  <div className="h-px bg-white/10 w-full" />
                  <ul className="space-y-4 text-zinc-300 leading-relaxed">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i} className="flex gap-4">
                        <span className="text-white/40 mt-1.5 flex-shrink-0">—</span>
                        <span className="text-[15px]">{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
