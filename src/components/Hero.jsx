import { motion } from 'framer-motion';
import { ArrowRight, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute top-[20%] left-[10%] w-72 h-72 bg-primary/20 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-blob" />
      <div className="absolute top-[30%] right-[10%] w-72 h-72 bg-secondary/20 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-blob" style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-[20%] left-[40%] w-72 h-72 bg-purple-500/20 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-blob" style={{ animationDelay: '4s' }} />

      <div className="container mx-auto px-6 md:px-12 max-w-6xl z-10">
        <div className="flex flex-col md:flex-row items-center gap-12">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center md:text-left"
          >
            <h2 className="text-xl md:text-2xl font-medium text-gray-400 mb-4">Hello, I'm</h2>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
              Sumit <span className="text-gradient">Patil</span>
            </h1>
            
            <div className="h-12 mb-6">
              <p className="text-xl md:text-2xl text-gray-300">
                Driven Intern focusing on <span className="text-primary font-semibold">Machine Learning & AI</span>.
              </p>
            </div>
            
            <p className="text-gray-400 max-w-lg mx-auto md:mx-0 mb-10 text-lg">
              Experienced in data preprocessing and application development, contributing to impactful AI projects and research.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start mb-10">
              <a href="#projects" className="px-8 py-3 bg-white text-gray-900 rounded-full font-medium hover:bg-gray-100 transition-colors flex items-center gap-2 group">
                View Projects
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#contact" className="px-8 py-3 bg-surface border border-white/10 text-white rounded-full font-medium hover:bg-white/5 transition-colors flex items-center gap-2">
                <Mail size={18} />
                Contact Me
              </a>
            </div>

            <div className="flex items-center gap-6 justify-center md:justify-start">
              <a href="https://github.com/sumitpatil123356-spec" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <FaGithub size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <FaLinkedin size={24} />
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 flex justify-center md:justify-end"
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary to-secondary rounded-full blur-2xl opacity-20"></div>
              <div className="absolute inset-0 bg-surface border border-white/10 rounded-full overflow-hidden flex items-center justify-center p-2 glass">
                <div className="w-full h-full bg-[#111] rounded-full flex items-center justify-center text-7xl font-bold text-gray-700">
                  SP
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
