import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  CodeBracketIcon,
  EyeIcon,
  StarIcon,
  ArrowTopRightOnSquareIcon,
  FolderIcon,
  FireIcon 
} from '@heroicons/react/24/outline';

const Projects = ({ data }) => {
  const [activeFilter, setActiveFilter] = useState('all');
  
  const projects = data || [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A full-featured online shopping platform with payment integration, admin dashboard, and real-time inventory management.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Redux'],
      imageUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800',
      liveUrl: 'https://demo-ecommerce.com',
      githubUrl: 'https://github.com/username/ecommerce',
      featured: true,
      category: 'fullstack'
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'A collaborative project management tool with drag-and-drop interface, real-time updates, and team collaboration features.',
      technologies: ['Vue.js', 'Firebase', 'Tailwind CSS', 'Vuex'],
      imageUrl: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&w=800',
      liveUrl: 'https://taskflow.app',
      githubUrl: 'https://github.com/username/taskflow',
      featured: true,
      category: 'frontend'
    },
    {
      id: 3,
      title: 'AI Content Generator',
      description: 'AI-powered content creation platform with multiple templates and real-time collaboration.',
      technologies: ['Next.js', 'OpenAI API', 'TypeScript', 'Prisma'],
      imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800',
      liveUrl: 'https://aicontentgen.com',
      githubUrl: 'https://github.com/username/ai-content',
      featured: false,
      category: 'fullstack'
    },
    {
      id: 4,
      title: 'Fitness Tracking App',
      description: 'Mobile-first fitness application with workout plans, progress tracking, and social features.',
      technologies: ['React Native', 'GraphQL', 'Node.js', 'MongoDB'],
      imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800',
      liveUrl: 'https://fittrack.app',
      githubUrl: 'https://github.com/username/fittrack',
      featured: false,
      category: 'mobile'
    },
    {
      id: 5,
      title: 'Real-time Chat Application',
      description: 'Modern chat application with video calling, file sharing, and end-to-end encryption.',
      technologies: ['Socket.io', 'React', 'Express', 'WebRTC'],
      imageUrl: 'https://images.unsplash.com/photo-1587560699334-cc4ff634909a?auto=format&fit=crop&w=800',
      liveUrl: 'https://chatwave.com',
      githubUrl: 'https://github.com/username/chatwave',
      featured: false,
      category: 'fullstack'
    },
    {
      id: 6,
      title: 'Analytics Dashboard',
      description: 'Business intelligence dashboard with interactive charts, real-time data, and custom reporting.',
      technologies: ['D3.js', 'React', 'Python', 'PostgreSQL'],
      imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800',
      liveUrl: 'https://analyticsdemo.com',
      githubUrl: 'https://github.com/username/analytics-dash',
      featured: false,
      category: 'dataviz'
    }
  ];

  const categories = [
    { id: 'all', label: 'All Projects', count: projects.length },
    { id: 'fullstack', label: 'Full Stack', count: projects.filter(p => p.category === 'fullstack').length },
    { id: 'frontend', label: 'Frontend', count: projects.filter(p => p.category === 'frontend').length },
    { id: 'mobile', label: 'Mobile', count: projects.filter(p => p.category === 'mobile').length },
    { id: 'dataviz', label: 'Data Viz', count: projects.filter(p => p.category === 'dataviz').length }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
    viewport: { once: true }
  };

  return (
    <section id="projects" className="py-20 lg:py-32 relative">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -right-40 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -left-40 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          {...fadeInUp}
        >
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 mb-6">
            <CodeBracketIcon className="h-4 w-4 text-primary-500" />
            <span className="text-sm font-medium text-primary-400">
              PORTFOLIO
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-400 to-white">
              Featured Projects
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            A collection of my recent work and contributions
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div 
          className="flex flex-wrap justify-center gap-4 mb-12"
          {...fadeInUp}
          transition={{ delay: 0.2 }}
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveFilter(category.id)}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                activeFilter === category.id
                  ? 'bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-lg shadow-primary-500/25'
                  : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {category.label}
              <span className="ml-2 px-2 py-1 text-xs rounded-full bg-white/10">
                {category.count}
              </span>
            </button>
          ))}
        </motion.div>

        {/* Featured Projects */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-2">
              <FireIcon className="h-6 w-6 text-yellow-500" />
              <h3 className="text-2xl font-bold text-white">Featured Projects</h3>
            </div>
            <div className="flex items-center space-x-2 text-primary-400">
              <StarIcon className="h-4 w-4" />
              <span className="text-sm">Highlighted Work</span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {projects
              .filter(project => project.featured)
              .map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="group relative"
                >
                  <div className="absolute -inset-4 bg-gradient-to-r from-primary-500/20 to-purple-500/20 rounded-3xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500"></div>
                  <div className="relative bg-gradient-to-br from-dark-800 to-dark-900 rounded-2xl overflow-hidden border border-white/10 group-hover:border-primary-500/30 transition-all duration-300">
                    {/* Project Image */}
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={project.imageUrl}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-transparent to-transparent"></div>
                      
                      {/* Featured Badge */}
                      {project.featured && (
                        <div className="absolute top-4 right-4 px-3 py-1 bg-yellow-500/20 backdrop-blur-sm rounded-full border border-yellow-500/30">
                          <div className="flex items-center space-x-1">
                            <StarIcon className="h-3 w-3 text-yellow-500" />
                            <span className="text-xs font-medium text-white">Featured</span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Project Content */}
                    <div className="p-8">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h4 className="text-2xl font-bold text-white mb-2">{project.title}</h4>
                          <p className="text-gray-400 mb-4">{project.description}</p>
                        </div>
                        <FolderIcon className="h-8 w-8 text-primary-500/50" />
                      </div>

                      {/* Technologies */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.technologies.map((tech, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-primary-500/10 text-primary-400 rounded-full text-xs font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Action Buttons */}
                      <div className="flex items-center justify-between">
                        <div className="flex space-x-4">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
                            >
                              <EyeIcon className="h-4 w-4" />
                              <span className="text-sm">Live Demo</span>
                            </a>
                          )}
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
                            >
                              <CodeBracketIcon className="h-4 w-4" />
                              <span className="text-sm">Code</span>
                            </a>
                          )}
                        </div>
                        <ArrowTopRightOnSquareIcon className="h-5 w-5 text-gray-400 group-hover:text-primary-500 transition-colors" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
          </div>
        </div>

        {/* Other Projects */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-8">Other Projects</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects
              .filter(project => !project.featured)
              .map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  viewport={{ once: true }}
                  className="group bg-gradient-to-br from-dark-800/50 to-dark-900/50 rounded-xl p-6 border border-white/5 hover:border-primary-500/20 transition-all duration-300 hover:shadow-xl hover:shadow-primary-500/10"
                >
                  <div className="flex items-start justify-between mb-4">
                    <FolderIcon className="h-8 w-8 text-primary-500/50 group-hover:text-primary-500 transition-colors" />
                    <div className="flex space-x-2">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 text-gray-400 hover:text-white transition-colors"
                        >
                          <CodeBracketIcon className="h-4 w-4" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 text-gray-400 hover:text-white transition-colors"
                        >
                          <EyeIcon className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>

                  <h4 className="text-lg font-bold text-white mb-2 group-hover:text-primary-400 transition-colors">
                    {project.title}
                  </h4>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 3).map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-white/5 text-gray-400 rounded text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-2 py-1 bg-white/5 text-gray-400 rounded text-xs">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>
                </motion.div>
              ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div 
          className="text-center mt-16"
          {...fadeInUp}
          transition={{ delay: 0.6 }}
        >
          <div className="inline-flex items-center space-x-6 bg-gradient-to-r from-dark-800 to-dark-900 rounded-2xl p-8 border border-white/10">
            <div className="text-left">
              <h4 className="text-xl font-bold text-white mb-2">Have a project in mind?</h4>
              <p className="text-gray-400">Let's discuss how we can work together</p>
            </div>
            <button className="px-8 py-3 bg-gradient-to-r from-primary-600 to-primary-700 rounded-xl font-semibold hover:opacity-90 transition-opacity">
              Start a Project
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;