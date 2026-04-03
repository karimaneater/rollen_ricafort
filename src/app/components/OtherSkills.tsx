import { motion } from 'motion/react';
import { Server, Wifi, Cable, Terminal } from 'lucide-react';

interface Skill {
  name: string;
  icon: React.ReactNode;
  description: string;
}

export function OtherSkills() {
  const skills: Skill[] = [
    {
      name: 'Server Setup',
      icon: <Server className="w-8 h-8" />,
      description: 'Configuration and deployment of web servers and hosting environments',
    },
    {
      name: 'Access Point Configuration',
      icon: <Wifi className="w-8 h-8" />,
      description: 'Setting up and managing wireless access points and network infrastructure',
    },
    {
      name: 'Cable Management',
      icon: <Cable className="w-8 h-8" />,
      description: 'Organizing and maintaining structured cabling systems',
    },
    {
      name: 'Bash/Shell Scripting',
      icon: <Terminal className="w-8 h-8" />,
      description: 'Writing automation scripts for system administration and DevOps tasks',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="other-skills" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl text-gray-900 dark:text-white mb-4 text-center">
            Hardware & Networking
          </h2>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
            Technical skills in infrastructure setup and system administration
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-gradient-to-br from-blue-50 to-orange-50 dark:from-blue-900/20 dark:to-orange-900/20 rounded-lg p-6 hover:shadow-lg transition-all hover:-translate-y-1"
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
