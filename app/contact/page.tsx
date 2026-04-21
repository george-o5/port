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
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSuccess(true);
    
    // Reset form after 3 seconds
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

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <main className="max-w-7xl mx-auto px-6 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left Side - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
              Let's build<br />something
            </h1>
            
            <div className="space-y-6 text-lg">
              <div>
                <p className="text-[#808080] mb-2">Email</p>
                <a 
                  href="mailto:kavingeorge2005@gmail.com"
                  className="text-[#4a9eff] hover:text-[#3d8bdb] transition-colors duration-300 underline decoration-1 underline-offset-4"
                >
                  kavingeorge2005@gmail.com
                </a>
              </div>
              
              <div>
                <p className="text-[#808080] mb-2">Phone</p>
                <a 
                  href="tel:+917200749277"
                  className="text-[#4a9eff] hover:text-[#3d8bdb] transition-colors duration-300 underline decoration-1 underline-offset-4"
                >
                  +91 7200749277
                </a>
              </div>
              
              <div>
                <p className="text-[#808080] mb-2">LinkedIn</p>
                <a 
                  href="https://www.linkedin.com/in/kavin-george-24a364293/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#4a9eff] hover:text-[#3d8bdb] transition-colors duration-300 underline decoration-1 underline-offset-4"
                >
                  linkedin.com/in/kavin-george
                </a>
              </div>
              
              <div>
                <p className="text-[#808080] mb-2">GitHub</p>
                <a 
                  href="https://github.com/george-o5"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#4a9eff] hover:text-[#3d8bdb] transition-colors duration-300 underline decoration-1 underline-offset-4"
                >
                  github.com/george-o5
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm text-[#b0b0b0] mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-4 py-3 text-white placeholder-[#808080] focus:outline-none focus:border-[#4a9eff] transition-colors duration-300"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm text-[#b0b0b0] mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-4 py-3 text-white placeholder-[#808080] focus:outline-none focus:border-[#4a9eff] transition-colors duration-300"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm text-[#b0b0b0] mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-4 py-3 text-white placeholder-[#808080] focus:outline-none focus:border-[#4a9eff] transition-colors duration-300 resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting || isSuccess}
                className="w-full bg-[#4a9eff] hover:bg-[#3d8bdb] text-white font-medium py-3 px-6 rounded-lg transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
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
            </form>
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#2a2a2a] py-8">
        <div className="max-w-7xl mx-auto px-6 text-center text-[#808080] text-sm">
          © 2026 Kavin George — Aspiring Software Engineer.
        </div>
      </footer>
    </div>
  );
}
