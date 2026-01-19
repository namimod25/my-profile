import React from 'react';
import { 
  ChartBarIcon, 
  DocumentTextIcon, 
  PhotoIcon, 
  ClockIcon,
  ArrowTrendingUpIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';
import { motion } from 'framer-motion';

const AdminDashboard = ({ stats }) => {
  const dashboardCards = [
    {
      title: 'Total Projects',
      value: stats?.projectsCount || 0,
      icon: DocumentTextIcon,
      color: 'bg-blue-500',
      trend: '+2 this week'
    },
    {
      title: 'Experience Items',
      value: stats?.experienceCount || 0,
      icon: ChartBarIcon,
      color: 'bg-green-500',
      trend: 'Up to date'
    },
    {
      title: 'Skills Listed',
      value: stats?.skillsCount || 0,
      icon: CheckCircleIcon,
      color: 'bg-purple-500',
      trend: '12 total'
    },
    {
      title: 'Last Updated',
      value: 'Just now',
      icon: ClockIcon,
      color: 'bg-yellow-500',
      trend: 'Auto-save enabled'
    }
  ];

  const recentActivities = [
    { id: 1, action: 'Updated Hero Section', time: '2 minutes ago', user: 'You' },
    { id: 2, action: 'Added new project', time: '1 hour ago', user: 'You' },
    { id: 3, action: 'Modified theme colors', time: '3 hours ago', user: 'You' },
    { id: 4, action: 'Updated experience', time: 'Yesterday', user: 'You' }
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-primary-500 to-purple-600 rounded-2xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">Welcome back, Admin!</h1>
        <p className="text-primary-100">Manage your portfolio content and track performance</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {dashboardCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-dark-800 rounded-xl p-6 shadow-lg"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${card.color} bg-opacity-10`}>
                  <Icon className={`h-6 w-6 ${card.color.replace('bg-', 'text-')}`} />
                </div>
                <span className="text-sm font-medium text-green-500">{card.trend}</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                {card.value}
              </h3>
              <p className="text-gray-600 dark:text-gray-400">{card.title}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activities */}
        <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Recent Activities</h2>
            <ClockIcon className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{activity.action}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{activity.user} • {activity.time}</p>
                </div>
                <div className="h-2 w-2 rounded-full bg-green-500"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-4">
            <button className="p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors">
              <PhotoIcon className="h-6 w-6 text-blue-500 mx-auto mb-2" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">Upload Images</span>
            </button>
            <button className="p-4 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-800 hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors">
              <DocumentTextIcon className="h-6 w-6 text-green-500 mx-auto mb-2" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">Add Content</span>
            </button>
            <button className="p-4 rounded-lg bg-purple-50 dark:bg-purple-900/20 border border-purple-100 dark:border-purple-800 hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors">
              <ArrowTrendingUpIcon className="h-6 w-6 text-purple-500 mx-auto mb-2" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">View Analytics</span>
            </button>
            <button className="p-4 rounded-lg bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-100 dark:border-yellow-800 hover:bg-yellow-100 dark:hover:bg-yellow-900/30 transition-colors">
              <ClockIcon className="h-6 w-6 text-yellow-500 mx-auto mb-2" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">Schedule</span>
            </button>
          </div>
        </div>
      </div>

      {/* Performance Section */}
      <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Performance Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 rounded-lg bg-gradient-to-br from-primary-500/10 to-blue-500/10">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Site Visits</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">1,234</p>
            <p className="text-sm text-green-500">+12% this week</p>
          </div>
          <div className="p-4 rounded-lg bg-gradient-to-br from-green-500/10 to-emerald-500/10">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Avg. Time on Site</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">3:42</p>
            <p className="text-sm text-green-500">+8% this week</p>
          </div>
          <div className="p-4 rounded-lg bg-gradient-to-br from-purple-500/10 to-pink-500/10">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Contact Rate</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">24%</p>
            <p className="text-sm text-green-500">+5% this week</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;