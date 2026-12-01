import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Infinity as InfinityIcon, ArrowDown } from 'lucide-react';
import Hero from '../components/Hero.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import FAQAccordion from '../components/FAQAccordion.jsx';
import Icon from '../components/Icon.jsx';
import Button from '../components/Button.jsx';
import { FAQS, FAQ_CATEGORIES, FAQ_TITLE, LIFECYCLE, FAQ_CLOSING } from '../data/faqData.js';
import { MEDIA } from '../data/media.js';

export default function FAQ() {
  const { hash } = useLocation();
  const [category, setCategory] = useState('all');
  const [openId, setOpenId] = useState(null);
  const [openIds, setOpenIds] = useState(() => new Set(['general-1']));

  const visible = category === 'all' ? FAQS : FAQS.filter((f) => f.category === category);

  const scrollTo = (id) => {
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 80);
  };

  // Open + reveal a question (used by loop links, related links, and URL hashes)
  const follow = (id) => {
    setCategory('all');
    setOpenIds((prev) => new Set(prev).add(id));
    setOpenId(id);
    scrollTo(id);
  };

  const toggle = (id) =>
    setOpenIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  // Deep links such as /faq#loop-3 open the target question
  useEffect(() => {
    const id = hash ? decodeURIComponent(hash.slice(1)) : '';
    if (id && FAQS.some((f) => f.id === id)) follow(id);
    else if (id === 'lifecycle') scrollTo('lifecycle');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hash]);

  return (
    <>
      <Hero
        size="sm"
        eyebrow="UseLess Support"
        title={FAQ_TITLE}
        text="Find answers to common questions, and the solutions to the problems those answers may create."
        background={MEDIA.backgrounds.faqHero}
      >
        <Button to="#loop-1" size="lg">Start Troubleshooting</Button>
        <Button to="#lifecycle" variant="secondary" size="lg">View the Lifecycle</Button>
      </Hero>

      <section className="section">
        <div className="container faq-layout">
          <aside className="faq-nav" aria-label="FAQ categories">
            <h2 className="faq-nav__title">Categories</h2>
            <ul>
              <li>
                <button type="button" className={category === 'all' ? 'is-active' : ''} onClick={() => setCategory('all')}>
                  <Icon name="HelpCircle" size={18} /> All questions <span>{FAQS.length}</span>
                </button>
              </li>
              {FAQ_CATEGORIES.map((c) => (
                <li key={c.id}>
                  <button type="button" className={category === c.id ? 'is-active' : ''} onClick={() => setCategory(c.id)}>
                    <Icon name={c.icon} size={18} /> {c.name}
                    <span>{FAQS.filter((f) => f.category === c.id).length}</span>
                  </button>
                </li>
              ))}
            </ul>
            <div className="faq-nav__loop">
              <InfinityIcon size={20} />
              <p>Every answer includes a recommended resolution and related questions.</p>
              <a href="#lifecycle">See the lifecycle <ArrowDown size={14} /></a>
            </div>
          </aside>

          <div className="faq-list">
            {(category === 'all' ? FAQ_CATEGORIES : FAQ_CATEGORIES.filter((c) => c.id === category)).map((c) => {
              const items = visible.filter((f) => f.category === c.id);
              if (!items.length) return null;
              return (
                <div key={c.id} className="faq-group" id={`cat-${c.id}`}>
                  <h2 className="faq-group__title"><Icon name={c.icon} size={22} /> {c.name}</h2>
                  {items.map((f) => (
                    <FAQAccordion
                      key={f.id}
                      item={f}
                      open={openIds.has(f.id)}
                      onToggle={toggle}
                      onFollow={follow}
                      highlighted={openId === f.id}
                    />
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lifecycle */}
      <section className="section section--alt section--bordered" id="lifecycle">
        <div className="container">
          <SectionHeader eyebrow="The infinite UseLess support loop" title={LIFECYCLE.title} />
          <ol className="lifecycle mt-48">
            {LIFECYCLE.steps.map((s, i) => (
              <li key={i} className="lifecycle__step">
                <span className="lifecycle__n">{i + 1}</span>
                <div>
                  <h3>
                    {s.to ? <Link to={s.to}>{s.name}</Link> : s.name}
                  </h3>
                  <p className="muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="lifecycle__end">
            <InfinityIcon size={28} />
            <div>
              <strong>{LIFECYCLE.status}</strong>
              <p className="muted">{LIFECYCLE.note}</p>
            </div>
            <a href="#loop-1" className="btn btn--secondary" onClick={(e) => { e.preventDefault(); follow('loop-1'); }}>
              <span>Return to Question 1</span>
            </a>
          </div>
        </div>
      </section>

      <section className="cta cta--sm">
        <div className="container cta__inner">
          <h2 className="cta__title cta__title--sm">{FAQ_CLOSING.title}</h2>
          <p className="lead">{FAQ_CLOSING.text}</p>
          <p className="cta__sub">{FAQ_CLOSING.tagline}</p>
          <div className="hero__actions">
            <Button to="/services" size="lg">Talk to an Architect</Button>
            <Button to="/solutions" variant="secondary" size="lg">Explore Solutions</Button>
          </div>
        </div>
      </section>
    </>
  );
}
