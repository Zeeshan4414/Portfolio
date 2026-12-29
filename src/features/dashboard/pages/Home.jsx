import ResumeUploadField from '../components/ResumeUploadField.jsx';
import resumeFallback from '../../../assets/Zeeshan_Resume(Updated).pdf';
import ImageUploadField from '../components/ImageUploadField.jsx';
import profileFallback from '../../../assets/profile-440.webp';
import { useSection } from '../hooks/useSection.js';
import SectionMessage from '../components/SectionMessage.jsx';
import { motion } from 'framer-motion';
import { FaUser, FaBriefcase, FaGlobe, FaFileAlt, FaSave } from 'react-icons/fa';

const Home = () => {
  const { data: formData, setData: setFormData, status, message, errors, save, reload, busy } = useSection(
    'hero',
    { name: '', work: '', country: '', description: '', profileImage: null, resume: null },
    (s, init) => ({ ...init, name: s.name || '', work: s.work || s.role || '', country: s.country || s.location || '', description: s.description || s.tagline || '', profileImage: s.profileImage ?? null, resume: s.resume ?? null }),
  );

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  
  const handleSubmit = (e) => {
    e.preventDefault();
    save(formData);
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

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        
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
        <ImageUploadField label="Profile Photo" description="Circular hero photo (1:1)." value={formData.profileImage} fallbackSrc={profileFallback} aspectRatio="1 / 1" outputWidth={440} outputHeight={440} maxBytes={200*1024} circular onChange={(profileImage)=>setFormData((f)=>({...f,profileImage}))} />
        <ResumeUploadField value={formData.resume} fallbackHref={resumeFallback} onChange={(resume)=>setFormData((f)=>({...f,resume}))} />

        <SectionMessage status={status} message={message} errors={errors} onReload={reload} />
        {/* Save Button */}
        <div className="pt-4 flex justify-end">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={busy} aria-busy={busy}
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
