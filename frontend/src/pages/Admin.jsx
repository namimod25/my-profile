import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import AdminSidebar from '../components/AdminSidebar';
import HeroEditor from '../components/editors/HeroEditor';
import AboutEditor from '../components/editors/AboutEditor';
import ExperienceEditor from '../components/editors/ExperienceEditor';
import ProjectsEditor from '../components/editors/ProjectsEditor';
import ThemeEditor from '../components/editors/ThemeEditor';
// import SettingsEditor from '../components/editors/SettingsEditor';
import { getPortfolioData, updatePortfolio  } from '../services/api';

const Admin = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const queryClient = useQueryClient();

  const { data: portfolio, isLoading } = useQuery({
    queryKey: ['portfolio'],
    queryFn: getPortfolioData,
  });

  const updateMutation = useMutation({
    mutationFn: (data) => updatePortfolio(data),
    onSuccess: () => {
      queryClient.invalidateQueries(['portfolio']);
      toast.success('Portfolio updated successfully!');
    },
    onError: (error) => {
      toast.error('Failed to update portfolio');
      console.error('Update error:', error);
    },
  });

  const handleSave = (sectionData) => {
    updateMutation.mutate({
      ...portfolio,
      [activeSection]: sectionData,
    });
  };

  const renderEditor = () => {
    const sectionData = portfolio?.[activeSection] || {};
    
    switch (activeSection) {
      case 'hero':
        return <HeroEditor data={sectionData} onSave={handleSave} />;
      case 'about':
        return <AboutEditor data={sectionData} onSave={handleSave} />;
      case 'experience':
        return <ExperienceEditor data={sectionData} onSave={handleSave} />;
      case 'projects':
        return <ProjectsEditor data={sectionData} onSave={handleSave} />;
      case 'theme':
        return <ThemeEditor data={portfolio?.theme} onSave={(themeData) => 
          handleSave({ ...portfolio, theme: themeData })
        } />;
      default:
        return null;
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-900">
      <div className="flex">
        <AdminSidebar 
          activeSection={activeSection}
          setActiveSection={setActiveSection}
          lastUpdated={portfolio?.lastUpdated}
        />
        
        <main className="flex-1 p-8">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="max-w-6xl mx-auto"
          >
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white capitalize">
                {activeSection} Editor
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Customize your portfolio's {activeSection} section
              </p>
            </div>
            
            {renderEditor()}
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default Admin;