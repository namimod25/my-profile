import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { 
  PlusIcon, 
  TrashIcon, 
  CalendarIcon,
  BuildingOfficeIcon,
  PencilSquareIcon 
} from '@heroicons/react/24/outline';

const ExperienceEditor = ({ data = [], onSave }) => {
  const [experiences, setExperiences] = useState(data || []);
  const [editingIndex, setEditingIndex] = useState(null);
  const [newExperience, setNewExperience] = useState({
    company: '',
    position: '',
    period: '',
    description: [''],
    technologies: ['']
  });

  const handleAddExperience = () => {
    if (newExperience.company && newExperience.position) {
      if (editingIndex !== null) {
        const updated = [...experiences];
        updated[editingIndex] = newExperience;
        setExperiences(updated);
        setEditingIndex(null);
      } else {
        setExperiences([...experiences, newExperience]);
      }
      setNewExperience({
        company: '',
        position: '',
        period: '',
        description: [''],
        technologies: ['']
      });
    }
  };

  const handleEditExperience = (index) => {
    setNewExperience(experiences[index]);
    setEditingIndex(index);
  };

  const handleRemoveExperience = (index) => {
    setExperiences(experiences.filter((_, i) => i !== index));
  };

  const handleAddDescription = () => {
    setNewExperience({
      ...newExperience,
      description: [...newExperience.description, '']
    });
  };

  const handleRemoveDescription = (descIndex) => {
    setNewExperience({
      ...newExperience,
      description: newExperience.description.filter((_, i) => i !== descIndex)
    });
  };

  const handleDescriptionChange = (index, value) => {
    const updatedDesc = [...newExperience.description];
    updatedDesc[index] = value;
    setNewExperience({ ...newExperience, description: updatedDesc });
  };

  const handleAddTechnology = () => {
    setNewExperience({
      ...newExperience,
      technologies: [...newExperience.technologies, '']
    });
  };

  const handleRemoveTechnology = (techIndex) => {
    setNewExperience({
      ...newExperience,
      technologies: newExperience.technologies.filter((_, i) => i !== techIndex)
    });
  };

  const handleTechnologyChange = (index, value) => {
    const updatedTech = [...newExperience.technologies];
    updatedTech[index] = value;
    setNewExperience({ ...newExperience, technologies: updatedTech });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(experiences);
  };

  return (
    <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-6">
      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* Experience Form */}
        <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <BuildingOfficeIcon className="h-5 w-5 mr-2 text-blue-500" />
            {editingIndex !== null ? 'Edit Experience' : 'Add New Experience'}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Company Name
              </label>
              <input
                type="text"
                value={newExperience.company}
                onChange={(e) => setNewExperience({ ...newExperience, company: e.target.value })}
                className="block w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-dark-700 shadow-sm text-gray-900 dark:text-white"
                placeholder="e.g., Google"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Position
              </label>
              <input
                type="text"
                value={newExperience.position}
                onChange={(e) => setNewExperience({ ...newExperience, position: e.target.value })}
                className="block w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-dark-700 shadow-sm text-gray-900 dark:text-white"
                placeholder="e.g., Senior Developer"
                required
              />
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              <CalendarIcon className="h-4 w-4 inline mr-1" />
              Period
            </label>
            <input
              type="text"
              value={newExperience.period}
              onChange={(e) => setNewExperience({ ...newExperience, period: e.target.value })}
              className="block w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-dark-700 shadow-sm text-gray-900 dark:text-white"
              placeholder="e.g., 2022 - Present"
            />
          </div>

          {/* Description */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Description Points
              </label>
              <button
                type="button"
                onClick={handleAddDescription}
                className="text-sm text-primary-600 hover:text-primary-700"
              >
                + Add Point
              </button>
            </div>
            <div className="space-y-2">
              {newExperience.description.map((desc, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={desc}
                    onChange={(e) => handleDescriptionChange(index, e.target.value)}
                    className="block w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-dark-700 shadow-sm text-gray-900 dark:text-white"
                    placeholder="Describe your responsibilities and achievements"
                  />
                  {newExperience.description.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveDescription(index)}
                      className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded"
                    >
                      <TrashIcon className="h-4 w-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Technologies */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Technologies Used
              </label>
              <button
                type="button"
                onClick={handleAddTechnology}
                className="text-sm text-primary-600 hover:text-primary-700"
              >
                + Add Technology
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {newExperience.technologies.map((tech, index) => (
                <div key={index} className="flex items-center bg-gray-100 dark:bg-gray-700 rounded-lg px-3 py-1">
                  <input
                    type="text"
                    value={tech}
                    onChange={(e) => handleTechnologyChange(index, e.target.value)}
                    className="block w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-dark-700 shadow-sm text-gray-900 dark:text-white"
                    placeholder="e.g., React"
                  />
                  {newExperience.technologies.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveTechnology(index)}
                      className="ml-2 text-red-500 hover:text-red-600"
                    >
                      ×
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={handleAddExperience}
            className="w-full py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
          >
            {editingIndex !== null ? 'Update Experience' : 'Add Experience'}
          </button>
        </div>

        {/* Experience List */}
        <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Experience Items ({experiences.length})
          </h3>
          
          <div className="space-y-4">
            {experiences.map((exp, index) => (
              <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white">{exp.position}</h4>
                    <p className="text-primary-600 dark:text-primary-400">{exp.company}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{exp.period}</p>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      type="button"
                      onClick={() => handleEditExperience(index)}
                      className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded"
                    >
                      <PencilSquareIcon className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRemoveExperience(index)}
                      className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded"
                    >
                      <TrashIcon className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-1 mb-3">
                  {exp.description.map((desc, idx) => (
                    <li key={idx}>{desc}</li>
                  ))}
                </ul>
                
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
            
            {experiences.length === 0 && (
              <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                <BuildingOfficeIcon className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p>No experience added yet. Add your first experience above.</p>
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
            Save All Changes
          </button>
        </div>
      </form>
    </div>
  );
};

export default ExperienceEditor;