import { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import Logo from './Logo.jsx';
import Button from './Button.jsx';
import { NAV_ITEMS, ANNOUNCEMENT_BANNER } from '../data/site.js';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [expanded, setExpanded] = useState(null); // mobile accordion
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setExpanded(null);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <Link to={ANNOUNCEMENT_BANNER.to} className="announce">
        <span className="announce__dot" />
        {ANNOUNCEMENT_BANNER.text}
        <span className="announce__link">Learn more →</span>
      </Link>
      <nav className="nav container" aria-label="Primary">
        <Logo onClick={() => setOpen(false)} />

        <ul className={`nav__list ${open ? 'is-open' : ''}`}>
          {NAV_ITEMS.map((item) => (
            <li
              key={item.label}
              className={`nav__item ${item.children ? 'has-children' : ''} ${expanded === item.label ? 'is-expanded' : ''}`}
            >
              <div className="nav__row">
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) => `nav__link ${isActive ? 'is-active' : ''}`}
                >
                  {item.label}
                  {item.children && <ChevronDown size={14} className="nav__chev" aria-hidden="true" />}
                </NavLink>
                {item.children && (
                  <button
                    type="button"
                    className="nav__toggle"
                    aria-label={`Toggle ${item.label} menu`}
                    aria-expanded={expanded === item.label}
                    onClick={() => setExpanded(expanded === item.label ? null : item.label)}
                  >
                    <ChevronDown size={18} />
                  </button>
                )}
              </div>
              {item.children && (
                <div className="dropdown">
                  <ul>
                    {item.children.map((c) => (
                      <li key={c.label}>
                        <Link to={c.to} className="dropdown__link">
                          <strong>{c.label}</strong>
                          <span>{c.desc}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
          <li className="nav__cta-mobile">
            <Button to="/services" arrow={false}>Request a Demo</Button>
          </li>
        </ul>

        <div className="nav__actions">
          <Button to="/services" arrow={false} className="nav__cta">Request a Demo</Button>
          <button
            type="button"
            className="nav__burger"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </nav>
    </header>
  );
}
