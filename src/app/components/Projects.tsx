import { motion } from 'motion/react';
import { FolderGit2, Plus } from 'lucide-react';
import devImg from '../../assets/images/devstruggles_img.png';

export function Projects() {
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="projects" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl text-gray-900 dark:text-white mb-4 text-center">
            Projects
          </h2>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
            A showcase of my recent work and personal projects
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {/* Placeholder for future projects */}
          <motion.div
            variants={itemVariants}
            className="bg-gradient-to-br from-blue-50 to-orange-50 dark:from-blue-900/20 dark:to-orange-900/20 rounded-lg p-8 border-2 border-dashed border-gray-300 dark:border-gray-700 flex flex-col items-center justify-center min-h-[280px] hover:border-blue-500 dark:hover:border-blue-400 transition-all group"
          >
            <div className="bg-white dark:bg-gray-800 rounded-full p-4 mb-4 group-hover:scale-110 transition-transform">
              <Plus className="w-8 h-8 text-gray-400 dark:text-gray-500" />
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-center">
              Projects coming soon...
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="bg-gradient-to-br from-blue-50 to-orange-50 dark:from-blue-900/20 dark:to-orange-900/20 rounded-lg p-8 border-2 border-dashed border-gray-300 dark:border-gray-700 flex flex-col items-center justify-center min-h-[280px] opacity-50"
          >
            <FolderGit2 className="w-12 h-12 text-gray-400 dark:text-gray-500 mb-2" />
            <p className="text-gray-400 dark:text-gray-500 text-sm">Placeholder</p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="bg-gradient-to-br from-blue-50 to-orange-50 dark:from-blue-900/20 dark:to-orange-900/20 rounded-lg p-8 border-2 border-dashed border-gray-300 dark:border-gray-700 flex flex-col items-center justify-center min-h-[280px] group relative overflow-hidden hover:border-blue-500 dark:hover:border-blue-400 transition-all"
            style={{
              backgroundImage: `url(${devImg})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            {/* Dark overlay for better text readability */}
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
            
            <div className="relative z-10 text-center">
              {/* <FolderGit2 className="w-12 h-12 text-white mb-2 mx-auto" /> */}
              <a 
                href="https://devstruggles.vercel.app/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-white font-semibold text-sm hover:text-blue-300 transition-colors"
              >
                DevStruggles
              </a>
              <p className="text-white/80 text-xs mt-2">Share Code Struggles</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
