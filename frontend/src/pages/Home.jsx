import { Link } from 'react-router-dom';
import Hero from '../components/Hero.jsx';
import Button from '../components/Button.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import ImagePlaceholder from '../components/ImagePlaceholder.jsx';
import TestimonialCard from '../components/TestimonialCard.jsx';
import NewsCard from '../components/NewsCard.jsx';
import { TechCard } from '../components/ProductCard.jsx';
import { HOME, NEWSLETTER } from '../data/site.js';
import { EATAAS, TECHNOLOGIES } from '../data/products.js';
import { REVIEW_SNIPPETS, TESTIMONIALS } from '../data/testimonials.js';
import { NEWS_ARTICLES } from '../data/newsArticles.js';

export default function Home() {
  const h = HOME;
  const latest = [...NEWS_ARTICLES].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);

  return (
    <>
      {/* 1. Hero */}
      <Hero
        size="xl"
        graphic
        eyebrow={h.hero.eyebrow}
        title={h.hero.title}
        text={h.hero.text}
        extra={h.hero.question}
        badges={h.hero.badges}
        background={h.hero.background}
      >
        <Button to={h.hero.primary.to} size="lg">{h.hero.primary.label}</Button>
        <Button to={h.hero.secondary.to} variant="secondary" size="lg">{h.hero.secondary.label}</Button>
      </Hero>

      {/* 2. Featured announcement */}
      <section className="section section--bordered">
        <div className="container">
          <div className="feature">
            <ImagePlaceholder kind="photo" src={h.announcement.background} className="feature__bg" />
            <div className="feature__content">
              <span className="eyebrow">{h.announcement.eyebrow}</span>
              <h2>{h.announcement.title}</h2>
              <p className="feature__sub">{h.announcement.sub}</p>
              {h.announcement.text.map((p) => (
                <p key={p} className="muted">{p}</p>
              ))}
              <p className="feature__kicker">{h.announcement.kicker}</p>
              <Button to={h.announcement.cta.to}>{h.announcement.cta.label}</Button>
            </div>
          </div>
        </div>
      </section>

      {/* EATaaS promotional banner (flagship centerpiece) */}
      <section className="eataas-banner">
        <ImagePlaceholder kind="background" src={EATAAS.background} className="eataas-banner__bg" />
        <div className="container eataas-banner__inner">
          <span className="eyebrow">{EATAAS.banner.eyebrow}</span>
          <h2 className="eataas-banner__title">{EATAAS.banner.headline}</h2>
          <p className="eataas-banner__sub">{EATAAS.banner.sub}</p>
          <p className="lead">{EATAAS.banner.text}</p>
          <p className="eataas-banner__name"><strong>EATaaS™</strong> — {EATAAS.fullName}.</p>
          <div className="hero__actions">
            <Button to="/solutions#eataas" size="lg">Discover EATaaS™</Button>
            <Button to="/services#software-annihilation" variant="secondary" size="lg">Talk to an Architect</Button>
          </div>
          <p className="fine-print">* {EATAAS.banner.disclaimer}</p>
          <blockquote className="eataas-banner__quote">“{EATAAS.favoriteTagline}”</blockquote>
        </div>
      </section>

      {/* 3. Our technology */}
      <section className="section">
        <div className="container">
          <SectionHeader {...pick(h.technology)} />
          <div className="grid grid--4 mt-48">
            {TECHNOLOGIES.map((t) => (
              <TechCard key={t.name} tech={t} />
            ))}
          </div>
          <div className="mt-40"><Button to={h.technology.cta.to} variant="secondary">{h.technology.cta.label}</Button></div>
        </div>
      </section>

      {/* 4. The UseLess advantage */}
      <section className="section section--alt section--bordered">
        <div className="container">
          <SectionHeader eyebrow={h.advantage.eyebrow} title={h.advantage.title} text={h.advantage.text} />
          <p className="muted mt-32">{h.advantage.lead}</p>
          <div className="stats">
            {h.advantage.stats.map((s) => (
              <div key={s.label} className="stat">
                <div className="stat__value">{s.value}</div>
                <div className="stat__label">{s.label}</div>
                <p className="stat__note">{s.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Philosophy */}
      <section className="section">
        <div className="container split">
          <div>
            <SectionHeader eyebrow={h.philosophy.eyebrow} title={h.philosophy.title} />
            {h.philosophy.text.map((p) => (
              <p key={p} className="muted lead lead--sm">{p}</p>
            ))}
            <div className="mt-32"><Button to={h.philosophy.cta.to}>{h.philosophy.cta.label}</Button></div>
          </div>
          <div className="steps-card">
            <p className="steps-card__intro">{h.philosophy.stepsIntro}</p>
            <ol className="steps">
              {h.philosophy.steps.map((s, i) => (
                <li key={s}>
                  <span className="steps__n">{i + 1}</span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Short review snippets */}
      <section className="section section--alt section--bordered">
        <div className="container">
          <SectionHeader
            eyebrow="What enterprises are saying"
            title="Rated 4.9/5 across verified enterprise customer experiences."
          />
          <div className="snippets">
            {REVIEW_SNIPPETS.slice(0, 6).map((s) => (
              <figure key={s.role} className="snippet">
                <blockquote>“{s.text}”</blockquote>
                <figcaption>{s.role}</figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-40"><Button to="/customer-reviews" variant="secondary">Read All Customer Reviews</Button></div>
        </div>
      </section>

      {/* 6. Enterprise customers */}
      <section className="section">
        <div className="container">
          <SectionHeader eyebrow={h.customers.eyebrow} title={h.customers.title} text={h.customers.text} />
          <p className="muted mt-16">{h.customers.text2}</p>
          <ul className="logo-wall">
            {h.customers.logos.map((l) => (
              <li key={l.id}>
                <ImagePlaceholder kind="logo" src={l.image} label={l.name} className="logo-wall__item" />
              </li>
            ))}
          </ul>
          <div className="grid grid--2 mt-48">
            {TESTIMONIALS.slice(0, 2).map((t) => (
              <TestimonialCard key={t.id} t={t} compact />
            ))}
          </div>
        </div>
      </section>

      {/* Latest news */}
      <section className="section section--alt section--bordered">
        <div className="container">
          <SectionHeader eyebrow="Newsroom" title="Latest from UseLess." />
          <div className="grid grid--3 mt-40">
            {latest.map((a) => (
              <NewsCard key={a.slug} article={a} />
            ))}
          </div>
          <div className="mt-40"><Button to="/newsroom" variant="secondary">Visit the Newsroom</Button></div>
        </div>
      </section>

      {/* 7. Closing CTA */}
      <section className="cta">
        <ImagePlaceholder kind="background" src={h.cta.background} className="cta__bg" />
        <div className="container cta__inner">
          <span className="eyebrow">{h.cta.eyebrow}</span>
          <h2 className="cta__title">{h.cta.title}</h2>
          <p className="cta__sub">{h.cta.sub}</p>
          <p className="lead">{h.cta.text}</p>
          <div className="hero__actions">
            <Button to={h.cta.primary.to} size="lg">{h.cta.primary.label}</Button>
            <Button to={h.cta.secondary.to} variant="secondary" size="lg">{h.cta.secondary.label}</Button>
          </div>
          <p className="cta__brandline">UseLess Technologies. Less Software. More Synergy. Maximum Disruption.</p>
          <div className="cta__news">
            <span>{NEWSLETTER.title}</span>
            <Link to="/newsroom?category=Market%20Research">View the report →</Link>
          </div>
          <p className="cta__careers">
            <strong>Careers:</strong> {h.careers.title} <Link to="/careers">See open roles →</Link>
          </p>
        </div>
      </section>
    </>
  );
}

function pick({ eyebrow, title, text }) {
  return { eyebrow, title, text };
}
