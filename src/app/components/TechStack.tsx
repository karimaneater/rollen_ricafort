import { Code, Database, Globe, Server } from 'lucide-react';
import { motion } from 'framer-motion';
import { TechStackCarousel } from './TechStackCarousel';

interface TechCategory {
  title: string;
  icon: React.ReactNode;
  technologies: string[];
  color: string;
}

export function TechStack() {
  const techCategories: TechCategory[] = [
    {
      title: 'Front-end',
      icon: <Globe className="w-8 h-8" />,
      color: 'from-blue-500 to-cyan-500',
      technologies: [
        'HTML',
        'CSS',
        'JavaScript',
        'React',
        'NextJS',
        'Tailwind',
        'Bootstrap',
        'JQuery',
        'BackpackPHP',
        'FilamentPHP',
      ],
    },
    {
      title: 'Back-end',
      icon: <Server className="w-8 h-8" />,
      color: 'from-orange-500 to-red-500',
      technologies: [
        'PHP',
        'NodeJS',
        'Python',
        'C',
        'C++',
        'COBOL',
        'Laravel',
        'ExpressJS',
        'REST APIs',
      ],
    },
    {
      title: 'Databases',
      icon: <Database className="w-8 h-8" />,
      color: 'from-green-500 to-emerald-500',
      technologies: ['MySQL','MsSQL','PostgreSQL', 'NoSQL','MongoDB', 'SQLite', 'Supabase'],
    },
    {
      title: 'Tools & Others',
      icon: <Code className="w-8 h-8" />,
      color: 'from-purple-500 to-pink-500',
      technologies: ['Git', 'Salesforce', 'Jira', 'WordPress', 'VS Code', 'Antigravity', 'Laragon', 'FileZilla', 'Figma','SDLC','CPanel','Active Directory','Microsoft 365', 'Google Workspace', 'Linux', 'Windows', 'MacOS'],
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="tech-stack" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-4xl text-gray-900 dark:text-white mb-12 text-center"
        >
          Tech Stack
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12"
        >
          {techCategories.map((category, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-gradient-to-br from-blue-50 to-orange-50 dark:from-blue-900/20 dark:to-orange-900/20 rounded-lg p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className={`bg-gradient-to-br ${category.color} text-white p-3 rounded-lg`}
                >
                  {category.icon}
                </div>
                <h3 className="text-2xl text-gray-900 dark:text-white">{category.title}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full text-sm hover:bg-blue-100 dark:hover:bg-blue-900/30 hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Full-width Tech Stack Carousel */}
      <TechStackCarousel />
    </section>
  );
}