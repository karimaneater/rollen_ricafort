import { GraduationCap, Calendar, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

export function Education() {
  return (
    <section id="education" className="py-20 bg-gradient-to-br from-blue-50 to-orange-50 dark:from-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-4xl text-gray-900 dark:text-white mb-12 text-center"
        >
          Education
        </motion.h2>

        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white dark:bg-gray-800 rounded-lg p-8 hover:shadow-xl transition-shadow"
          >
            <div className="flex items-start gap-4">
              <div className="bg-gradient-to-br from-blue-500 to-orange-500 text-white p-4 rounded-lg">
                <GraduationCap className="w-10 h-10" />
              </div>

              <div className="flex-1">
                <h3 className="text-2xl text-gray-900 dark:text-white mb-2">
                  Bachelor of Science in Information Technology
                </h3>

                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 mb-4">
                  <div className="flex items-center gap-2 text-blue-700 dark:text-blue-400">
                    <MapPin size={18} />
                    <span>Polytechnic University of the Philippines</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                    <Calendar size={18} />
                    <span>2019 - 2025</span>
                  </div>
                </div>

                <p className="text-gray-600 dark:text-gray-400">
                  Completed a comprehensive program focusing on software development,
                  database management, web technologies, and modern programming practices.
                  Gained hands-on experience through internships and real-world projects.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}