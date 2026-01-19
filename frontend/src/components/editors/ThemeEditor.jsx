import React, { useState } from 'react';
import { 
  PaintBrushIcon,
  SwatchIcon,
  // FontFamilyIcon diganti dengan icon lain
  MoonIcon,
  SunIcon,
  EyeDropperIcon,
  CheckIcon,
  DocumentTextIcon // Ganti dengan icon ini
} from '@heroicons/react/24/outline';

const ThemeEditor = ({ data, onSave }) => {
  const [theme, setTheme] = useState(data || {
    primaryColor: '#3B82F6',
    secondaryColor: '#1E293B',
    fontFamily: 'Inter',
    darkMode: true
  });

  const fontFamilies = [
    { name: 'Inter', value: 'Inter' },
    { name: 'Poppins', value: 'Poppins' },
    { name: 'Roboto', value: 'Roboto' },
    { name: 'Montserrat', value: 'Montserrat' },
    { name: 'Open Sans', value: 'Open Sans' },
    { name: 'Fira Code', value: 'Fira Code' }
  ];

  const presetColors = [
    { name: 'Blue', value: '#3B82F6' },
    { name: 'Purple', value: '#8B5CF6' },
    { name: 'Green', value: '#10B981' },
    { name: 'Red', value: '#EF4444' },
    { name: 'Pink', value: '#EC4899' },
    { name: 'Orange', value: '#F97316' },
    { name: 'Teal', value: '#14B8A6' },
    { name: 'Indigo', value: '#6366F1' }
  ];

  const handleColorChange = (type, value) => {
    setTheme({ ...theme, [type]: value });
  };

  const handleFontChange = (value) => {
    setTheme({ ...theme, fontFamily: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(theme);
  };

  return (
    <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-6">
      <form onSubmit={handleSubmit} className="space-y-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Color Settings */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2 mb-4">
              <SwatchIcon className="h-6 w-6 text-purple-500" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Color Scheme</h3>
            </div>

            {/* Primary Color */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                Primary Color
              </label>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <input
                      type="color"
                      value={theme.primaryColor}
                      onChange={(e) => handleColorChange('primaryColor', e.target.value)}
                      className="h-12 w-12 cursor-pointer rounded-lg border border-gray-300"
                    />
                    <EyeDropperIcon className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 h-5 w-5 text-white pointer-events-none" />
                  </div>
                  <input
                    type="text"
                    value={theme.primaryColor}
                    onChange={(e) => handleColorChange('primaryColor', e.target.value)}
                    className="flex-1 rounded-lg border-gray-300 dark:border-gray-600 dark:bg-dark-700 shadow-sm"
                  />
                </div>

                {/* Color Presets */}
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Quick Presets:</p>
                  <div className="grid grid-cols-4 gap-2">
                    {presetColors.map((color) => (
                      <button
                        key={color.name}
                        type="button"
                        onClick={() => handleColorChange('primaryColor', color.value)}
                        className={`relative h-8 rounded-lg flex items-center justify-center ${
                          theme.primaryColor === color.value ? 'ring-2 ring-offset-2 ring-primary-500' : ''
                        }`}
                        style={{ backgroundColor: color.value }}
                        title={color.name}
                      >
                        {theme.primaryColor === color.value && (
                          <CheckIcon className="h-4 w-4 text-white" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Secondary Color */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                Secondary Color
              </label>
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <input
                    type="color"
                    value={theme.secondaryColor}
                    onChange={(e) => handleColorChange('secondaryColor', e.target.value)}
                    className="h-12 w-12 cursor-pointer rounded-lg border border-gray-300"
                  />
                  <EyeDropperIcon className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 h-5 w-5 text-white pointer-events-none" />
                </div>
                <input
                  type="text"
                  value={theme.secondaryColor}
                  onChange={(e) => handleColorChange('secondaryColor', e.target.value)}
                  className="flex-1 rounded-lg border-gray-300 dark:border-gray-600 dark:bg-dark-700 shadow-sm"
                />
              </div>
            </div>
          </div>

          {/* Typography & Mode */}
          <div className="space-y-6">
            {/* Font Family */}
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <DocumentTextIcon className="h-6 w-6 text-blue-500" /> {/* Ganti di sini */}
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Typography</h3>
              </div>
              
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Font Family
              </label>
              <select
                value={theme.fontFamily}
                onChange={(e) => handleFontChange(e.target.value)}
                className="block w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-dark-700 shadow-sm"
              >
                {fontFamilies.map((font) => (
                  <option key={font.value} value={font.value}>
                    {font.name}
                  </option>
                ))}
              </select>
              
              {/* Font Preview */}
              <div className="mt-4 p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                <p className="text-lg" style={{ fontFamily: theme.fontFamily }}>
                  The quick brown fox jumps over the lazy dog
                </p>
                <p className="text-sm text-gray-500 mt-2">Font Preview</p>
              </div>
            </div>

            {/* Dark Mode Toggle */}
            <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  {theme.darkMode ? (
                    <MoonIcon className="h-6 w-6 text-indigo-500" />
                  ) : (
                    <SunIcon className="h-6 w-6 text-yellow-500" />
                  )}
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white">Dark Mode</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {theme.darkMode ? 'Currently enabled' : 'Currently disabled'}
                    </p>
                  </div>
                </div>
                
                <button
                  type="button"
                  onClick={() => handleColorChange('darkMode', !theme.darkMode)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    theme.darkMode ? 'bg-primary-600' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      theme.darkMode ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Preview Section */}
        <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Live Preview</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Button Preview */}
            <div className="text-center">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Buttons</p>
              <div className="space-y-3">
                <button
                  type="button"
                  className="px-4 py-2 rounded-lg text-white"
                  style={{ backgroundColor: theme.primaryColor }}
                >
                  Primary Button
                </button>
                <button
                  type="button"
                  className="px-4 py-2 rounded-lg border"
                  style={{ 
                    borderColor: theme.primaryColor,
                    color: theme.primaryColor
                  }}
                >
                  Outline Button
                </button>
              </div>
            </div>

            {/* Text Preview */}
            <div className="text-center">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Text</p>
              <div className="space-y-2" style={{ fontFamily: theme.fontFamily }}>
                <h4 className="text-xl font-bold" style={{ color: theme.primaryColor }}>
                  Heading Text
                </h4>
                <p className="text-gray-700 dark:text-gray-300">
                  Body text example
                </p>
              </div>
            </div>

            {/* Card Preview */}
            <div className="text-center">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Card</p>
              <div 
                className="p-4 rounded-lg border"
                style={{ 
                  borderColor: theme.secondaryColor,
                  backgroundColor: theme.darkMode ? '#1e293b' : '#f8fafc'
                }}
              >
                <div 
                  className="h-3 rounded mb-3"
                  style={{ backgroundColor: theme.primaryColor }}
                />
                <div 
                  className="h-2 rounded mb-2"
                  style={{ backgroundColor: theme.secondaryColor, opacity: 0.5 }}
                />
                <div 
                  className="h-2 rounded"
                  style={{ backgroundColor: theme.secondaryColor, opacity: 0.3 }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end border-t border-gray-200 dark:border-gray-700 pt-6">
          <button
            type="submit"
            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg shadow-sm text-white"
            style={{ backgroundColor: theme.primaryColor }}
          >
            <PaintBrushIcon className="h-5 w-5 mr-2" />
            Apply Theme
          </button>
        </div>
      </form>
    </div>
  );
};

export default ThemeEditor;