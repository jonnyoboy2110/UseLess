import { useState } from 'react';
import Hero from '../components/Hero.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import Button from '../components/Button.jsx';
import { CAREERS, CULTURE } from '../data/company.js';
import { MEDIA } from '../data/media.js';
import Icon from '../components/Icon.jsx';

// Inline application form for one role. Collects first + last name only.
function ApplyForm({ role, onClose }) {
  const [first, setFirst] = useState('');
  const [last, setLast] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!first.trim() || !last.trim()) return;
    try {
      // Notifies the site owner via /api/apply (see frontend/api/apply.js).
      // The applicant sees the confirmation either way.
      await fetch('/api/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ firstName: first.trim(), lastName: last.trim(), role: role.title }),
      });
    } catch {
      /* ignore: confirmation is shown regardless */
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="apply apply--done" role="status">
        <h4>Thank you, {first.trim()}.</h4>
        <p>{CAREERS.applyMessage}</p>
        <button type="button" className="apply__close" onClick={onClose}>Close</button>
      </div>
    );
  }

  return (
    <form className="apply" onSubmit={onSubmit}>
      <h4>Apply: {role.title}</h4>
      <div className="apply__fields">
        <label>
          First name
          <input type="text" value={first} onChange={(e) => setFirst(e.target.value)} required autoComplete="given-name" />
        </label>
        <label>
          Last name
          <input type="text" value={last} onChange={(e) => setLast(e.target.value)} required autoComplete="family-name" />
        </label>
      </div>
      <div className="apply__actions">
        <button type="submit" className="btn btn--primary"><span>Submit</span></button>
        <button type="button" className="apply__close" onClick={onClose}>Cancel</button>
      </div>
    </form>
  );
}

export default function Careers() {
  const [openRole, setOpenRole] = useState(null);
  const [team, setTeam] = useState('All');

  const teams = [...new Set(CAREERS.roles.map((r) => r.team))];
  const roles = team === 'All' ? CAREERS.roles : CAREERS.roles.filter((r) => r.team === team);
  const count = (t) => (t === 'All' ? CAREERS.roles.length : CAREERS.roles.filter((r) => r.team === t).length);

  return (
    <>
      <Hero
        size="sm"
        eyebrow={CAREERS.eyebrow}
        title={CAREERS.heroTitle}
        text={CAREERS.text}
        background={MEDIA.backgrounds.careersHero}
      >
        <Button to="#roles" size="lg">View Open Roles</Button>
        <Button to="/about#culture" variant="secondary" size="lg">Our Culture</Button>
      </Hero>

      <section className="section section--tight">
        <div className="container">
          <div className="grid grid--4">
            {CULTURE.values.map((v) => (
              <div key={v.title} className="card card--industry">
                <span className="card__icon"><Icon name={v.icon} size={26} /></span>
                <h3>{v.title}</h3>
                <p className="muted">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="roles">
        <div className="container">
          <SectionHeader eyebrow="Open roles" title={CAREERS.title} />
          <div className="filters mt-40" role="tablist" aria-label="Filter roles by department">
            {['All', ...teams].map((t) => (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={team === t}
                className={`filter ${team === t ? 'is-active' : ''}`}
                onClick={() => { setTeam(t); setOpenRole(null); }}
              >
                {t} <span className="filter__count">{count(t)}</span>
              </button>
            ))}
          </div>
          <ul className="roles mt-32">
            {roles.map((r) => (
              <li key={r.title} className="roles__item">
                <div className="roles__row">
                  <div>
                    <strong>{r.title}</strong>
                    <span className="muted">{r.team} · {r.text}</span>
                  </div>
                  {openRole !== r.title && (
                    <button type="button" className="card__link roles__apply" onClick={() => setOpenRole(r.title)}>
                      Apply →
                    </button>
                  )}
                </div>
                {openRole === r.title && <ApplyForm role={r} onClose={() => setOpenRole(null)} />}
              </li>
            ))}
          </ul>
          <p className="fine-print mt-24">{CAREERS.note}</p>
        </div>
      </section>
    </>
  );
}
