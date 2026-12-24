import { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';

const dataUrlBytes = (dataUrl) => Math.floor((dataUrl.split(',')[1]?.length || 0) * 3 / 4);

export default function ImageUploadField({ label, description, value, fallbackSrc, aspectRatio, outputWidth, outputHeight, maxBytes, circular = false, onChange }) {
  const frameRef = useRef(null);
  const dragRef = useRef(null);
  const [frame, setFrame] = useState({ width: 320, height: 320 });
  const [source, setSource] = useState(null);
  const [transform, setTransform] = useState({ x: 0, y: 0, zoom: 1, rotation: 0 });
  const [error, setError] = useState('');
  useEffect(() => {
    if (!frameRef.current) return undefined;
    const observer = new ResizeObserver(([entry]) => setFrame({ width: entry.contentRect.width, height: entry.contentRect.height }));
    observer.observe(frameRef.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => () => { if (source?.url) URL.revokeObjectURL(source.url); }, [source]);
  const selectFile = (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) { setError('Choose an image file.'); return; }
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => { setSource({ url, image, name: file.name }); setTransform({ x: 0, y: 0, zoom: 1, rotation: 0 }); setError(''); };
    image.onerror = () => { URL.revokeObjectURL(url); setError('That image could not be read.'); };
    image.src = url;
  };
  const coverScale = source ? Math.max(frame.width / source.image.naturalWidth, frame.height / source.image.naturalHeight) : 1;
  const nudge = (dx, dy) => setTransform((t) => ({ ...t, x: t.x + dx, y: t.y + dy }));
  const onKeyDown = (event) => {
    const step = event.shiftKey ? 10 : 1;
    const moves = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
    if (moves[event.key]) { event.preventDefault(); nudge(...moves[event.key]); }
  };
  const applyCrop = () => {
    if (!source) return;
    const canvas = document.createElement('canvas');
    canvas.width = outputWidth;
    canvas.height = outputHeight;
    const ctx = canvas.getContext('2d');
    const ratio = outputWidth / frame.width;
    ctx.translate(outputWidth / 2 + transform.x * ratio, outputHeight / 2 + transform.y * ratio);
    ctx.rotate((transform.rotation * Math.PI) / 180);
    const scale = coverScale * transform.zoom * ratio;
    ctx.scale(scale, scale);
    ctx.drawImage(source.image, -source.image.naturalWidth / 2, -source.image.naturalHeight / 2);
    let dataUrl = '';
    for (const quality of [0.92, 0.85, 0.78, 0.7, 0.6, 0.5, 0.4]) {
      dataUrl = canvas.toDataURL('image/webp', quality);
      if (dataUrlBytes(dataUrl) <= maxBytes) break;
    }
    if (!dataUrl.startsWith('data:image/webp') || dataUrlBytes(dataUrl) > maxBytes) {
      setError(`Cropped WebP must be ${Math.round(maxBytes / 1024)}KB or smaller. Try a simpler image.`);
      return;
    }
    onChange(dataUrl);
    setSource(null);
    setError('');
  };
  const previewSrc = source?.url || value || fallbackSrc;
  return (
    <div className="flex flex-col gap-3">
      <div>
        <p className="admin-label">{label}</p>
        <p className="text-sm opacity-70">{description} Output: {outputWidth}×{outputHeight} WebP, max {Math.round(maxBytes / 1024)}KB.</p>
        <p className="text-xs opacity-70">{source ? `Editing ${source.name} — drag to position, use arrow keys or nudge buttons.` : value ? 'Using uploaded image. Save the form to publish it.' : 'Using bundled default image.'}</p>
      </div>
      <div ref={frameRef} role="img" aria-label={`${label} preview`} tabIndex={source ? 0 : -1} onKeyDown={onKeyDown}
        onPointerDown={(e) => { if (source) { dragRef.current = { id: e.pointerId, x: e.clientX, y: e.clientY }; e.currentTarget.setPointerCapture(e.pointerId); } }}
        onPointerMove={(e) => { const drag = dragRef.current; if (!drag || drag.id !== e.pointerId) return; nudge(e.clientX - drag.x, e.clientY - drag.y); dragRef.current = { ...drag, x: e.clientX, y: e.clientY }; }}
        onPointerUp={() => { dragRef.current = null; }} onPointerCancel={() => { dragRef.current = null; }}
        className={`relative mx-auto w-full max-w-sm overflow-hidden bg-black/10 ${circular ? 'rounded-full' : 'rounded-2xl'} ${source ? 'cursor-move touch-none' : ''}`}
        style={{ aspectRatio }}>
        {source ? (
          <img src={previewSrc} alt="" draggable={false} className="absolute left-1/2 top-1/2 max-w-none select-none"
            style={{ width: source.image.naturalWidth * coverScale * transform.zoom, height: source.image.naturalHeight * coverScale * transform.zoom, transform: `translate(calc(-50% + ${transform.x}px), calc(-50% + ${transform.y}px)) rotate(${transform.rotation}deg)` }} />
        ) : <img src={previewSrc} alt={`${label} preview`} className="h-full w-full object-cover" />}
      </div>
      {source && (
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="text-sm">Zoom {transform.zoom.toFixed(2)}×<input aria-label={`${label} zoom`} type="range" min="1" max="3" step="0.01" value={transform.zoom} onChange={(e) => setTransform((t) => ({ ...t, zoom: Number(e.target.value) }))} className="w-full" /></label>
          <label className="text-sm">Rotate {transform.rotation}°<input aria-label={`${label} rotation`} type="range" min="-180" max="180" step="1" value={transform.rotation} onChange={(e) => setTransform((t) => ({ ...t, rotation: Number(e.target.value) }))} className="w-full" /></label>
          <div className="flex flex-wrap items-center gap-2" aria-label={`${label} position nudge`}>
            <button type="button" className="admin-btn-secondary" onClick={() => nudge(-5, 0)} aria-label="Nudge left">←</button>
            <button type="button" className="admin-btn-secondary" onClick={() => nudge(0, -5)} aria-label="Nudge up">↑</button>
            <button type="button" className="admin-btn-secondary" onClick={() => nudge(0, 5)} aria-label="Nudge down">↓</button>
            <button type="button" className="admin-btn-secondary" onClick={() => nudge(5, 0)} aria-label="Nudge right">→</button>
            <button type="button" className="admin-btn-secondary" onClick={() => setTransform((t) => ({ ...t, rotation: t.rotation - 90 }))}>Rotate −90°</button>
            <button type="button" className="admin-btn-secondary" onClick={() => setTransform((t) => ({ ...t, rotation: t.rotation + 90 }))}>Rotate +90°</button>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="admin-btn-primary" onClick={applyCrop}>Apply crop</button>
            <button type="button" className="admin-btn-secondary" onClick={() => setSource(null)}>Cancel</button>
          </div>
        </div>
      )}
      <div className="flex flex-wrap gap-2">
        <label className="admin-btn-secondary cursor-pointer">{value || source ? 'Replace image' : 'Upload image'}<input type="file" accept="image/*" className="hidden" onChange={selectFile} /></label>
        {value && !source && <button type="button" className="admin-btn-secondary" onClick={() => onChange(null)}>Remove / use default</button>}
      </div>
      {error && <p role="alert" className="text-sm" style={{ color: '#dc2626' }}>{error}</p>}
    </div>
  );
}
ImageUploadField.propTypes = {
  label: PropTypes.string.isRequired, description: PropTypes.string.isRequired,
  value: PropTypes.string, fallbackSrc: PropTypes.string.isRequired,
  aspectRatio: PropTypes.string.isRequired, outputWidth: PropTypes.number.isRequired,
  outputHeight: PropTypes.number.isRequired, maxBytes: PropTypes.number.isRequired,
  circular: PropTypes.bool, onChange: PropTypes.func.isRequired,
};
