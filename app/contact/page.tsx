'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSuccess(true);
    
    setTimeout(() => {
      setIsSuccess(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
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

  return (
    <div className="min-h-screen">
      <main className="max-w-6xl mx-auto px-8 py-32">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid lg:grid-cols-2 gap-20 lg:gap-32"
        >
          <div className="space-y-10">
            <div className="overflow-hidden">
              <motion.h1
                variants={itemVariants}
                className="text-6xl lg:text-7xl font-playfair tracking-tighter leading-tight"
              >
                Let's build<br />something
              </motion.h1>
            </div>
            
            <div className="overflow-hidden">
              <motion.div variants={itemVariants} className="space-y-8 text-base">
                <div>
                  <p className="text-zinc-500 mb-2 text-xs tracking-widest uppercase font-mono">Email</p>
                  <a 
                    href="mailto:kavingeorge2005@gmail.com"
                    className="text-white hover:text-zinc-300 transition-colors"
                  >
                    kavingeorge2005@gmail.com
                  </a>
                </div>
                
                <div>
                  <p className="text-zinc-500 mb-2 text-xs tracking-widest uppercase font-mono">Phone</p>
                  <a 
                    href="tel:+917200749277"
                    className="text-white hover:text-zinc-300 transition-colors"
                  >
                    +91 7200749277
                  </a>
                </div>
                
                <div>
                  <p className="text-zinc-500 mb-2 text-xs tracking-widest uppercase font-mono">LinkedIn</p>
                  <a 
                    href="https://www.linkedin.com/in/kavin-george-24a364293/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-zinc-300 transition-colors"
                  >
                    linkedin.com/in/kavin-george
                  </a>
                </div>
                
                <div>
                  <p className="text-zinc-500 mb-2 text-xs tracking-widest uppercase font-mono">GitHub</p>
                  <a 
                    href="https://github.com/george-o5"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-zinc-300 transition-colors"
                  >
                    github.com/george-o5
                  </a>
                </div>
              </motion.div>
            </div>
          </div>

          <div className="overflow-hidden">
            <motion.form
              variants={itemVariants}
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              <div>
                <label htmlFor="name" className="block text-xs text-zinc-500 mb-3 tracking-widest uppercase font-mono">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl px-5 py-4 text-white placeholder-zinc-500 focus:outline-none focus:border-white/30 transition-all"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-xs text-zinc-500 mb-3 tracking-widest uppercase font-mono">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl px-5 py-4 text-white placeholder-zinc-500 focus:outline-none focus:border-white/30 transition-all"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs text-zinc-500 mb-3 tracking-widest uppercase font-mono">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl px-5 py-4 text-white placeholder-zinc-500 focus:outline-none focus:border-white/30 transition-all resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting || isSuccess}
                className="w-full bg-white text-black font-medium py-4 px-6 rounded-full transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:bg-zinc-200"
                whileHover={{ scale: isSubmitting || isSuccess ? 1 : 1.02 }}
                whileTap={{ scale: isSubmitting || isSuccess ? 1 : 0.98 }}
              >
                {isSuccess ? (
                  <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center justify-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Message Sent!
                  </motion.span>
                ) : isSubmitting ? (
                  'Sending...'
                ) : (
                  'Send'
                )}
              </motion.button>
            </motion.form>
          </div>
        </motion.div>
      </main>

      <footer className="border-t border-white/5 py-8">
        <div className="max-w-6xl mx-auto px-8 text-center text-zinc-500 text-sm tracking-wide">
          © 2026 Kavin George — Aspiring Software Engineer.
        </div>
      </footer>
    </div>
  );
}
