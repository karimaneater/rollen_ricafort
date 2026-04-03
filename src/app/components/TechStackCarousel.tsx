import { motion } from 'motion/react';

export function TechStackCarousel() {
  const technologies = [
    { name: 'React', color: 'text-cyan-500' },
    { name: 'TypeScript', color: 'text-blue-600' },
    { name: 'JavaScript', color: 'text-yellow-500' },
    { name: 'Node.js', color: 'text-green-600' },
    { name: 'PHP', color: 'text-purple-600' },
    { name: 'Laravel', color: 'text-red-500' },
    { name: 'MySQL', color: 'text-blue-500' },
    { name: 'Tailwind CSS', color: 'text-cyan-400' },
    { name: 'Next.js', color: 'text-gray-900 dark:text-white' },
    { name: 'Git', color: 'text-orange-600' },
    { name: 'VS Code', color: 'text-blue-500' },
    { name: 'Laragon', color: 'text-blue-400' },
    { name: 'FileZilla', color: 'text-red-600' },
    { name: 'Figma', color: 'text-purple-500' },
    { name: 'Jira', color: 'text-blue-600' },
    { name: 'WordPress', color: 'text-blue-700' },
    { name: 'Antigravity', color: 'text-blue-800' },
  ];

  // Duplicate the array for seamless loop
  const duplicatedTechnologies = [...technologies, ...technologies];

  return (
    <div className="overflow-hidden py-12 bg-gradient-to-r from-blue-50 via-white to-orange-50 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800">
      <div className="relative">
        <motion.div
          className="flex gap-8"
          animate={{
            x: [0, -50 * technologies.length],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: 'loop',
              duration: 30,
              ease: 'linear',
            },
          }}
        >
          {duplicatedTechnologies.map((tech, index) => (
            <div
              key={index}
              className="flex-shrink-0 px-6 py-3 bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700"
            >
              <span className={`font-semibold ${tech.color} whitespace-nowrap`}>
                {tech.name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
