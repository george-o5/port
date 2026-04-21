'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const skills = {
    languages: ['Java', 'JavaScript', 'TypeScript', 'SQL'],
    frameworks: ['Spring Boot', 'React', 'Next.js', 'Tailwind CSS'],
    concepts: ['OOP/OOSE', 'REST APIs', 'System Design', 'MySQL']
  };

  return (
    <section ref={ref} className="min-h-screen bg-[#0a0a0a] py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="font-serif text-5xl md:text-6xl text-white mb-16 tracking-tight"
        >
          About
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left Column: Bio + Status */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Status Indicator */}
            <div className="flex items-center gap-3 mb-8">
              <div className="relative">
                <div className="w-3 h-3 bg-[#10b981] rounded-full"></div>
                <div className="absolute inset-0 w-3 h-3 bg-[#10b981] rounded-full animate-ping opacity-75"></div>
              </div>
              <span className="text-[#10b981] text-sm font-medium tracking-wide">
                Available for 2026 Opportunities
              </span>
            </div>

            {/* Bio */}
            <div className="space-y-6 text-[#b0b0b0] leading-relaxed">
              <p className="text-lg">
                Software Engineer with a core focus on <span className="text-white font-medium">clean architecture</span> and{' '}
                <span className="text-white font-medium">RESTful API design</span>. Proven track record of building 
                scalable full-stack projects—from blockchain marketplaces to diagnostic SaaS platforms—using{' '}
                <span className="text-white font-medium">Java, TypeScript, and React</span>. Dedicated to solving 
                real-world problems through efficient logic, end-to-end ownership, and advanced prompt engineering techniques.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Technical Arsenal */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-10"
          >
            <h2 className="text-2xl font-semibold text-white mb-8 tracking-tight">
              Technical Arsenal
            </h2>

            <motion.div
              variants={staggerContainer}
              initial="initial"
              animate={isInView ? "animate" : "initial"}
              className="space-y-8"
            >
              {/* Languages */}
              <motion.div variants={fadeInUp} className="space-y-4">
                <h3 className="text-sm font-medium text-[#808080] uppercase tracking-wider">
                  Languages
                </h3>
                <div className="flex flex-wrap gap-3">
                  {skills.languages.map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 bg-[#1a1a1a] text-white rounded-lg text-sm font-medium 
                               border border-[#2a2a2a] hover:border-[#4a9eff] hover:bg-[#111111] 
                               transition-all duration-300 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>

              {/* Frameworks */}
              <motion.div variants={fadeInUp} className="space-y-4">
                <h3 className="text-sm font-medium text-[#808080] uppercase tracking-wider">
                  Frameworks & Tools
                </h3>
                <div className="flex flex-wrap gap-3">
                  {skills.frameworks.map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 bg-[#1a1a1a] text-white rounded-lg text-sm font-medium 
                               border border-[#2a2a2a] hover:border-[#4a9eff] hover:bg-[#111111] 
                               transition-all duration-300 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>

              {/* Core Concepts */}
              <motion.div variants={fadeInUp} className="space-y-4">
                <h3 className="text-sm font-medium text-[#808080] uppercase tracking-wider">
                  Core Concepts
                </h3>
                <div className="flex flex-wrap gap-3">
                  {skills.concepts.map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 bg-[#1a1a1a] text-white rounded-lg text-sm font-medium 
                               border border-[#2a2a2a] hover:border-[#4a9eff] hover:bg-[#111111] 
                               transition-all duration-300 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
