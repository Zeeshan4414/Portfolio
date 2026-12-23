import { useSection } from "../hooks/useSection.js";
import { motion } from "framer-motion";
import { FaPlus, FaTrash, FaSave, FaBriefcase, FaParagraph } from "react-icons/fa";

const Skill = () => {
  const { data: services, setData: setServices, status, message, save, busy } = useSection('services', [{ serviceName: "", description: "" }], (s) => s.map((x) => ({ ...x, serviceName: x.serviceName || x.title || '', description: x.description || '' })));

  const handleInputChange = (e, index) => {
    const { name, value } = e.target;
    const newServices = [...services];
    newServices[index][name] = value;
    setServices(newServices);
  };

  const handleAddService = () => {
    setServices([...services, { serviceName: "", description: "" }]);
  };

  const handleRemoveService = (index) => {
    const newServices = services.filter((_, i) => i !== index);
    setServices(newServices);
  };

  const handleSubmit = (e) => { e.preventDefault(); save(services.map(({ serviceName, ...rest }) => ({ ...rest, title: serviceName }))); };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="admin-card glass-card mx-auto"
    >
      <div className="mb-8">
        <p className="admin-eyebrow"><span className="admin-eyebrow-num">04</span> — Services</p>
        <h2 className="admin-title mt-2">Manage Services</h2>
        <p className="admin-subtitle">The services you offer, shown in your Services section.</p>
        <div className="admin-title-rule" aria-hidden="true" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        
        {services.map((service, index) => (
          <div 
            key={index} 
            className="admin-subcard"
          >
            {/* Remove Card Button */}
            {services.length > 1 && (
              <button
                type="button"
                onClick={() => handleRemoveService(index)}
                className="admin-remove-btn"
                aria-label="Remove Service"
              >
                <FaTrash size={14} />
              </button>
            )}

            {/* Service Title */}
            <div className="flex flex-col gap-2 pr-8">
              <label className="admin-label">
                <FaBriefcase size={12}  />
                <span>Service Title</span>
              </label>
              <input
                type="text"
                name="serviceName"
                value={service.serviceName}
                onChange={(e) => handleInputChange(e, index)}
                className="admin-input"
                placeholder="e.g. Frontend Development"
                required
              />
            </div>

            {/* Service Description */}
            <div className="flex flex-col gap-2">
              <label className="admin-label">
                <FaParagraph size={12}  />
                <span>Description</span>
              </label>
              <textarea
                name="description"
                value={service.description}
                onChange={(e) => handleInputChange(e, index)}
                rows="3"
                className="admin-input"
                placeholder="Describe this service offering..."
                required
              />
            </div>
          </div>
        ))}

        <div className="flex flex-wrap justify-between items-center gap-3 pt-4">
          {/* Add more service */}
          <button
            type="button"
            onClick={handleAddService}
            className="admin-btn-secondary"
          >
            <FaPlus size={12} />
            <span>Add Service</span>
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
            <span>Save Services</span>
          </motion.button>
        </div>
      </form>
    </motion.div>
  );
};

export default Skill;
