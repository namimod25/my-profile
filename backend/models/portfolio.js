const mongoose = require('mongoose');

const portfolioSchema = new mongoose.Schema({
  // Hero Section


  // About Section
  about: {
    title: { type: String, default: '' },
    content: { type: String, default: '' },
    skills: [{ 
      name: String, 
      percentage: Number,
      color: String 
    }],
    imageUrl: { type: String, default: '' }
  },

  // Experience
  experience: [{
    company: String,
    position: String,
    period: String,
    description: [String],
    technologies: [String]
  }],

  // Projects
  projects: [{
    title: String,
    description: String,
    technologies: [String],
    imageUrl: String,
    liveUrl: String,
    githubUrl: String,
    featured: Boolean
  }],

  // Contact
  contact: {
    email: String,
    phone: String,
    location: String,
    socialLinks: {
      github: String,
      linkedin: String,
      twitter: String
    }
  },

  // Theme Settings
  theme: {
    primaryColor: { type: String, default: '#3B82F6' },
    secondaryColor: { type: String, default: '#1E293B' },
    fontFamily: { type: String, default: 'Inter' },
    darkMode: { type: Boolean, default: true }
  },

  // SEO Metadata
  seo: {
    title: { type: String, default: 'My Portfolio' },
    description: { type: String, default: ' portfolio website' },
    keywords: [String]
  },

  lastUpdated: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Portfolio', portfolioSchema);