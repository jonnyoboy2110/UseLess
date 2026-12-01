import { Link } from 'react-router-dom';
import Hero from '../components/Hero.jsx';
import Button from '../components/Button.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import ServiceCard from '../components/ServiceCard.jsx';
import Icon from '../components/Icon.jsx';
import ImagePlaceholder from '../components/ImagePlaceholder.jsx';
import { SERVICES, SERVICES_HERO } from '../data/services.js';
import { FRAMEWORK, INDUSTRIES, EATAAS } from '../data/products.js';
import { SERVICES_CTA } from '../data/site.js';
import { MEDIA } from '../data/media.js';

export default function Services() {
  return (
    <>
      <Hero
        eyebrow={SERVICES_HERO.eyebrow}
        title={SERVICES_HERO.title}
        subtitle={SERVICES_HERO.sub}
        text={SERVICES_HERO.text}
        extra={SERVICES_HERO.text2}
        background={MEDIA.backgrounds.servicesHero}
        graphic
      >
        <Button to="/solutions" size="lg">Explore Our Solutions</Button>
        <Button to="#consultation" variant="secondary" size="lg">Schedule a Consultation</Button>
      </Hero>

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Enterprise consulting & technology architecture"
            title="Engagements engineered for enterprise budgets."
            text="Every engagement is delivered by senior consultants with the experience to tell you what you don’t need, and the credentials to charge you for telling you."
          />
          <div className="grid grid--3 mt-48">
            {SERVICES.map((s) => (
              <ServiceCard key={s.id} service={s} />
            ))}
          </div>
        </div>
      </section>

      {/* Framework */}
      <section className="section section--alt section--bordered" id="framework">
        <div className="container">
          <SectionHeader eyebrow={FRAMEWORK.eyebrow} title={FRAMEWORK.title} text={FRAMEWORK.text} />
          <ol className="phases phases--5 mt-48">
            {FRAMEWORK.steps.map((s, i) => (
              <li key={s.title} className="phase">
                <span className="phase__n">0{i + 1}</span>
                <h4>{s.title}</h4>
                <p className="muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Industries */}
      <section className="section" id="industries">
        <div className="container">
          <SectionHeader
            eyebrow="Industries we serve"
            title="Enterprise annihilation across every industry."
            text="Our solutions are designed to support organizations of every size, regardless of how much unnecessary technology they have accumulated."
          />
          <div className="grid grid--3 mt-48">
            {INDUSTRIES.map((i) => (
              <div key={i.name} className="card card--industry">
                <span className="card__icon"><Icon name={i.icon} size={28} /></span>
                <h3>{i.name}</h3>
                <p className="muted">{i.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Flagship callout */}
      <section className="section section--alt section--bordered">
        <div className="container">
          <div className="callout">
            <ImagePlaceholder kind="background" src={EATAAS.background} className="callout__bg" />
            <div className="callout__content">
              <span className="eyebrow">Flagship solution</span>
              <h2>{EATAAS.name}</h2>
              <p className="lead">{EATAAS.fullName}. {EATAAS.tagline}</p>
              <Button to="/solutions#eataas">Discover EATaaS™</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="cta cta--sm" id="consultation">
        <div className="container cta__inner">
          <span className="eyebrow">{SERVICES_CTA.eyebrow}</span>
          <h2 className="cta__title cta__title--sm">{SERVICES_CTA.title}</h2>
          <p className="cta__sub">{SERVICES_CTA.sub}</p>
          <p className="lead">{SERVICES_CTA.text}</p>
          <div className="hero__actions">
            <Button to="/faq#billing-3" size="lg">{SERVICES_CTA.cta.label}</Button>
            <Link to="/faq" className="btn btn--ghost"><span>Resolution Center</span></Link>
          </div>
          <p className="fine-print">{SERVICES_CTA.disclaimer}</p>
        </div>
      </section>
    </>
  );
}
