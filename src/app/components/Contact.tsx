import { motion } from 'framer-motion';
import { useForm } from '@formspree/react';
import { useEffect } from 'react';
export function Contact() {

  const [state, handleSubmit] = useForm('mojpnodn');

  useEffect(() => {
    if (state.succeeded) {
      // refresh the page after 3 seconds
      const timer = setTimeout(() => {
        window.location.reload();
      }, 3000);

      // clear the timer if the component unmounts before the timeout
      return () => clearTimeout(timer);
    }
  }, [state]);


  return (
    <section id="contact" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <h2 className="text-4xl text-gray-900 dark:text-white mb-4 text-center">
            Get In Touch
          </h2>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
            Have a project in mind or want to collaborate? Feel free to reach out!
            I'll get back to you as soon as possible.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
          className="max-w-2xl mx-auto"
        >
          <div className="bg-gradient-to-br from-blue-50 to-orange-50 dark:from-blue-900/20 dark:to-orange-900/20 rounded-lg p-8">
            <form 
              onSubmit={handleSubmit} 
              action="https://formspree.io/f/mojpnodn" 
              method='POST' 
              className="space-y-6" 
            >
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm text-gray-700 dark:text-gray-300 mb-2"
                >
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  // value={formData.name}
                  // onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm text-gray-700 dark:text-gray-300 mb-2"
                >
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  // value={formData.email}
                  // onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm text-gray-700 dark:text-gray-300 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  // value={formData.message}
                  // onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  placeholder="Tell me about your project or just say hi..."
                />
              </div>

              <button
                type="submit"
                disabled={state.submitting}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:opacity-50 disabled:cursor-not-allowed text-white py-3 px-6 rounded-lg transition-all flex items-center justify-center gap-2 hover:shadow-lg cursor-pointer"
              >
                <span>{state.submitting ? 'Sending Email...' : 'Send Message'}</span>
              </button>
            </form>
            <div>
              {state.succeeded && (
                <div className="text-green-500 dark:text-green-400 text-center mt-4">
                  Message sent successfully!
                </div>
              )}
              {state.errors && (
                <div className="text-red-500 dark:text-red-400 text-center mt-4">
                  Failed to send message. Please try again.
                </div>
              )}
            </div>

            <div className="mt-8 pt-8 border-t border-gray-300 dark:border-gray-600">
              <div className="flex items-center justify-center gap-2 text-gray-700 dark:text-gray-300">
                <span>Or email directly at:</span>
                <a
                  href="mailto:rollenricafort011@gmail.com"
                  className="text-blue-700 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors cursor-pointer"
                >
                  rollenricafort011@gmail.com
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}