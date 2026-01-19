import React from 'react';
import { motion } from 'framer-motion';
import { 
  BriefcaseIcon,
  CalendarIcon,
  MapPinIcon,
  ChevronRightIcon 
} from '@heroicons/react/24/outline';

const Experience = ({ data }) => {
  const experiences = data || [
    {
      company: 'Tech Solutions Inc.',
      position: 'Senior Full Stack Developer',
      period: '2022 - Present',
      location: 'San Francisco, CA',
      description: [
        'Led development of enterprise web applications using React and Node.js',
        'Improved application performance by 40% through code optimization',
        'Mentored 3 junior developers and established coding standards',
        'Implemented CI/CD pipelines reducing deployment time by 60%'
      ],
      technologies: ['React', 'Node.js', 'TypeScript', 'AWS', 'Docker']
    },
    {
      company: 'Digital Innovations LLC',
      position: 'Frontend Developer',
      period: '2020 - 2022',
      location: 'Remote',
      description: [
        'Developed responsive web applications using React and Vue.js',
        'Collaborated with design team to implement pixel-perfect UIs',
        'Integrated REST APIs and implemented state management solutions',
        'Participated in agile development processes and code reviews'
      ],
      technologies: ['React', 'Vue.js', 'Redux', 'SASS', 'REST API']
    },
    {
      company: 'WebStart Studio',
      position: 'Junior Web Developer',
      period: '2018 - 2020',
      location: 'New York, NY',
      description: [
        'Built and maintained client websites using modern web technologies',
        'Implemented responsive designs and cross-browser compatibility',
        'Assisted in backend development with PHP and MySQL',
        'Participated in client meetings and requirement gathering'
      ],
      technologies: ['HTML/CSS', 'JavaScript', 'PHP', 'MySQL', 'WordPress']
    }
  ];

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
    viewport: { once: true }
  };

  return (
    <section id="experience" className="py-20 lg:py-32 relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent"></div>
        <div className="absolute -top-40 left-1/4 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          {...fadeInUp}
        >
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 mb-6">
            <BriefcaseIcon className="h-4 w-4 text-primary-500" />
            <span className="text-sm font-medium text-primary-400">
              EXPERIENCE
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-400 to-white">
              Work Experience
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            My professional journey and career milestones
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-0 lg:left-1/2 transform lg:-translate-x-1/2 h-full w-px bg-gradient-to-b from-primary-500/50 via-primary-500/20 to-transparent"></div>

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              className={`relative mb-12 lg:mb-20 ${
                index % 2 === 0 
                  ? 'lg:pr-1/2 lg:pl-12' 
                  : 'lg:pl-1/2 lg:pr-12'
              }`}
            >
              {/* Timeline Dot */}
              <div className={`absolute top-0 ${
                index % 2 === 0 
                  ? 'left-0 lg:left-1/2 lg:-translate-x-1/2' 
                  : 'left-0 lg:left-1/2 lg:-translate-x-1/2'
              }`}>
                <div className="relative">
                  <div className="absolute inset-0 bg-primary-500 rounded-full animate-ping opacity-20"></div>
                  <div className="relative h-4 w-4 rounded-full bg-gradient-to-r from-primary-500 to-purple-500"></div>
                </div>
              </div>

              {/* Experience Card */}
              <div className={`bg-gradient-to-br from-dark-800/50 to-dark-900/50 backdrop-blur-sm rounded-2xl p-8 border border-white/10 shadow-xl ${
                index % 2 === 0 ? 'lg:mr-6' : 'lg:ml-6'
              }`}>
                {/* Header */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">{exp.position}</h3>
                    <div className="flex flex-wrap items-center gap-4 text-gray-400">
                      <div className="flex items-center">
                        <BriefcaseIcon className="h-4 w-4 mr-2" />
                        {exp.company}
                      </div>
                      <div className="flex items-center">
                        <CalendarIcon className="h-4 w-4 mr-2" />
                        {exp.period}
                      </div>
                      <div className="flex items-center">
                        <MapPinIcon className="h-4 w-4 mr-2" />
                        {exp.location}
                      </div>
                    </div>
                  </div>
                  
                  {/* Timeline Number */}
                  <div className="mt-4 lg:mt-0">
                    <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-gradient-to-r from-primary-500/20 to-purple-500/20 border border-primary-500/30">
                      <span className="text-lg font-bold text-primary-400">0{index + 1}</span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <ul className="space-y-3 mb-8">
                  {exp.description.map((item, idx) => (
                    <li key={idx} className="flex items-start">
                      <ChevronRightIcon className="h-5 w-5 text-primary-500 mr-3 mt-1 flex-shrink-0" />
                      <span className="text-gray-300">{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Technologies */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wider">
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-4 py-2 bg-primary-500/10 text-primary-400 rounded-full text-sm font-medium border border-primary-500/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          className="text-center mt-20"
          {...fadeInUp}
          transition={{ delay: 0.8 }}
        >
          <div className="inline-flex items-center space-x-4 bg-gradient-to-r from-dark-800 to-dark-900 rounded-2xl p-8 border border-white/10">
            <div className="text-left">
              <h4 className="text-xl font-bold text-white mb-2">Looking for new opportunities</h4>
              <p className="text-gray-400">I'm open to exciting projects and collaborations</p>
            </div>
            <button className="px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-700 rounded-xl font-semibold hover:opacity-90 transition-opacity">
              Let's Connect
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;