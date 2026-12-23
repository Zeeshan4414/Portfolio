import { useSection } from '../hooks/useSection.js';
import { motion } from 'framer-motion';
import { FaUser, FaBriefcase, FaGlobe, FaFileAlt, FaCamera, FaSave } from 'react-icons/fa';

const Home = () => {
  const { data: formData, setData: setFormData, status, message, save, busy } = useSection(
    'hero',
    { name: '', work: '', country: '', description: '', profilePhoto: null },
    (s, init) => ({ ...init, name: s.name || '', work: s.work || s.role || '', country: s.country || s.location || '', description: s.description || s.tagline || '' }),
  );

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, profilePhoto: e.target.files[0] });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Photo upload has no storage backend yet: the file is not sent,
    // the bundled portrait stays. Text fields publish to the hero.
    const { profilePhoto, ...rest } = formData;
    void profilePhoto;
    save(rest);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="admin-card glass-card mx-auto"
    >
      <div className="mb-8">
        <p className="admin-eyebrow"><span className="admin-eyebrow-num">01</span> — Header</p>
        <h2 className="admin-title mt-2">Edit Header Details</h2>
        <p className="admin-subtitle">Update the name, role, location and summary shown at the top of your portfolio.</p>
        <div className="admin-title-rule" aria-hidden="true" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Name */}
        <div className="flex flex-col gap-2">
          <label className="admin-label">
            <FaUser size={12}  />
            <span>Full Name</span>
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            className="admin-input"
            placeholder="Enter your full name"
            required
          />
        </div>

        {/* Work */}
        <div className="flex flex-col gap-2">
          <label className="admin-label">
            <FaBriefcase size={12}  />
            <span>Professional Role</span>
          </label>
          <input
            type="text"
            name="work"
            value={formData.work}
            onChange={handleInputChange}
            className="admin-input"
            placeholder="e.g. MERN Stack Developer"
            required
          />
        </div>

        {/* Country */}
        <div className="flex flex-col gap-2">
          <label className="admin-label">
            <FaGlobe size={12}  />
            <span>Location / Country</span>
          </label>
          <input
            type="text"
            name="country"
            value={formData.country}
            onChange={handleInputChange}
            className="admin-input"
            placeholder="e.g. Pakistan"
            required
          />
        </div>

        {/* Description */}
        <div className="flex flex-col gap-2">
          <label className="admin-label">
            <FaFileAlt size={12}  />
            <span>Profile Summary</span>
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            rows="4"
            className="admin-input"
            placeholder="Brief intro about yourself..."
            required
          />
        </div>

        {/* Profile Photo */}
        <div className="flex flex-col gap-2">
          <label className="admin-label">
            <FaCamera size={12}  />
            <span>Profile Avatar Photo</span>
          </label>
          <div className="flex items-center justify-center w-full">
            <label className="admin-dropzone">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <FaCamera size={24} className="mb-2 text-[var(--accent-text-color)]" />
                <p className="text-sm">
                  {formData.profilePhoto ? formData.profilePhoto.name : "Click to select a profile photo"}
                </p>
              </div>
              <input
                type="file"
                name="profilePhoto"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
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
            <span>Save Settings</span>
          </motion.button>
        </div>
      </form>
    </motion.div>
  );
};

export default Home;
