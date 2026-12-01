import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import Hero from '../components/Hero.jsx';
import Button from '../components/Button.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import ImagePlaceholder from '../components/ImagePlaceholder.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { EATAAS, PRODUCTS, AAS_OFFERINGS } from '../data/products.js';
import { SOLUTIONS_HERO } from '../data/services.js';
import { SERVICES_CTA } from '../data/site.js';
import { MEDIA } from '../data/media.js';

export default function Solutions() {
  const e = EATAAS;
  return (
    <>
      <Hero
        eyebrow={SOLUTIONS_HERO.eyebrow}
        title={SOLUTIONS_HERO.title}
        text={SOLUTIONS_HERO.text}
        background={MEDIA.backgrounds.solutionsHero}
        graphic
      >
        <Button to="#eataas" size="lg">Explore EATaaS™</Button>
        <Button to="/services" variant="secondary" size="lg">Schedule a Consultation</Button>
      </Hero>

      {/* Flagship: EATaaS */}
      <section className="section" id="eataas">
        <div className="container">
          <div className="flagship">
            <ImagePlaceholder kind="background" src={e.background} className="flagship__bg" />
            <div className="flagship__head">
              <span className="badge badge--green">{e.badge}</span>
              <span className="badge badge--outline">Enterprise Grade</span>
              <span className="badge badge--outline">Proprietary Framework</span>
            </div>
            <h2 className="flagship__title">{e.name}</h2>
            <p className="flagship__full">{e.fullName}.</p>
            <p className="flagship__tagline">{e.tagline}</p>

            <div className="flagship__cols">
              <div>
                <p className="lead">{e.intro}</p>
                {e.description.map((p) => (
                  <p key={p} className="muted">{p}</p>
                ))}
                {e.manifesto.map((p) => (
                  <p key={p} className="muted">{p}</p>
                ))}
                <p className="flagship__question">{e.question}</p>
                <p className="muted">{e.upside}</p>
                <div className="hero__actions">
                  <Button to="/services#software-annihilation" size="lg">Discover EATaaS™</Button>
                  <Button to="/faq#loop-1" variant="secondary" size="lg">Too Many Applications?</Button>
                </div>
              </div>
              <ImagePlaceholder kind="photo" src={e.image} label="EATaaS™ architecture" className="flagship__img" />
            </div>

            <h3 className="flagship__sub">Core capabilities</h3>
            <div className="grid grid--3">
              {e.capabilities.map((c) => (
                <div key={c.name} className="cap">
                  <Check size={18} className="green" />
                  <h4>{c.name}</h4>
                  <p className="muted">{c.text}</p>
                </div>
              ))}
            </div>

            <div className="deliverables">
              <h3 className="flagship__sub">Deliverables</h3>
              <ul>
                {e.deliverables.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>

            <h3 className="flagship__sub">The 5-Phase Annihilation Lifecycle</h3>
            <ol className="phases">
              {e.phases.map((p, i) => (
                <li key={p.title} className="phase">
                  <span className="phase__n">Phase {i + 1}</span>
                  <h4>{p.title}</h4>
                  <p className="muted">{p.text}</p>
                </li>
              ))}
            </ol>

            <h3 className="flagship__sub">Marketing</h3>
            <ul className="slogans">
              {e.slogans.map((s) => (
                <li key={s}>“{s}”</li>
              ))}
            </ul>
            <p className="flagship__fav">“{e.favoriteTagline}”</p>
            <p className="fine-print">* {e.disclaimer} {e.banner.disclaimer}</p>
          </div>
        </div>
      </section>

      {/* Supporting solutions */}
      <section className="section section--alt section--bordered">
        <div className="container">
          <SectionHeader
            eyebrow="Our service portfolio"
            title="Comprehensive solutions. Unnecessarily comprehensive implementation."
            text="LessOps™, UseLess Intelligence™, and UseLess Architecture™ enable the annihilation process. The irony is that you need an entire ecosystem of software just to get rid of software."
          />
          <div className="grid grid--2 mt-48">
            {PRODUCTS.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* aaS family */}
      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="The aaS family"
            title="Every possible thing, as a service."
            text="A suite of as-a-Service offerings to complement your existing as-a-Service offerings."
          />
          <div className="grid grid--3 mt-48">
            {AAS_OFFERINGS.map((a) => (
              <div key={a.name} className="aas">
                <h3>{a.name}</h3>
                <p className="aas__full">{a.full}</p>
                <p className="muted">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta cta--sm">
        <div className="container cta__inner">
          <span className="eyebrow">{SERVICES_CTA.eyebrow}</span>
          <h2 className="cta__title cta__title--sm">{SERVICES_CTA.title}</h2>
          <p className="cta__sub">{SERVICES_CTA.sub}</p>
          <p className="lead">{SERVICES_CTA.text}</p>
          <div className="hero__actions">
            <Button to="/services" size="lg">{SERVICES_CTA.cta.label}</Button>
            <Link to="/faq" className="btn btn--ghost"><span>Browse the Resolution Center</span></Link>
          </div>
          <p className="fine-print">{SERVICES_CTA.disclaimer}</p>
        </div>
      </section>
    </>
  );
}
