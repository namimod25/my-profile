import React from 'react';
import { motion } from 'framer-motion';
import { 
  UserCircleIcon,
  AcademicCapIcon,
  CodeBracketIcon,
  RocketLaunchIcon 
} from '@heroicons/react/24/outline';

const About = ({ data }) => {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
    viewport: { once: true }
  };

  return (
    <section id="about" className="py-20 lg:py-32 relative">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          {...fadeInUp}
        >
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 mb-6">
            <UserCircleIcon className="h-4 w-4 text-primary-500" />
            <span className="text-sm font-medium text-primary-400">
              ABOUT ME
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-400 to-white">
              {data?.title || 'About Me'}
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Kenali lebih jauh tentang latar belakang, keterampilan, dan passion saya
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Image & Stats */}
          <motion.div
            className="relative"
            {...fadeInUp}
            transition={{ delay: 0.2 }}
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary-500 to-purple-500 rounded-3xl opacity-20 blur-xl"></div>
              <div className="relative bg-gradient-to-br from-dark-800 to-dark-900 rounded-2xl p-8 border border-white/10">
                {/* Replace with actual image */}
                <div className="aspect-square rounded-xl bg-gradient-to-br from-primary-500/20 to-purple-500/20 flex items-center justify-center">
                  <UserCircleIcon className="h-48 w-48 text-primary-500/30" />
                </div>
                
                {/* Stats */}
                <div className="grid grid-cols-3 gap-6 mt-8">
                  {[
                    { value: '5+', label: 'Years Experience', icon: AcademicCapIcon },
                    { value: '50+', label: 'Projects Done', icon: RocketLaunchIcon },
                    { value: '15+', label: 'Technologies', icon: CodeBracketIcon }
                  ].map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                      <div key={index} className="text-center">
                        <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                        <div className="text-sm text-gray-400 flex items-center justify-center">
                          <Icon className="h-4 w-4 mr-1" />
                          {stat.label}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            className="space-y-8"
            {...fadeInUp}
            transition={{ delay: 0.4 }}
          >
            {/* About Text */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-4">
                Pengembang & Pemecah Masalah
              </h3>
              <p className="text-gray-400 leading-relaxed text-lg">
                {data?.content || `Saya seorang pengembang full-stack yang penuh semangat dengan pengalaman lebih dari 5 tahun dalam menciptakan solusi digital yang memberikan dampak. Saya mengkhususkan diri dalam teknologi web modern dan senang mengubah masalah yang kompleks menjadi desain yang sederhana dan indah`}
              </p>
              <p className="text-gray-400 leading-relaxed text-lg mt-4">
               Keahlian saya mencakup pengembangan frontend dan backend, dengan fokus pada pembuatan aplikasi yang skalabel dan berkinerja tinggi yang memberikan pengalaman pengguna yang luar biasa.
              </p>
            </div>

            {/* Skills Section */}
            <div>
              <h4 className="text-xl font-semibold text-white mb-6">My Skills</h4>
              <div className="space-y-4">
                {(data?.skills || [
                  
                ]).map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    transition={{ delay: index * 0.1 + 0.6, duration: 1 }}
                    viewport={{ once: true }}
                    className="space-y-2"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300 font-medium">{skill.name}</span>
                      <span className="text-gray-400 text-sm">{skill.percentage}%</span>
                    </div>
                    <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.percentage}%` }}
                        transition={{ delay: index * 0.1 + 0.8, duration: 1, ease: "easeOut" }}
                        viewport={{ once: true }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: skill.color }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* CTA Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-primary-600 to-primary-700 rounded-xl font-semibold text-lg shadow-lg shadow-primary-500/25 hover:shadow-xl hover:shadow-primary-500/40 transition-all duration-300"
            >
              Download CV
              <RocketLaunchIcon className="ml-2 h-5 w-5" />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;