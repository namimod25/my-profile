import React from 'react';
import { 
  HomeIcon,
  UserIcon,
  BriefcaseIcon,
  CodeBracketIcon,
  PaintBrushIcon,
  Cog6ToothIcon,
  ChartBarIcon,
  ArrowRightOnRectangleIcon,
  ComputerDesktopIcon
} from '@heroicons/react/24/outline';
import { format } from 'date-fns';
import { useNavigate } from 'react-router-dom';

const AdminSidebar = ({ activeSection, setActiveSection, lastUpdated }) => {
  const navigate = useNavigate();

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: ChartBarIcon, color: 'text-blue-500' },
    { id: 'hero', label: 'Hero Section', icon: HomeIcon, color: 'text-purple-500' },
    { id: 'about', label: 'About Section', icon: UserIcon, color: 'text-green-500' },
    { id: 'experience', label: 'Experience', icon: BriefcaseIcon, color: 'text-yellow-500' },
    { id: 'projects', label: 'Projects', icon: CodeBracketIcon, color: 'text-red-500' },
    { id: 'theme', label: 'Theme Settings', icon: PaintBrushIcon, color: 'text-pink-500' },
    { id: 'preview', label: 'Live Preview', icon: ComputerDesktopIcon, color: 'text-cyan-500' },
    { id: 'settings', label: 'Settings', icon: Cog6ToothIcon, color: 'text-gray-500' },
  ];

  const handleLogout = () => {
    localStorage.removeItem('portfolio_token');
    navigate('/login');
  };

  const handlePreview = () => {
    window.open('/', '_blank');
  };

  return (
    <aside className="w-64 bg-white dark:bg-dark-800 border-r border-gray-200 dark:border-gray-700 min-h-screen flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-3">
          <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-primary-500 to-purple-500 flex items-center justify-center">
            <span className="text-white font-bold text-lg">P</span>
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">Portfolio Admin</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">v1.0</p>
          </div>
        </div>
      </div>

      {/* Last Updated */}
      {lastUpdated && (
        <div className="px-6 py-4 bg-primary-50 dark:bg-primary-900/20 border-b border-primary-100 dark:border-primary-800">
          <p className="text-xs text-gray-600 dark:text-gray-400">Last Updated</p>
          <p className="text-sm font-medium text-gray-900 dark:text-white">
            {format(new Date(lastUpdated), 'PPpp')}
          </p>
        </div>
      )}

      {/* Navigation Menu */}
      <nav className="flex-1 p-4 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          
          if (item.id === 'preview') {
            return (
              <button
                key={item.id}
                onClick={handlePreview}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive
                    ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800/50'
                }`}
              >
                <Icon className={`h-5 w-5 ${item.color}`} />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          }

          if (item.id === 'dashboard') {
            return (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive
                    ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800/50'
                }`}
              >
                <Icon className={`h-5 w-5 ${item.color}`} />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          }

          return (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800/50'
              }`}
            >
              <Icon className={`h-5 w-5 ${item.color}`} />
              <span className="font-medium">{item.label}</span>
              {isActive && (
                <span className="ml-auto h-2 w-2 rounded-full bg-primary-500"></span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-6 border-t border-gray-200 dark:border-gray-700 space-y-4">
        <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-3">
          <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Quick Actions</p>
          <button className="w-full px-3 py-2 text-sm font-medium text-white bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg hover:opacity-90 transition-opacity">
            Publish Changes
          </button>
        </div>
        
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center space-x-2 px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800/50 rounded-lg transition-colors"
        >
          <ArrowRightOnRectangleIcon className="h-5 w-5" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;