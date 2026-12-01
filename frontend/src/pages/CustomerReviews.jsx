import Hero from '../components/Hero.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import Button from '../components/Button.jsx';
import TestimonialCard, { PressCard } from '../components/TestimonialCard.jsx';
import { PRESS_REVIEWS, TESTIMONIALS, REVIEW_SNIPPETS, REVIEW_STATS } from '../data/testimonials.js';
import { MEDIA } from '../data/media.js';

export default function CustomerReviews() {
  const customers = TESTIMONIALS.filter((t) => t.category === 'Enterprise Customer');
  const investors = TESTIMONIALS.filter((t) => t.category !== 'Enterprise Customer');

  return (
    <>
      <Hero
        size="sm"
        eyebrow="Customer success & media recognition"
        title="Trusted, reviewed, and cautiously confused."
        text="See what the press, enterprise customers, and investors are saying about the world’s leading enterprise software annihilation company."
        background={MEDIA.backgrounds.reviewsHero}
      >
        <Button to="#press" size="lg">Press & Media</Button>
        <Button to="#customers" variant="secondary" size="lg">Customer Testimonials</Button>
      </Hero>

      <section className="section section--tight">
        <div className="container">
          <div className="stats stats--4">
            {REVIEW_STATS.map((s) => (
              <div key={s.label} className="stat">
                <div className="stat__value">{s.value}</div>
                <div className="stat__label">{s.label}</div>
                <p className="stat__note">{s.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt section--bordered" id="press">
        <div className="container">
          <SectionHeader
            eyebrow="A. Press & media reviews"
            title="As seen in the publications that matter, and several that don’t."
            text="Respected technology and business publications weigh in on the annihilation economy."
          />
          <div className="press-grid mt-48">
            {PRESS_REVIEWS.map((r) => (
              <PressCard key={r.id} review={r} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="customers">
        <div className="container">
          <SectionHeader
            eyebrow="B. Enterprise customer testimonials"
            title="Customer success stories."
            text="CTOs, VPs of Digital Transformation, CEOs, IT directors, and enterprise architects share their results."
          />
          <div className="grid grid--2 mt-48">
            {customers.map((t) => (
              <TestimonialCard key={t.id} t={t} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt section--bordered" id="investors">
        <div className="container">
          <SectionHeader
            eyebrow="Investor & industry testimonials"
            title="They see enormous potential in the annihilation economy."
          />
          <div className="grid grid--2 mt-48">
            {investors.map((t) => (
              <TestimonialCard key={t.id} t={t} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="snippets">
        <div className="container">
          <SectionHeader eyebrow="In brief" title="Short reviews from verified enterprise professionals." />
          <div className="snippets mt-40">
            {REVIEW_SNIPPETS.map((s) => (
              <figure key={s.role} className="snippet">
                <blockquote>“{s.text}”</blockquote>
                <figcaption>{s.role}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
