import { useSection } from '../hooks/useSection.js';
import { motion } from 'framer-motion';
import { FaPlus, FaTrash, FaSave, FaFolder, FaTag, FaLink, FaParagraph } from 'react-icons/fa';

const Projects = () => {
  const { data: projects, setData: setProjects, status, message, save, busy } = useSection('projects', [{ title: "", type: "", link: "", description: "" }], (s) => s.map((x) => ({ title: '', type: '', link: '', description: '', ...x })));

  const handleInputChange = (e, index) => {
    const { name, value } = e.target;
    const newProjects = [...projects];
    newProjects[index][name] = value;
    setProjects(newProjects);
  };

  const handleAddProject = () => {
    setProjects([...projects, { title: "", type: "", link: "", description: "" }]);
  };

  const handleRemoveProject = (index) => {
    const newProjects = projects.filter((_, i) => i !== index);
    setProjects(newProjects);
  };

  const handleSubmit = (e) => { e.preventDefault(); save(projects); };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="admin-card glass-card mx-auto"
    >
      <div className="mb-8">
        <p className="admin-eyebrow"><span className="admin-eyebrow-num">03</span> — Projects</p>
        <h2 className="admin-title mt-2">Manage Projects</h2>
        <p className="admin-subtitle">Add or update the projects showcased on your portfolio.</p>
        <div className="admin-title-rule" aria-hidden="true" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        
        {projects.map((project, index) => (
          <div 
            key={index} 
            className="admin-subcard"
          >
            {/* Remove Card Button */}
            {projects.length > 1 && (
              <button
                type="button"
                onClick={() => handleRemoveProject(index)}
                className="admin-remove-btn"
                aria-label="Remove Project"
              >
                <FaTrash size={14} />
              </button>
            )}

            {/* Project Title */}
            <div className="flex flex-col gap-2 pr-8">
              <label className="admin-label">
                <FaFolder size={12}  />
                <span>Project Title</span>
              </label>
              <input
                type="text"
                name="title"
                value={project.title}
                onChange={(e) => handleInputChange(e, index)}
                className="admin-input"
                placeholder="e.g. Social Manager Pro"
                required
              />
            </div>

            {/* Project Type & Link in Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Type */}
              <div className="flex flex-col gap-2">
                <label className="admin-label">
                  <FaTag size={12}  />
                  <span>Project Category / Type</span>
                </label>
                <input
                  type="text"
                  name="type"
                  value={project.type}
                  onChange={(e) => handleInputChange(e, index)}
                  className="admin-input"
                  placeholder="e.g. Web Application"
                  required
                />
              </div>

              {/* Link */}
              <div className="flex flex-col gap-2">
                <label className="admin-label">
                  <FaLink size={12}  />
                  <span>Project URL Link</span>
                </label>
                <input
                  type="url"
                  name="link"
                  value={project.link}
                  onChange={(e) => handleInputChange(e, index)}
                  className="admin-input"
                  placeholder="https://example.com"
                  required
                />
              </div>
            </div>

            {/* Description */}
            <div className="flex flex-col gap-2">
              <label className="admin-label">
                <FaParagraph size={12}  />
                <span>Description</span>
              </label>
              <textarea
                name="description"
                value={project.description}
                onChange={(e) => handleInputChange(e, index)}
                rows="3"
                className="admin-input"
                placeholder="Briefly explain the project goal and stack..."
                required
              />
            </div>
          </div>
        ))}

        <div className="flex flex-wrap justify-between items-center gap-3 pt-4">
          {/* Add more projects */}
          <button
            type="button"
            onClick={handleAddProject}
            className="admin-btn-secondary"
          >
            <FaPlus size={12} />
            <span>Add Project</span>
          </button>

        {message && (
          <p role={status === 'error' ? 'alert' : 'status'} className={status === 'saved' ? 'admin-toast' : 'text-sm'} style={status === 'saved' ? undefined : { color: status === 'error' ? '#dc2626' : 'var(--accent-text-color)' }}>{message}</p>
        )}
        {status === 'loading' && <p role="status" className="text-sm opacity-70">Loading saved content…</p>}
          {/* Submit Save */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={busy}
            className="admin-btn-primary"
          >
            <FaSave size={14} />
            <span>Save Projects</span>
          </motion.button>
        </div>
      </form>
    </motion.div>
  );
};

export default Projects;
