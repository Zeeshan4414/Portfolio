import { useCallback, useEffect, useRef, useState } from 'react';
import { getSection, putSection } from '../../../services/api.js';

// Loads one CMS section into form state and saves it back.
// mapIn(serverData, initial) -> form state; empty/unseeded sections
// keep the initial (bundled/blank) state and say so instead of
// wiping the form. Save errors surface inline; nothing is lost.
export function useSection(section, initial, mapIn) {
  const [data, setData] = useState(initial);
  const [status, setStatus] = useState('loading'); // loading|ready|saving|saved|error
  const [message, setMessage] = useState('');
  const initialRef = useRef(initial);
  const mapRef = useRef(mapIn);
  useEffect(() => {
    let alive = true;
    getSection(section)
      .then((doc) => {
        if (!alive) return;
        const server = doc?.data;
        const empty = !server || (Array.isArray(server) ? server.length === 0
          : Object.values(server).every((v) => v === '' || v == null || (typeof v === 'object' && Object.keys(v).length === 0)));
        if (empty) { setMessage('Not seeded yet — showing current form values. Save to publish.'); }
        else setData(mapRef.current ? mapRef.current(server, initialRef.current) : server);
        setStatus('ready');
      })
      .catch((err) => { if (alive) { setStatus('error'); setMessage(`Could not load saved content: ${err.message}`); } });
    return () => { alive = false; };
  }, [section]);
  const save = useCallback(async (payload) => {
    setStatus('saving'); setMessage('');
    try {
      await putSection(section, payload);
      setStatus('saved'); setMessage('Saved. The public portfolio now serves this content.'); setTimeout(() => { setStatus('ready'); setMessage(''); }, 4000);
      return true;
    } catch (err) {
      setStatus('error'); setMessage(`Save failed: ${err.message}`);
      return false;
    }
  }, [section]);
  return { data, setData, status, message, save, busy: status === 'loading' || status === 'saving' };
}
