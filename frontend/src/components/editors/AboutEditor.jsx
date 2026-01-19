import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { 
  PlusIcon, 
  TrashIcon, 
  PhotoIcon,
  SparklesIcon 
} from '@heroicons/react/24/outline';

const AboutEditor = ({ data, onSave }) => {
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: data
  });

  const [skills, setSkills] = useState(data?.skills || []);
  const [newSkill, setNewSkill] = useState({ name: '', percentage: 50, color: '#3B82F6' });

  const handleAddSkill = () => {
    if (newSkill.name.trim()) {
      setSkills([...skills, { ...newSkill }]);
      setNewSkill({ name: '', percentage: 50, color: '#3B82F6' });
    }
  };

  const handleRemoveSkill = (index) => {
    setSkills(skills.filter((_, i) => i !== index));
  };

  const onSubmit = (formData) => {
    onSave({ ...formData, skills });
  };

  return (
    <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-6">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        
        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Section Title
          </label>
          <input
            type="text"
            {...register('title', { required: 'Title is required' })}
            className="mt-1 block w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-dark-700 shadow-sm focus:border-primary-500 focus:ring-primary-500 text-gray-900 dark:text-white"
          />
        </div>

        {/* Content */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            About Content
          </label>
          <textarea
            rows={6}
            {...register('content')}
            className="mt-1 block w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-dark-700 shadow-sm focus:border-primary-500 focus:ring-primary-500 text-gray-900 dark:text-white"
          />
        </div>

        {/* Skills Section */}
        <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Skills</h3>
            <SparklesIcon className="h-5 w-5 text-yellow-500" />
          </div>

          {/* Add New Skill */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Skill Name
              </label>
              <input
                type="text"
                value={newSkill.name}
                onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
                className="mt-1 block w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-dark-700 shadow-sm focus:border-primary-500 focus:ring-primary-500 text-gray-900 dark:text-white"
                placeholder="e.g., React"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Percentage
              </label>
              <div className="flex items-center space-x-2">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={newSkill.percentage}
                  onChange={(e) => setNewSkill({ ...newSkill, percentage: parseInt(e.target.value) })}
                  className="w-full"
                />
                <span className="text-sm font-medium w-12">{newSkill.percentage}%</span>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Color
              </label>
              <div className="flex items-center space-x-2">
                <input
                  type="color"
                  value={newSkill.color}
                  onChange={(e) => setNewSkill({ ...newSkill, color: e.target.value })}
                  className="h-10 w-10 cursor-pointer rounded border border-gray-300"
                />
                <button
                  type="button"
                  onClick={handleAddSkill}
                  className="flex-1 inline-flex justify-center items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
                >
                  <PlusIcon className="h-4 w-4 mr-2" />
                  Add Skill
                </button>
              </div>
            </div>
          </div>

          {/* Skills List */}
          <div className="space-y-4">
            {skills.map((skill, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-gray-900 dark:text-white">{skill.name}</span>
                    <span className="text-sm font-medium" style={{ color: skill.color }}>
                      {skill.percentage}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="h-2 rounded-full transition-all duration-500"
                      style={{ 
                        width: `${skill.percentage}%`,
                        backgroundColor: skill.color
                      }}
                    />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveSkill(index)}
                  className="ml-4 p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"
                >
                  <TrashIcon className="h-5 w-5" />
                </button>
              </div>
            ))}
            
            {skills.length === 0 && (
              <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                <PhotoIcon className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p>No skills added yet. Add your first skill above.</p>
              </div>
            )}
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end border-t border-gray-200 dark:border-gray-700 pt-6">
          <button
            type="submit"
            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
};

export default AboutEditor;