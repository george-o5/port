'use client';

import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

const wordVariants = {
  hidden: { y: '100%', opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 1.2,
      ease: [0.76, 0, 0.24, 1],
    },
  },
};

const subtitleVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
      ease: [0.76, 0, 0.24, 1],
      delay: 0.4,
    },
  },
};

const ctaVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
      ease: [0.76, 0, 0.24, 1],
      delay: 0.6,
    },
  },
};

export default function HomePage() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Cinematic Vignette */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/60" />
      
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-6xl mx-auto px-8 text-center"
      >
        <div className="space-y-16">
          {/* Masked Line Reveal Hero */}
          <div className="space-y-8">
            <div className="overflow-hidden">
              <motion.h1
                variants={wordVariants}
                className="text-8xl md:text-9xl lg:text-[12rem] leading-[0.9] tracking-tighter font-playfair text-white"
              >
                Kavin
              </motion.h1>
            </div>
            <div className="overflow-hidden">
              <motion.h1
                variants={wordVariants}
                className="text-8xl md:text-9xl lg:text-[12rem] leading-[0.9] tracking-tighter font-playfair text-white"
              >
                George
              </motion.h1>
            </div>
            
            <motion.div
              variants={subtitleVariants}
              className="pt-6"
            >
              <p className="text-base md:text-lg text-zinc-300 font-light tracking-[0.2em] uppercase">
                Aspiring Software Engineer · IT Undergraduate
              </p>
            </motion.div>
          </div>
          
          {/* CTA Buttons with Glass Effect */}
          <motion.div
            variants={ctaVariants}
            className="flex flex-wrap items-center justify-center gap-4 pt-4"
          >
            <a
              href="/projects"
              className="group relative px-10 py-4 bg-white text-black font-medium text-sm tracking-[0.1em] uppercase rounded-full transition-all hover:bg-zinc-100 hover:scale-[1.02] overflow-hidden"
            >
              <span className="relative z-10">View My Work</span>
              <div className="absolute inset-0 bg-gradient-to-r from-white to-zinc-200 opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
            <a
              href="/contact"
              className="glass-card px-10 py-4 text-zinc-300 font-medium text-sm tracking-[0.1em] uppercase rounded-full transition-all hover:bg-white/10 hover:border-white/20 hover:scale-[1.02]"
            >
              Connect
            </a>
            <a
              href="/resume.pdf"
              className="glass-card px-10 py-4 text-zinc-300 font-medium text-sm tracking-[0.1em] uppercase rounded-full transition-all hover:bg-white/10 hover:border-white/20 hover:scale-[1.02]"
            >
              Resume
            </a>
          </motion.div>
        </div>
      </motion.div>
      
      {/* Subtle Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
    </section>
  );
}
