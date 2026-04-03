import { Brain, Target, ListChecks, Users, Heart, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

interface Skill {
  name: string;
  icon: React.ReactNode;
  description: string;
}

export function SoftSkills() {
  const skills: Skill[] = [
    {
      name: 'Stress Management',
      icon: <Brain className="w-8 h-8" />,
      description: 'Ability to maintain composure and productivity under pressure',
    },
    {
      name: 'Problem Solving',
      icon: <Zap className="w-8 h-8" />,
      description: 'Analytical thinking to identify and resolve complex issues',
    },
    {
      name: 'Multitasking',
      icon: <ListChecks className="w-8 h-8" />,
      description: 'Efficiently managing multiple projects and priorities simultaneously',
    },
    {
      name: 'Goal-Oriented',
      icon: <Target className="w-8 h-8" />,
      description: 'Focused on achieving objectives and delivering results',
    },
    {
      name: 'Team Player',
      icon: <Users className="w-8 h-8" />,
      description: 'Collaborative approach to working with diverse teams',
    },
    {
      name: 'Empathy',
      icon: <Heart className="w-8 h-8" />,
      description: 'Understanding and addressing the needs of users and colleagues',
    },
  ];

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
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="soft-skills" className="py-20 bg-gradient-to-br from-orange-50 to-blue-50 dark:from-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-4xl text-gray-900 dark:text-white mb-12 text-center"
        >
          Soft Skills
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              className="bg-white dark:bg-gray-800 rounded-lg p-6 hover:shadow-lg transition-all"
            >
              <div className="flex items-center gap-4 mb-3">
                <div className="text-blue-700 dark:text-blue-400">{skill.icon}</div>
                <h3 className="text-xl text-gray-900 dark:text-white">{skill.name}</h3>
              </div>
              <p className="text-gray-600 dark:text-gray-400">{skill.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}