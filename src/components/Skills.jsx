import { motion } from 'framer-motion';
import { Database, LineChart, Code, BrainCircuit, ListChecks, Activity } from 'lucide-react';

const skills = [
  { name: 'Machine Learning', icon: <BrainCircuit className="text-primary" size={32} /> },
  { name: 'Data Preprocessing', icon: <Database className="text-secondary" size={32} /> },
  { name: 'Data Analysis', icon: <Activity className="text-blue-400" size={32} /> },
  { name: 'Statistical Analysis', icon: <LineChart className="text-purple-400" size={32} /> },
  { name: 'Software Testing', icon: <Code className="text-green-400" size={32} /> },
  { name: 'Task Coordination', icon: <ListChecks className="text-orange-400" size={32} /> },
];

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="skills" className="py-24 relative bg-surface/20">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Technical <span className="text-gradient">Skills</span></h2>
          <div className="w-20 h-1 bg-secondary rounded-full mx-auto"></div>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 gap-6"
        >
          {skills.map((skill, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              whileHover={{ y: -5, scale: 1.02 }}
              className="glass-card p-6 flex flex-col items-center text-center gap-4 group hover:bg-surface/60 transition-all duration-300 border-t border-white/5 shadow-xl hover:shadow-primary/10"
            >
              <div className="p-4 rounded-2xl bg-surface/50 group-hover:scale-110 transition-transform duration-300">
                {skill.icon}
              </div>
              <h3 className="font-medium text-gray-200 group-hover:text-white transition-colors">{skill.name}</h3>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
