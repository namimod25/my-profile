import React, { useState } from 'react';
import { 
  Cog6ToothIcon,
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
  GlobeAltIcon,
  KeyIcon,
  BellIcon,
  ShieldCheckIcon 
} from '@heroicons/react/24/outline';

const SettingsEditor = ({ data, onSave }) => {
  const [settings, setSettings] = useState(data || {});
  const [seo, setSeo] = useState(data?.seo || {
    title: 'My Portfolio',
    description: 'A modern portfolio website',
    keywords: ['portfolio', 'developer', 'designer']
  });
  const [contact, setContact] = useState(data?.contact || {
    email: '',
    phone: '',
    location: '',
    socialLinks: {
      github: '',
      linkedin: '',
      twitter: ''
    }
  });
  const [newKeyword, setNewKeyword] = useState('');

  const handleContactChange = (field, value) => {
    setContact({ ...contact, [field]: value });
  };

  const handleSocialLinkChange = (platform, value) => {
    setContact({
      ...contact,
      socialLinks: {
        ...contact.socialLinks,
        [platform]: value
      }
    });
  };

  const handleSeoChange = (field, value) => {
    setSeo({ ...seo, [field]: value });
  };

  const handleAddKeyword = () => {
    if (newKeyword.trim() && !seo.keywords.includes(newKeyword.trim())) {
      setSeo({
        ...seo,
        keywords: [...seo.keywords, newKeyword.trim()]
      });
      setNewKeyword('');
    }
  };

  const handleRemoveKeyword = (keyword) => {
    setSeo({
      ...seo,
      keywords: seo.keywords.filter(k => k !== keyword)
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...settings,
      seo,
      contact
    });
  };

  return (
    <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-6">
      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* Contact Information */}
        <div>
          <div className="flex items-center space-x-2 mb-6">
            <EnvelopeIcon className="h-6 w-6 text-green-500" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Contact Information</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                <EnvelopeIcon className="h-4 w-4 inline mr-1" />
                Email Address
              </label>
              <input
                type="email"
                value={contact.email}
                onChange={(e) => handleContactChange('email', e.target.value)}
                className="block w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-dark-700 shadow-sm"
                placeholder="hello@example.com"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                <PhoneIcon className="h-4 w-4 inline mr-1" />
                Phone Number
              </label>
              <input
                type="tel"
                value={contact.phone}
                onChange={(e) => handleContactChange('phone', e.target.value)}
                className="block w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-dark-700 shadow-sm"
                placeholder="+1 (555) 123-4567"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                <MapPinIcon className="h-4 w-4 inline mr-1" />
                Location
              </label>
              <input
                type="text"
                value={contact.location}
                onChange={(e) => handleContactChange('location', e.target.value)}
                className="block w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-dark-700 shadow-sm"
                placeholder="San Francisco, CA"
              />
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Social Links</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                GitHub URL
              </label>
              <input
                type="url"
                value={contact.socialLinks.github}
                onChange={(e) => handleSocialLinkChange('github', e.target.value)}
                className="block w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-dark-700 shadow-sm"
                placeholder="https://github.com/username"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                LinkedIn URL
              </label>
              <input
                type="url"
                value={contact.socialLinks.linkedin}
                onChange={(e) => handleSocialLinkChange('linkedin', e.target.value)}
                className="block w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-dark-700 shadow-sm"
                placeholder="https://linkedin.com/in/username"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Twitter URL
              </label>
              <input
                type="url"
                value={contact.socialLinks.twitter}
                onChange={(e) => handleSocialLinkChange('twitter', e.target.value)}
                className="block w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-dark-700 shadow-sm"
                placeholder="https://twitter.com/username"
              />
            </div>
          </div>
        </div>

        {/* SEO Settings */}
        <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
          <div className="flex items-center space-x-2 mb-6">
            <GlobeAltIcon className="h-6 w-6 text-blue-500" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">SEO Settings</h3>
          </div>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Page Title
              </label>
              <input
                type="text"
                value={seo.title}
                onChange={(e) => handleSeoChange('title', e.target.value)}
                className="block w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-dark-700 shadow-sm"
                placeholder="John Doe - Portfolio"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Meta Description
              </label>
              <textarea
                rows={3}
                value={seo.description}
                onChange={(e) => handleSeoChange('description', e.target.value)}
                className="block w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-dark-700 shadow-sm"
                placeholder="Brief description for search engines"
              />
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {seo.description.length}/160 characters
              </p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Keywords
              </label>
              <div className="flex space-x-2 mb-3">
                <input
                  type="text"
                  value={newKeyword}
                  onChange={(e) => setNewKeyword(e.target.value)}
                  className="flex-1 rounded-lg border-gray-300 dark:border-gray-600 dark:bg-dark-700 shadow-sm"
                  placeholder="Add a keyword"
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddKeyword())}
                />
                <button
                  type="button"
                  onClick={handleAddKeyword}
                  className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
                >
                  Add
                </button>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {seo.keywords.map((keyword, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                  >
                    {keyword}
                    <button
                      type="button"
                      onClick={() => handleRemoveKeyword(keyword)}
                      className="ml-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Advanced Settings */}
        <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
          <div className="flex items-center space-x-2 mb-6">
            <Cog6ToothIcon className="h-6 w-6 text-purple-500" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Advanced Settings</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <BellIcon className="h-5 w-5 text-orange-500" />
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white">Email Notifications</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Get notified of contact form submissions</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                </label>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <ShieldCheckIcon className="h-5 w-5 text-green-500" />
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white">Auto Backup</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Automatically backup your data</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                <div className="flex items-center space-x-3 mb-3">
                  <KeyIcon className="h-5 w-5 text-red-500" />
                  <h4 className="font-medium text-gray-900 dark:text-white">Reset Data</h4>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                  Reset all portfolio data to default values. This action cannot be undone.
                </p>
                <button
                  type="button"
                  className="w-full px-4 py-2 text-red-600 border border-red-600 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20"
                >
                  Reset to Defaults
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end border-t border-gray-200 dark:border-gray-700 pt-6">
          <button
            type="submit"
            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
          >
            <Cog6ToothIcon className="h-5 w-5 mr-2" />
            Save All Settings
          </button>
        </div>
      </form>
    </div>
  );
};

export default SettingsEditor;