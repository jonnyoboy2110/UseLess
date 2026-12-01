import { useEffect, useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

const initials = (s = '') =>
  s
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

/**
 * Image with graceful fallback. A CSS placeholder is always rendered underneath;
 * the real <img> fades in only if it loads. Missing files never show a broken icon.
 *
 * kind: 'photo' | 'portrait' | 'logo' | 'background'
 * label: text shown on the placeholder (name for portraits/logos, caption for photos)
 */
export default function ImagePlaceholder({ src, alt = '', kind = 'photo', label = '', fit, className = '', children }) {
  const [status, setStatus] = useState(src ? 'loading' : 'missing');
  useEffect(() => setStatus(src ? 'loading' : 'missing'), [src]);

  const objectFit = fit || (kind === 'logo' ? 'contain' : 'cover');

  return (
    <div className={`media media--${kind} ${status === 'loaded' ? 'is-loaded' : ''} ${className}`}>
      <div className="media__ph" aria-hidden="true">
        {kind === 'portrait' && <span className="media__initials">{initials(label)}</span>}
        {kind === 'logo' && <span className="media__logo-text">{label}</span>}
        {kind === 'photo' && (
          <span className="media__photo-ph">
            <ImageIcon size={26} strokeWidth={1.5} />
            {label && <small>{label}</small>}
          </span>
        )}
      </div>
      {src && status !== 'error' && (
        <img
          src={src}
          alt={alt || label}
          loading="lazy"
          className="media__img"
          style={{ objectFit }}
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
        />
      )}
      {children}
    </div>
  );
}
