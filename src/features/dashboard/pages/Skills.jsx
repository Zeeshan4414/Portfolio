import { useSection } from '../hooks/useSection.js';
import SectionMessage from '../components/SectionMessage.jsx';
import { motion } from 'framer-motion';
import { FaPlus, FaTrash, FaSave, FaLayerGroup, FaListUl } from 'react-icons/fa';

const Skills = () => {
  const { data: categories, setData: setCategories, status, message, errors, save, reload, busy } = useSection(
    'skills',
    [{ category: '', items: '' }],
    (s) => s.map((x) => ({ category: x.category || '', items: Array.isArray(x.items) ? x.items.join(', ') : (x.items || '') })),
  );

  const handleInputChange = (e, index) => {
    const { name, value } = e.target;
    const next = [...categories];
    next[index][name] = value;
    setCategories(next);
  };
  const handleAdd = () => setCategories([...categories, { category: '', items: '' }]);
  const handleRemove = (index) => setCategories(categories.filter((_, i) => i !== index));
  const handleSubmit = (e) => {
    e.preventDefault();
    save(categories.map((x) => ({
      category: x.category.trim(),
      items: x.items.split(',').map((s) => s.trim()).filter(Boolean),
    })));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="admin-card glass-card mx-auto"
    >
      <div className="mb-8">
        <p className="admin-eyebrow"><span className="admin-eyebrow-num">06</span> — Skills</p>
        <h2 className="admin-title mt-2">Manage Skills</h2>
        <p className="admin-subtitle">Skill categories shown in your About section. Items are comma-separated.</p>
        <div className="admin-title-rule" aria-hidden="true" />
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-8">
        {categories.map((cat, index) => (
          <div key={index} className="admin-subcard">
            {categories.length > 1 && (
              <button type="button" onClick={() => handleRemove(index)} className="admin-remove-btn" aria-label="Remove Category">
                <FaTrash size={14} />
              </button>
            )}
            <div className="flex flex-col gap-2 pr-8">
              <label className="admin-label">
                <FaLayerGroup size={12} />
                <span>Category</span>
              </label>
              <input
                type="text"
                name="category"
                value={cat.category}
                onChange={(e) => handleInputChange(e, index)}
                className="admin-input"
                placeholder="e.g. Frontend"
                required
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="admin-label">
                <FaListUl size={12} />
                <span>Skills (Comma-separated)</span>
              </label>
              <textarea
                name="items"
                value={cat.items}
                onChange={(e) => handleInputChange(e, index)}
                rows="3"
                className="admin-input"
                placeholder="e.g. React.js, Next.js, Tailwind CSS"
                required
              />
            </div>
          </div>
        ))}

        <div className="flex flex-wrap justify-between items-center gap-3 pt-4">
          <button type="button" onClick={handleAdd} className="admin-btn-secondary">
            <FaPlus size={12} />
            <span>Add Category</span>
          </button>
          <SectionMessage status={status} message={message} errors={errors} onReload={reload} />
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={busy} aria-busy={busy}
            className="admin-btn-primary"
          >
            <FaSave size={14} />
            <span>Save Skills</span>
          </motion.button>
        </div>
      </form>
    </motion.div>
  );
};

export default Skills;
