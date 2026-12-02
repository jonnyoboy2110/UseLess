import { Link } from 'react-router-dom';
import { Linkedin, Twitter, Youtube, Github, Mail, MapPin, Phone } from 'lucide-react';
import Logo from './Logo.jsx';
import {
  FOOTER_COLUMNS,
  FOOTER_DISCLAIMER,
  FOOTER_SHORT_DISCLAIMER,
  CONTACT,
  NEWSLETTER,
  BRAND,
} from '../data/site.js';

const SOCIALS = [
  { label: 'LinkedIn', Icon: Linkedin, href: 'https://www.linkedin.com/company/useless-technologies'  },
  { label: 'X', Icon: Twitter },
  { label: 'YouTube', Icon: Youtube },
  { label: 'GitHub', Icon: Github },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__newsletter">
          <div>
            <h3>{NEWSLETTER.title}</h3>
            <p className="fine-print">{NEWSLETTER.note}</p>
          </div>
          <Link to="/newsroom?category=Market%20Research" className="btn btn--primary">
            <span>View the Report</span>
          </Link>
        </div>

        <div className="footer__main">
          <div className="footer__brand">
            <Logo size={32} />
            <p className="footer__tagline">{BRAND.tagline}</p>
            <ul className="footer__contact">
              <li><MapPin size={15} /> {CONTACT.address}</li>
              <li><Phone size={15} /> {CONTACT.phone}</li>
              <li><Mail size={15} /> {CONTACT.email}</li>
            </ul>
            <ul className="footer__social">
              {SOCIALS.map(({ label, Icon, href }) => (
                <li key={label}>
                  {href ? (
                    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`UseLess on ${label}`}>
                      <Icon size={18} />
                    </a>
                  ) : (
                    <a href="#top" onClick={(e) => e.preventDefault()} aria-label={`${label} (placeholder)`}>
                      <Icon size={18} />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="footer__col">
              <h4>{col.title}</h4>
              <ul>
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer__legal">
          <p className="footer__disclaimer">{FOOTER_DISCLAIMER}</p>
          <p className="footer__short">{FOOTER_SHORT_DISCLAIMER}</p>
          <div className="footer__bottom">
            <span>© 2026 {BRAND.legal}. All rights reserved. Additional rights available by subscription.</span>
            <span className="footer__legal-links">
              <a href="#top" onClick={(e) => e.preventDefault()}>Privacy</a>
              <a href="#top" onClick={(e) => e.preventDefault()}>Terms</a>
              <a href="#top" onClick={(e) => e.preventDefault()}>Cookie Preferences</a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
