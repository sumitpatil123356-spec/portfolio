import { motion } from 'framer-motion';
import { BookOpen, GraduationCap } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About <span className="text-gradient">Me</span></h2>
          <div className="w-20 h-1 bg-primary rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-2xl font-semibold mb-6 flex items-center gap-3">
              <BookOpen className="text-primary" />
              Professional Summary
            </h3>
            <p className="text-gray-400 leading-relaxed text-lg mb-6">
              I am a driven intern with a strong focus on Machine Learning and Artificial Intelligence research. I possess experience in data preprocessing and application development.
            </p>
            <p className="text-gray-400 leading-relaxed text-lg">
              My passion lies in exploring emerging technologies and contributing to impactful AI projects. I thrive in environments that challenge me to solve complex problems and develop innovative solutions.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="glass-card p-8"
          >
            <h3 className="text-2xl font-semibold mb-6 flex items-center gap-3">
              <GraduationCap className="text-secondary" />
              Education
            </h3>
            
            <div className="relative border-l border-gray-700 pl-6 pb-6">
              <div className="absolute w-3 h-3 bg-secondary rounded-full -left-[6.5px] top-2 shadow-[0_0_10px_rgba(139,92,246,0.8)]"></div>
              <h4 className="text-xl font-medium text-white">High School Diploma</h4>
              <p className="text-primary mt-1">Bhausaheb Vartak Polytechnic</p>
              <p className="text-gray-400 text-sm mt-2">Vasai, India</p>
            </div>
            
          </motion.div>
        </div>
      </div>
    </section>
  );
}
