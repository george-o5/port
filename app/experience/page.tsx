'use client';

import { motion } from 'framer-motion';
import ExperienceTimeline from '@/components/organisms/ExperienceTimeline';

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

const badgeVariants = {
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

export default function ExperiencePage() {
  return (
    <div className="min-h-screen py-24 px-8">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-4xl mx-auto"
      >
        <div className="overflow-hidden mb-20">
          <motion.h1
            variants={headerVariants}
            className="text-6xl md:text-7xl font-playfair tracking-tighter text-center text-white"
          >
            Professional Path
          </motion.h1>
        </div>
        
        <ExperienceTimeline />

        <div className="mt-24 text-center overflow-hidden">
          <motion.div
            variants={badgeVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="inline-flex items-center gap-3 px-6 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full"
          >
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-zinc-300 tracking-widest uppercase font-mono">
              Looking for 2026 Full-time/Internship roles
            </span>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
