import { useState } from 'react';
import PropTypes from 'prop-types';
const MAX_BYTES = 200 * 1024;
const formatSize = (bytes) => bytes ? `${(bytes / 1024).toFixed(1)} KB` : 'Bundled default';
export default function ResumeUploadField({ value, fallbackHref, onChange }) {
  const [error, setError] = useState('');
  const selectFile = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (file.size > MAX_BYTES) { setError('CV PDF must be 200KB or smaller.'); return; }
    if (!/\.pdf$/i.test(file.name)) { setError('Choose a PDF file.'); return; }
    const header = new Uint8Array(await file.slice(0, 5).arrayBuffer());
    if (String.fromCharCode(...header) !== '%PDF-') { setError('That file is not a valid PDF.'); return; }
    const reader = new FileReader();
    reader.onload = () => { onChange({ dataUrl: reader.result, fileName: file.name, size: file.size, uploadedAt: new Date().toISOString() }); setError(''); };
    reader.onerror = () => setError('That PDF could not be read.');
    reader.readAsDataURL(file);
  };
  const href = value?.dataUrl || fallbackHref;
  const fileName = value?.fileName || 'Zeeshan Ahmad Resume.pdf (bundled default)';
  return (
    <div className="flex flex-col gap-3">
      <div><p className="admin-label">CV / Resume</p><p className="text-sm opacity-70">PDF only, max 200KB. Save the form to publish it as My Resume.</p></div>
      <dl className="grid gap-1 text-sm">
        <div><dt className="inline font-medium">File: </dt><dd className="inline">{fileName}</dd></div>
        <div><dt className="inline font-medium">Size: </dt><dd className="inline">{formatSize(value?.size)}</dd></div>
        <div><dt className="inline font-medium">Uploaded: </dt><dd className="inline">{value?.uploadedAt ? new Date(value.uploadedAt).toLocaleString() : 'Using bundled default'}</dd></div>
      </dl>
      <div className="flex flex-wrap gap-2">
        <a className="admin-btn-secondary" href={href} target="_blank" rel="noreferrer">Preview CV</a>
        <a className="admin-btn-secondary" href={href} download={value?.fileName || 'Zeeshan Ahmad Resume.pdf'}>Download CV</a>
        <label className="admin-btn-secondary cursor-pointer">{value ? 'Replace CV' : 'Upload CV'}<input type="file" accept="application/pdf,.pdf" className="hidden" onChange={selectFile} /></label>
        {value && <button type="button" className="admin-btn-secondary" onClick={() => onChange(null)}>Remove / use default</button>}
      </div>
      {error && <p role="alert" className="text-sm" style={{ color: '#dc2626' }}>{error}</p>}
    </div>
  );
}
ResumeUploadField.propTypes = {
  value: PropTypes.shape({ dataUrl: PropTypes.string, fileName: PropTypes.string, size: PropTypes.number, uploadedAt: PropTypes.string }),
  fallbackHref: PropTypes.string.isRequired, onChange: PropTypes.func.isRequired,
};
