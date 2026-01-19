import React from 'react';
import { Link } from 'react-router-dom';
import { 
  HomeIcon,
  ExclamationTriangleIcon,
  ArrowLeftIcon 
} from '@heroicons/react/24/outline';

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="text-center max-w-2xl">
        <div className="relative mb-8">
          <div className="absolute -inset-8 bg-gradient-to-r from-red-500/20 to-orange-500/20 rounded-full blur-3xl opacity-50"></div>
          <div className="relative inline-flex items-center justify-center w-32 h-32 rounded-full bg-gradient-to-br from-red-500/20 to-orange-500/20 border border-red-500/30">
            <ExclamationTriangleIcon className="h-16 w-16 text-red-400" />
          </div>
        </div>
        
        <h1 className="text-7xl lg:text-9xl font-bold mb-6 gradient-text">404</h1>
        
        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
          Page Not Found
        </h2>
        
        <p className="text-xl text-gray-400 mb-10 max-w-xl mx-auto">
          The page you're looking for doesn't exist or has been moved.
          Please check the URL or navigate back to the homepage.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-700 rounded-xl font-semibold text-lg hover:opacity-90 transition-opacity"
          >
            <HomeIcon className="h-5 w-5 mr-3" />
            Back to Homepage
          </Link>
          
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center px-8 py-4 border border-gray-700 hover:border-primary-500 rounded-xl font-semibold text-lg hover:text-primary-400 transition-colors"
          >
            <ArrowLeftIcon className="h-5 w-5 mr-3" />
            Go Back
          </button>
        </div>
        
        {/* Suggestions */}
        <div className="mt-16 pt-8 border-t border-gray-800">
          <h3 className="text-lg font-semibold text-gray-300 mb-4">
            You might be looking for:
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { name: 'Home', href: '/', desc: 'Main portfolio page' },
              { name: 'About', href: '/#about', desc: 'About me section' },
              { name: 'Projects', href: '/#projects', desc: 'My work portfolio' },
            ].map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="p-4 rounded-lg bg-gray-800/50 hover:bg-gray-800 border border-gray-700 hover:border-primary-500 transition-all duration-300"
              >
                <h4 className="font-medium text-white mb-1">{link.name}</h4>
                <p className="text-sm text-gray-400">{link.desc}</p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;