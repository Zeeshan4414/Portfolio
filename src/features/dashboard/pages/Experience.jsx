import { useSection } from '../hooks/useSection.js';
import { motion } from 'framer-motion';
import { FaPlus, FaTrash, FaSave, FaBuilding, FaUserTie, FaCalendarAlt, FaParagraph } from 'react-icons/fa';

const Experience = () => {
  const { data: experiences, setData: setExperiences, status, message, save, busy } = useSection('experience', [{ company: "", role: "", duration: "", description: "" }], (s) => s.map((x) => ({ company: '', role: '', duration: '', ...x, description: Array.isArray(x.description) ? x.description.join('\n') : (x.description || '') })));

  const handleInputChange = (e, index) => {
    const { name, value } = e.target;
    const newExperiences = [...experiences];
    newExperiences[index][name] = value;
    setExperiences(newExperiences);
  };

  const handleAddExperience = () => {
    setExperiences([...experiences, { company: "", role: "", duration: "", description: "" }]);
  };

  const handleRemoveExperience = (index) => {
    const newExperiences = experiences.filter((_, i) => i !== index);
    setExperiences(newExperiences);
  };

  const handleSubmit = (e) => { e.preventDefault(); save(experiences.map((x) => ({ ...x, description: x.description.split('\n').map((s) => s.trim()).filter(Boolean) }))); };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="admin-card glass-card mx-auto"
    >
      <div className="mb-8">
        <p className="admin-eyebrow"><span className="admin-eyebrow-num">05</span> — Experience</p>
        <h2 className="admin-title mt-2">Manage Experience Timeline</h2>
        <p className="admin-subtitle">Roles and milestones shown on your experience timeline.</p>
        <div className="admin-title-rule" aria-hidden="true" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        
        {experiences.map((exp, index) => (
          <div 
            key={index} 
            className="admin-subcard"
          >
            {/* Remove Card Button */}
            {experiences.length > 1 && (
              <button
                type="button"
                onClick={() => handleRemoveExperience(index)}
                className="admin-remove-btn"
                aria-label="Remove Experience"
              >
                <FaTrash size={14} />
              </button>
            )}

            {/* Company Name */}
            <div className="flex flex-col gap-2 pr-8">
              <label className="admin-label">
                <FaBuilding size={12}  />
                <span>Company Name</span>
              </label>
              <input
                type="text"
                name="company"
                value={exp.company}
                onChange={(e) => handleInputChange(e, index)}
                className="admin-input"
                placeholder="e.g. Xcatalyst.io"
                required
              />
            </div>

            {/* Role & Duration in Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Role */}
              <div className="flex flex-col gap-2">
                <label className="admin-label">
                  <FaUserTie size={12}  />
                  <span>Job Role / Title</span>
                </label>
                <input
                  type="text"
                  name="role"
                  value={exp.role}
                  onChange={(e) => handleInputChange(e, index)}
                  className="admin-input"
                  placeholder="e.g. Junior MERN Stack Developer"
                  required
                />
              </div>

              {/* Duration */}
              <div className="flex flex-col gap-2">
                <label className="admin-label">
                  <FaCalendarAlt size={12}  />
                  <span>Duration</span>
                </label>
                <input
                  type="text"
                  name="duration"
                  value={exp.duration}
                  onChange={(e) => handleInputChange(e, index)}
                  className="admin-input"
                  placeholder="e.g. Jul 2025 - Present"
                  required
                />
              </div>
            </div>

            {/* Description */}
            <div className="flex flex-col gap-2">
              <label className="admin-label">
                <FaParagraph size={12}  />
                <span>Description / Achievements</span>
              </label>
              <textarea
                name="description"
                value={exp.description}
                onChange={(e) => handleInputChange(e, index)}
                rows="3"
                className="admin-input"
                placeholder="Describe your responsibilities, tools used, and metrics..."
                required
              />
            </div>
          </div>
        ))}

        <div className="flex flex-wrap justify-between items-center gap-3 pt-4">
          {/* Add more experience */}
          <button
            type="button"
            onClick={handleAddExperience}
            className="admin-btn-secondary"
          >
            <FaPlus size={12} />
            <span>Add Experience</span>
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
            <span>Save Timeline</span>
          </motion.button>
        </div>
      </form>
    </motion.div>
  );
};

export default Experience;
