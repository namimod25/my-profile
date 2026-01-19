import React, { useState } from 'react';
import { 
  PlusIcon, 
  TrashIcon, 
  PhotoIcon,
  LinkIcon,
  StarIcon,
  EyeIcon,
  CodeBracketIcon 
} from '@heroicons/react/24/outline';

const ProjectsEditor = ({ data = [], onSave }) => {
  const [projects, setProjects] = useState(data || []);
  const [editingIndex, setEditingIndex] = useState(null);
  const [newProject, setNewProject] = useState({
    title: '',
    description: '',
    technologies: [''],
    imageUrl: '',
    liveUrl: '',
    githubUrl: '',
    featured: false
  });

  const handleAddProject = () => {
    if (newProject.title && newProject.description) {
      if (editingIndex !== null) {
        const updated = [...projects];
        updated[editingIndex] = newProject;
        setProjects(updated);
        setEditingIndex(null);
      } else {
        setProjects([...projects, newProject]);
      }
      setNewProject({
        title: '',
        description: '',
        technologies: [''],
        imageUrl: '',
        liveUrl: '',
        githubUrl: '',
        featured: false
      });
    }
  };

  const handleEditProject = (index) => {
    setNewProject(projects[index]);
    setEditingIndex(index);
  };

  const handleRemoveProject = (index) => {
    setProjects(projects.filter((_, i) => i !== index));
  };

  const handleAddTechnology = () => {
    setNewProject({
      ...newProject,
      technologies: [...newProject.technologies, '']
    });
  };

  const handleRemoveTechnology = (index) => {
    setNewProject({
      ...newProject,
      technologies: newProject.technologies.filter((_, i) => i !== index)
    });
  };

  const handleTechnologyChange = (index, value) => {
    const updatedTech = [...newProject.technologies];
    updatedTech[index] = value;
    setNewProject({ ...newProject, technologies: updatedTech });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewProject({ ...newProject, imageUrl: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(projects);
  };

  return (
    <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-6">
      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* Project Form */}
        <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <CodeBracketIcon className="h-5 w-5 mr-2 text-green-500" />
            {editingIndex !== null ? 'Edit Project' : 'Add New Project'}
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Column */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Project Title *
                </label>
                <input
                  type="text"
                  value={newProject.title}
                  onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                  className="block w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-dark-700 shadow-sm"
                  placeholder="e.g., E-commerce Platform"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Description *
                </label>
                <textarea
                  rows={4}
                  value={newProject.description}
                  onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                  className="block w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-dark-700 shadow-sm"
                  placeholder="Describe your project..."
                  required
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Technologies
                  </label>
                  <button
                    type="button"
                    onClick={handleAddTechnology}
                    className="text-sm text-primary-600 hover:text-primary-700"
                  >
                    + Add Technology
                  </button>
                </div>
                <div className="space-y-2">
                  {newProject.technologies.map((tech, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <input
                        type="text"
                        value={tech}
                        onChange={(e) => handleTechnologyChange(index, e.target.value)}
                        className="flex-1 rounded-lg border-gray-300 dark:border-gray-600 dark:bg-dark-700 shadow-sm"
                        placeholder="e.g., React, Node.js"
                      />
                      {newProject.technologies.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveTechnology(index)}
                          className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded"
                        >
                          <TrashIcon className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Live URL
                  </label>
                  <div className="flex items-center">
                    <LinkIcon className="h-5 w-5 text-gray-400 mr-2" />
                    <input
                      type="url"
                      value={newProject.liveUrl}
                      onChange={(e) => setNewProject({ ...newProject, liveUrl: e.target.value })}
                      className="block w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-dark-700 shadow-sm"
                      placeholder="https://example.com"
                    />
                  </div>
                </div>
                
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    GitHub URL
                  </label>
                  <div className="flex items-center">
                    <CodeBracketIcon className="h-5 w-5 text-gray-400 mr-2" />
                    <input
                      type="url"
                      value={newProject.githubUrl}
                      onChange={(e) => setNewProject({ ...newProject, githubUrl: e.target.value })}
                      className="block w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-dark-700 shadow-sm"
                      placeholder="https://github.com/username/repo"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="featured"
                  checked={newProject.featured}
                  onChange={(e) => setNewProject({ ...newProject, featured: e.target.checked })}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                />
                <label htmlFor="featured" className="ml-2 block text-sm text-gray-700 dark:text-gray-300">
                  <div className="flex items-center">
                    <StarIcon className="h-4 w-4 text-yellow-500 mr-1" />
                    Feature this project
                  </div>
                </label>
              </div>
            </div>

            {/* Right Column - Image Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                Project Image
              </label>
              <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center">
                {newProject.imageUrl ? (
                  <div className="relative">
                    <img
                      src={newProject.imageUrl}
                      alt="Project preview"
                      className="w-full h-48 object-cover rounded-lg mb-4"
                    />
                    <button
                      type="button"
                      onClick={() => setNewProject({ ...newProject, imageUrl: '' })}
                      className="absolute top-2 right-2 p-1 bg-red-600 text-white rounded-full"
                    >
                      <TrashIcon className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <>
                    <PhotoIcon className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      Drag & drop or click to upload
                    </p>
                    <input
                      type="file"
                      id="project-image"
                      className="hidden"
                      accept="image/*"
                      onChange={handleImageUpload}
                    />
                    <label
                      htmlFor="project-image"
                      className="inline-block px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 cursor-pointer"
                    >
                      Choose Image
                    </label>
                  </>
                )}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleAddProject}
            className="w-full mt-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
          >
            {editingIndex !== null ? 'Update Project' : 'Add Project'}
          </button>
        </div>

        {/* Projects List */}
        <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Projects ({projects.length})
            </h3>
            <span className="text-sm text-gray-500">
              {projects.filter(p => p.featured).length} featured
            </span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <div 
                key={index} 
                className={`border rounded-lg overflow-hidden ${
                  project.featured 
                    ? 'border-yellow-500 dark:border-yellow-600 shadow-lg' 
                    : 'border-gray-200 dark:border-gray-700'
                }`}
              >
                {project.featured && (
                  <div className="bg-yellow-500 text-white text-xs font-bold px-3 py-1 flex items-center">
                    <StarIcon className="h-3 w-3 mr-1" />
                    Featured
                  </div>
                )}
                
                <div className="p-4">
                  <div className="h-40 bg-gray-100 dark:bg-gray-700 rounded-lg mb-4 overflow-hidden">
                    {project.imageUrl ? (
                      <img
                        src={project.imageUrl}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <PhotoIcon className="h-12 w-12 text-gray-400" />
                      </div>
                    )}
                  </div>
                  
                  <h4 className="font-bold text-gray-900 dark:text-white mb-2">{project.title}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <div className="flex space-x-2">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded"
                          title="Live Demo"
                        >
                          <EyeIcon className="h-4 w-4" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 text-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 rounded"
                          title="GitHub"
                        >
                          <CodeBracketIcon className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                    
                    <div className="flex space-x-2">
                      <button
                        type="button"
                        onClick={() => handleEditProject(index)}
                        className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRemoveProject(index)}
                        className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            
            {projects.length === 0 && (
              <div className="col-span-3 text-center py-12 text-gray-500 dark:text-gray-400">
                <CodeBracketIcon className="h-16 w-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg mb-2">No projects added yet</p>
                <p>Start by adding your first project above</p>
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

export default ProjectsEditor;