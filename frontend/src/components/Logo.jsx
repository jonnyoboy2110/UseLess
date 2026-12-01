import { Link } from 'react-router-dom';

// Original UseLess wordmark: a "U" mark with a green "minus" bar (doing less).
export default function Logo({ size = 28, to = '/', onClick }) {
  const mark = (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <path d="M7 5v12a9 9 0 0 0 18 0V5" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="square" />
      <rect x="6" y="25.5" width="20" height="4" fill="#76B900" />
    </svg>
  );
  const content = (
    <>
      {mark}
      <span className="logo__word" style={{ fontSize: size * 0.9 }}>
        Use<span className="logo__less">Less</span>
      </span>
    </>
  );
  return (
    <Link to={to} className="logo" aria-label="UseLess Technologies home" onClick={onClick}>
      {content}
    </Link>
  );
}
