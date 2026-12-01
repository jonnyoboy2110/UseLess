import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function Button({
  to,
  href,
  onClick,
  variant = 'primary',
  size,
  arrow = true,
  type = 'button',
  className = '',
  children,
}) {
  const cls = `btn btn--${variant}${size === 'lg' ? ' btn--lg' : ''} ${className}`.trim();
  const inner = (
    <>
      <span>{children}</span>
      {arrow && <ArrowRight size={18} className="btn__arrow" aria-hidden="true" />}
    </>
  );
  if (to) return <Link to={to} className={cls}>{inner}</Link>;
  if (href) return <a href={href} className={cls}>{inner}</a>;
  return (
    <button type={type} className={cls} onClick={onClick}>
      {inner}
    </button>
  );
}
