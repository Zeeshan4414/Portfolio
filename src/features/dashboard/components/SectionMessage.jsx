import PropTypes from 'prop-types';

// Save/load feedback for dashboard sections: success toast, or an
// alert summary listing every field error the server returned, with
// a Reload action on version conflicts (edits stay on screen).
export default function SectionMessage({ status, message, errors, onReload }) {
  if (status === 'loading') return <p role="status" className="text-sm opacity-70">Loading saved content…</p>;
  if (!message && (!errors || errors.length === 0)) return null;
  const isError = status === 'error' || status === 'conflict';
  return (
    <div
      role={isError ? 'alert' : 'status'}
      className={status === 'saved' ? 'admin-toast' : 'text-sm'}
      style={status === 'saved' ? undefined : { color: isError ? '#dc2626' : 'var(--accent-text-color)' }}
    >
      {message && <p>{message}</p>}
      {errors && errors.length > 0 && (
        <ul className="list-disc pl-5 mt-1 space-y-0.5">
          {errors.map((e, i) => <li key={`${e.path}-${i}`}>{e.message}</li>)}
        </ul>
      )}
      {status === 'conflict' && onReload && (
        <button type="button" onClick={onReload} className="admin-btn-secondary mt-2">
          Reload latest version
        </button>
      )}
    </div>
  );
}
SectionMessage.propTypes = {
  status: PropTypes.string,
  message: PropTypes.string,
  errors: PropTypes.arrayOf(PropTypes.shape({ path: PropTypes.string, message: PropTypes.string })),
  onReload: PropTypes.func,
};
