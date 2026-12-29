import { useCallback, useEffect, useRef, useState } from 'react';
import { getSection, putSection } from '../../../services/api.js';

// Loads one CMS section into form state and saves it back.
// mapIn(serverData, initial) -> form state; empty/unseeded sections
// keep the initial (bundled/blank) state and say so instead of
// wiping the form. Save errors surface field-level details inline;
// form state is never lost on error. Section forms use noValidate:
// native browser validation (required/type=url/type=number) would
// block submit before these friendly server field errors can show. The loaded version is sent back
// as expectedVersion so a stale tab gets a 409 instead of silently
// overwriting a newer save.
function focusFirstError(details) {
  if (!Array.isArray(details) || details.length === 0) return;
  const first = details[0];
  const match = /^data(?:\[(\d+)\])?\.(\w+)/.exec(first.path || '');
  if (!match) return;
  const [, index, field] = match;
  const aliases = { title: 'serviceName' };
  let inputs = document.querySelectorAll(`input[name="${field}"], textarea[name="${field}"]`);
  if (inputs.length === 0 && aliases[field]) {
    inputs = document.querySelectorAll(`input[name="${aliases[field]}"], textarea[name="${aliases[field]}"]`);
  }
  const el = inputs[index ? Number(index) : 0] || inputs[0];
  if (el) {
    el.setAttribute('aria-invalid', 'true');
    el.focus({ preventScroll: false });
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

export function useSection(section, initial, mapIn) {
  const [data, setData] = useState(initial);
  const [status, setStatus] = useState('loading'); // loading|ready|saving|saved|error|conflict
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState([]);
  const versionRef = useRef(undefined);
  const savingRef = useRef(false);
  const initialRef = useRef(initial);
  const mapRef = useRef(mapIn);

  const load = useCallback(async () => {
    const doc = await getSection(section);
    versionRef.current = doc?.version;
    const server = doc?.data;
    const empty = !server || (Array.isArray(server) ? server.length === 0
      : Object.values(server).every((v) => v === '' || v == null || (typeof v === 'object' && Object.keys(v).length === 0)));
    if (empty) { setMessage('Not seeded yet — showing current form values. Save to publish.'); }
    else setData(mapRef.current ? mapRef.current(server, initialRef.current) : server);
    return doc;
  }, [section]);

  useEffect(() => {
    let alive = true;
    load()
      .then(() => { if (alive) setStatus('ready'); })
      .catch((err) => { if (alive) { setStatus('error'); setMessage(`Could not load saved content: ${err.message}`); } });
    return () => { alive = false; };
  }, [load]);

  const reload = useCallback(async () => {
    setStatus('loading'); setErrors([]);
    try {
      await load();
      setStatus('ready'); setMessage('Reloaded the latest saved version.');
    } catch (err) {
      setStatus('error'); setMessage(`Could not reload: ${err.message}`);
    }
  }, [load]);

  const save = useCallback(async (payload) => {
    if (savingRef.current) return false; // double-submit guard
    savingRef.current = true;
    setStatus('saving'); setMessage(''); setErrors([]);
    document.querySelectorAll('[aria-invalid="true"]').forEach((el) => el.removeAttribute('aria-invalid'));
    try {
      const doc = await putSection(section, payload, versionRef.current);
      if (doc?.version !== undefined) versionRef.current = doc.version;
      try { localStorage.removeItem('portfolio-content-v2'); localStorage.removeItem('portfolio-content-v1'); } catch { /* ignore */ }
      setStatus('saved'); setMessage('Saved. The public portfolio now serves this content.');
      setTimeout(() => { setStatus('ready'); setMessage(''); }, 4000);
      return true;
    } catch (err) {
      const details = Array.isArray(err.details) ? err.details : [];
      setErrors(details);
      if (err.code === 'CONFLICT' || err.status === 409) {
        setStatus('conflict');
        setMessage(err.message || 'This section was changed in another tab. Reload to see the latest version before saving.');
      } else if (err.code === 'SESSION_EXPIRED') {
        setStatus('error');
        setMessage('Your session expired. Please sign in again — your edits on this screen are kept.');
      } else {
        setStatus('error');
        setMessage(details.length ? 'Some fields need attention:' : `Save failed: ${err.message}`);
        focusFirstError(details);
      }
      return false;
    } finally {
      savingRef.current = false;
    }
  }, [section]);

  return {
    data, setData, status, message, errors, save, reload,
    busy: status === 'loading' || status === 'saving',
  };
}
