import { Mail, MapPin, Phone, Linkedin, Github } from 'lucide-react';
import { motion } from 'framer-motion';

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-orange-50 dark:from-gray-900 dark:to-gray-800 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="text-5xl sm:text-6xl lg:text-7xl mb-4 text-gray-900 dark:text-white"
          >
            &lt;<span className="text-blue-700 dark:text-blue-400">Rollen Ricafort</span>/&gt;
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
            className="text-2xl sm:text-3xl text-gray-700 dark:text-gray-300 mb-8"
          >
            Software Engineer
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
            className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-8"
          >
            Passionate about building robust web applications with modern technologies.
            Experienced in full-stack development with a focus on creating efficient,
            scalable solutions.
          </motion.p>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: 'easeOut' }}
            className="flex flex-wrap justify-center gap-6 text-gray-600 dark:text-gray-400 mb-8"
          >
            <a
              href="tel:09307577886"
              className="flex items-center gap-2 hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
            >
              <Phone size={20} />
              <span>09307577886</span>
            </a>
            <a
              href="mailto:rollenricafort011@gmail.com"
              className="flex items-center gap-2 hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
            >
              <Mail size={20} />
              <span>rollenricafort011@gmail.com</span>
            </a>
            <div className="flex items-center gap-2">
              <MapPin size={20} />
              <span>Rodriguez, Rizal | Philippines</span>
            </div>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex justify-center gap-4"
          >
            <a
              href="https://www.linkedin.com/in/rollen-ricafort-5521a8257"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white dark:bg-gray-800 rounded-full text-blue-700 dark:text-blue-400 hover:bg-blue-700 hover:text-white dark:hover:bg-blue-600 transition-all hover:scale-110 shadow-md"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="https://github.com/karimaneater"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white dark:bg-gray-800 rounded-full text-gray-800 dark:text-gray-200 hover:bg-gray-800 hover:text-white dark:hover:bg-gray-700 transition-all hover:scale-110 shadow-md"
            >
              <Github size={24} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}