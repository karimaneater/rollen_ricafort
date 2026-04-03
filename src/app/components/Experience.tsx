import { Briefcase, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

interface ExperienceItem {
  title: string;
  company: string;
  type: string;
  period: string;
  responsibilities: string[];
}

export function Experience() {
  const experiences: ExperienceItem[] = [
    {
      title: 'Web Application Developer',
      company: 'Taocrowd',
      type: 'Internship',
      period: 'Sep 2024 - Dec 2024',
      responsibilities: [
        'Learned Salesforce and Jira for communication and fixing open tickets',
        'Update and installation of plugins that is necessary for the project',
        'Fix bugs of the existing WordPress projects in the front-end using JavaScript',
      ],
    },
    {
      title: 'Web Developer',
      company: 'Marvill Web Development',
      type: 'Full Time',
      period: 'May 2022 - May 2023',
      responsibilities: [
        'Proficient in developing web applications using the Laravel PHP framework',
        'Experience with database design, optimization, and management, particularly with MySQL',
        'Front-end development skills, including HTML5, CSS3, and JavaScript',
        'Experience with version control systems, especially Git',
        'Experience in integrating and creating APIs to enhance application functionality',
        'Experience in creating responsive and mobile-friendly web applications',
        'Understanding and implementation of the Model-View-Controller (MVC) architecture',
      ],
    },
    {
      title: 'Technical Support Representative (Home Electronics)',
      company: 'Concentrix',
      type: 'Full Time',
      period: 'Jul 2023 - Jan 2024',
      responsibilities: [
        'Identify and capitalize on opportunities to upsell additional appliance products or accessories',
        'Diagnose and resolve technical issues for customers efficiently and effectively',
        'Provide clear and concise responses to general inquiries regarding appliance features and functionalities',
        'Document and create detailed service tickets for repair teams, including customer information and issue descriptions',
      ],
    },
    {
      title: 'Customer Service Representative (Telco)',
      company: 'Teleperformance',
      type: 'Full Time',
      period: 'Jun 2018 - Jan 2019',
      responsibilities: [
        'Identify upselling opportunities to enhance customer telecom services and offerings',
        'Diagnose and resolve technical issues promptly for seamless customer experiences',
        'Address customer inquiries regarding telecommunication services and features',
        'Assist customers with billing-related queries and ensure accurate resolution',
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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
    <section id="experience" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-4xl text-gray-900 dark:text-white mb-12 text-center"
        >
          Work Experience
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-12"
        >
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-gradient-to-br from-blue-50 to-orange-50 dark:from-blue-900/20 dark:to-orange-900/20 rounded-lg p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4">
                <div className="mb-2 sm:mb-0">
                  <h3 className="text-xl text-gray-900 dark:text-white mb-1">{exp.title}</h3>
                  <div className="flex items-center gap-2 text-blue-700 dark:text-blue-400">
                    <Briefcase size={18} />
                    <span>
                      {exp.company} | {exp.type}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                  <Calendar size={18} />
                  <span>{exp.period}</span>
                </div>
              </div>

              <ul className="space-y-2 ml-4">
                {exp.responsibilities.map((resp, idx) => (
                  <li key={idx} className="text-gray-700 dark:text-gray-300 flex items-start">
                    <span className="text-orange-500 mr-2">•</span>
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}