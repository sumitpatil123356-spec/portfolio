import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';

const experiences = [
  {
    role: 'Intern',
    company: 'Elite Forums',
    location: 'Vasai, India',
    date: '05/2026 - 08/2026',
    responsibilities: [
      'Conducted research on the latest advancements in Artificial Intelligence technologies.',
      'Conducted research on emerging AI technologies and trends for project support.',
      'Developed new functions and applications to conduct analyses.',
      'Assisted in data collection and preprocessing for various AI projects.'
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Professional <span className="text-gradient">Experience</span></h2>
          <div className="w-20 h-1 bg-primary rounded-full mx-auto"></div>
        </motion.div>

        <div className="relative border-l-2 border-surface/50 ml-4 md:ml-0 md:pl-0">
          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative pl-8 md:pl-0 mb-12 last:mb-0"
            >
              {/* Timeline marker */}
              <div className="absolute left-[-9px] md:left-[50%] md:-ml-[9px] top-1 w-4 h-4 rounded-full bg-primary shadow-[0_0_10px_rgba(59,130,246,0.8)] z-10 hidden md:block"></div>
              <div className="absolute left-[-9px] top-1 w-4 h-4 rounded-full bg-primary shadow-[0_0_10px_rgba(59,130,246,0.8)] z-10 md:hidden"></div>

              <div className="md:w-1/2 md:pr-12 md:ml-auto md:pl-12 md:even:mr-auto md:even:ml-0 md:even:pr-0 md:even:text-right w-full">
                <div className="glass-card p-6 md:p-8 hover:border-primary/30 transition-colors duration-300">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 md:even:flex-row-reverse gap-2">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2 md:even:flex-row-reverse">
                      <Briefcase size={20} className="text-primary" />
                      {exp.role}
                    </h3>
                    <span className="text-sm text-gray-400 flex items-center gap-2 md:even:flex-row-reverse bg-surface/80 px-3 py-1 rounded-full">
                      <Calendar size={14} />
                      {exp.date}
                    </span>
                  </div>
                  
                  <div className="mb-4 md:even:text-right">
                    <span className="text-lg font-medium text-secondary">{exp.company}</span>
                    <span className="text-gray-500 mx-2">•</span>
                    <span className="text-gray-400">{exp.location}</span>
                  </div>
                  
                  <ul className="text-gray-400 space-y-2 list-none p-0">
                    {exp.responsibilities.map((req, i) => (
                      <li key={i} className="flex items-start gap-3 md:even:flex-row-reverse md:even:text-right">
                        <span className="text-primary mt-1.5 md:even:mt-1">•</span>
                        <span className="flex-1">{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
