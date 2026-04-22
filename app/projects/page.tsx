'use client';

import { motion } from 'framer-motion';
import ProjectGrid from '@/components/organisms/ProjectGrid';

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

export default function ProjectsPage() {
  return (
    <main className="min-h-screen pt-32 pb-24">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-6xl mx-auto px-8"
      >
        <div className="overflow-hidden mb-20">
          <motion.h1
            variants={headerVariants}
            className="text-6xl md:text-7xl font-playfair tracking-tighter text-white text-center"
          >
            Selected Work
          </motion.h1>
        </div>
        <ProjectGrid />
      </motion.div>
    </main>
  );
}
