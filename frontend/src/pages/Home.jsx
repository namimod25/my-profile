import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Experience from '../components/Experience';
import Projects from '../components/Projects';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import { getPortfolioData } from '../services/api';
import toast from 'react-hot-toast';

const Home = () => {
  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    loadPortfolio();
  }, []);

  const loadPortfolio = async () => {
    try {
      const data = await getPortfolioData();
      setPortfolio(data);
      setError(false);
    } catch (error) {
      console.error('Error loading portfolio:', error);
      setError(true);
      toast.error('Failed to load portfolio data. Using default data.');
      
      // Set default data if API fails
      setPortfolio({
        hero: {
          title: 'Full Stack Developer',
          subtitle: 'Building the future with code',
          description: 'Passionate about creating innovative solutions that blend cutting-edge technology with elegant design.',
          ctaText: 'View My Work',
          imageUrl: ''
        },
        about: {
          title: 'About Me',
          content: 'I am a passionate developer...',
          skills: [
            { name: 'React.js', percentage: 95, color: '#61DAFB' },
            { name: 'Node.js', percentage: 90, color: '#339933' },
            { name: 'TypeScript', percentage: 85, color: '#3178C6' }
          ]
        },
        experience: [],
        projects: [],
        contact: {
          email: 'hello@example.com',
          phone: '',
          location: '',
          socialLinks: {}
        },
        theme: {
          primaryColor: '#3B82F6',
          secondaryColor: '#1E293B',
          fontFamily: 'Inter',
          darkMode: true
        }
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary-500 mx-auto mb-4"></div>
          <p className="text-gray-400">Loading portfolio...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-b from-dark-900 to-black text-white">
      <Navbar />
      
      {error && (
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50">
          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg px-4 py-2 text-yellow-400 text-sm">
            Using offline mode with default data
          </div>
        </div>
      )}
      
      <main>
        <Hero data={portfolio?.hero} theme={portfolio?.theme} />
        
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <About data={portfolio?.about} />
        </motion.section>
        
        <Experience data={portfolio?.experience} />
        
        <Projects data={portfolio?.projects} />
        
        <Contact data={portfolio?.contact} />
      </main>
      
      <Footer />
    </div>
  );
};

export default Home;