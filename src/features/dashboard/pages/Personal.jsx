import ImageUploadField from '../components/ImageUploadField.jsx';
import aboutFallback from '../../../assets/about-480.webp';
import { useSection } from "../hooks/useSection.js";
import { motion } from "framer-motion";
import { FaUserEdit, FaBriefcase, FaFolderOpen, FaCheckCircle, FaLaptopCode, FaSave } from "react-icons/fa";

const Personal = () => {
  const { data: formData, setData: setFormData, status, message, save, busy } = useSection(
    'personal',
    { aboutImage: null, introduction: "", skills: "", projects: "", services: "", clients: "" },
    (s, init) => ({ ...init, ...s, skills: Array.isArray(s.skills) ? s.skills.join(', ') : (s.skills || '') }),
  );

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    save({ ...formData, skills: formData.skills.split(',').map((s) => s.trim()).filter(Boolean) });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="admin-card glass-card mx-auto"
    >
      <div className="mb-8">
        <p className="admin-eyebrow"><span className="admin-eyebrow-num">02</span> — About</p>
        <h2 className="admin-title mt-2">Edit About Info</h2>
        <p className="admin-subtitle">Biography, skills and the headline numbers shown in your About section.</p>
        <div className="admin-title-rule" aria-hidden="true" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* About Photo */}
        <ImageUploadField label="About Photo" description="About portrait (3:4)." value={formData.aboutImage} fallbackSrc={aboutFallback} aspectRatio="3 / 4" outputWidth={720} outputHeight={960} maxBytes={350*1024} onChange={(aboutImage)=>setFormData((f)=>({...f,aboutImage}))} />
        {/* Introduction */}
        <div className="flex flex-col gap-2">
          <label className="admin-label">
            <FaUserEdit size={12}  />
            <span>Biography / Intro text</span>
          </label>
          <textarea
            name="introduction"
            value={formData.introduction}
            onChange={handleInputChange}
            rows="5"
            className="admin-input"
            placeholder="Write a brief bio about yourself..."
            required
          />
        </div>

        {/* Skills */}
        <div className="flex flex-col gap-2">
          <label className="admin-label">
            <FaLaptopCode size={12}  />
            <span>Skills (Comma-separated)</span>
          </label>
          <input
            type="text"
            name="skills"
            value={formData.skills}
            onChange={handleInputChange}
            className="admin-input"
            placeholder="e.g. React.js, Node.js, Tailwind CSS"
            required
          />
        </div>

        {/* Numeric stats grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Projects */}
          <div className="flex flex-col gap-2">
            <label className="admin-label">
              <FaFolderOpen size={12}  />
              <span>Projects Count</span>
            </label>
            <input
              type="number"
              name="projects"
              value={formData.projects}
              onChange={handleInputChange}
              className="admin-input"
              placeholder="e.g. 15"
              required
            />
          </div>

          {/* Services */}
          <div className="flex flex-col gap-2">
            <label className="admin-label">
              <FaBriefcase size={12}  />
              <span>Services Count</span>
            </label>
            <input
              type="number"
              name="services"
              value={formData.services}
              onChange={handleInputChange}
              className="admin-input"
              placeholder="e.g. 9"
              required
            />
          </div>

          {/* Clients */}
          <div className="flex flex-col gap-2">
            <label className="admin-label">
              <FaCheckCircle size={12}  />
              <span>Happy Clients</span>
            </label>
            <input
              type="number"
              name="clients"
              value={formData.clients}
              onChange={handleInputChange}
              className="admin-input"
              placeholder="e.g. 5"
              required
            />
          </div>
        </div>

        {message && (
          <p role={status === 'error' ? 'alert' : 'status'} className={status === 'saved' ? 'admin-toast' : 'text-sm'} style={status === 'saved' ? undefined : { color: status === 'error' ? '#dc2626' : 'var(--accent-text-color)' }}>{message}</p>
        )}
        {status === 'loading' && <p role="status" className="text-sm opacity-70">Loading saved content…</p>}
        {/* Save Button */}
        <div className="pt-4 flex justify-end">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={busy}
            className="admin-btn-primary"
          >
            <FaSave size={14} />
            <span>Save About Info</span>
          </motion.button>
        </div>
      </form>
    </motion.div>
  );
};

export default Personal;
