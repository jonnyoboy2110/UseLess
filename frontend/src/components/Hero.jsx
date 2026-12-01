import ImagePlaceholder from './ImagePlaceholder.jsx';

// Abstract "layered architecture" graphic: decorative, pure SVG.
function HeroGraphic() {
  return (
    <svg className="hero__graphic" viewBox="0 0 600 600" aria-hidden="true">
      <defs>
        <linearGradient id="hg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#76B900" stopOpacity="0.9" />
          <stop offset="1" stopColor="#76B900" stopOpacity="0.05" />
        </linearGradient>
      </defs>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i} transform={`translate(0 ${i * 52})`}>
          <polygon
            points="300,40 540,140 300,240 60,140"
            fill={i === 0 ? 'rgba(118,185,0,0.16)' : 'rgba(255,255,255,0.025)'}
            stroke="url(#hg)"
            strokeWidth="1.2"
          />
        </g>
      ))}
      {[[300, 90], [420, 150], [180, 190], [300, 300], [440, 250], [210, 330]].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="10" fill="rgba(118,185,0,0.14)" />
          <circle cx={x} cy={y} r="3.5" fill="#76B900" />
        </g>
      ))}
      <path d="M300 90 L420 150 L440 250 L300 300 L210 330 L180 190 Z" fill="none" stroke="#76B900" strokeOpacity="0.5" strokeDasharray="4 6" />
    </svg>
  );
}

/**
 * Page hero used by every page. A CSS technology backdrop is always present;
 * a background image (media/backgrounds/*) is layered on top when available.
 */
export default function Hero({
  eyebrow,
  title,
  subtitle,
  text,
  extra,
  badges,
  background,
  graphic = false,
  size = 'md',
  children,
}) {
  return (
    <section className={`hero hero--${size}`}>
      <ImagePlaceholder kind="background" src={background} className="hero__bg" />
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__glow" aria-hidden="true" />
      {graphic && <HeroGraphic />}
      <div className="container hero__inner">
        <div className="hero__content">
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h1 className="hero__title">{title}</h1>
          {subtitle && <p className="hero__subtitle">{subtitle}</p>}
          {text && <p className="hero__text">{text}</p>}
          {extra && <p className="hero__text hero__text--em">{extra}</p>}
          {badges && (
            <ul className="chips">
              {badges.map((b) => (
                <li key={b} className="chip">{b}</li>
              ))}
            </ul>
          )}
          {children && <div className="hero__actions">{children}</div>}
        </div>
      </div>
    </section>
  );
}
