import ImagePlaceholder from './ImagePlaceholder.jsx';
import { Quote } from 'lucide-react';

export function PressCard({ review }) {
  return (
    <article className="press" id={review.id}>
      <header className="press__head">
        <ImagePlaceholder kind="logo" src={review.logo} label={review.publication} className="press__logo" />
        <div>
          <h3>{review.publication}</h3>
          <p className="muted press__desc">{review.descriptor}</p>
        </div>
        {review.badge && <span className="badge">{review.badge}</span>}
      </header>
      <blockquote className="press__headline">“{review.headline}”</blockquote>
      <div className="press__body">
        {review.excerpt.map((p) => (
          <p key={p} className="muted">{p}</p>
        ))}
      </div>
      <footer className="press__foot">— {review.attribution}</footer>
    </article>
  );
}

export default function TestimonialCard({ t, compact = false }) {
  return (
    <article className={`testimonial ${compact ? 'testimonial--compact' : ''}`} id={t.id}>
      <Quote className="testimonial__q" size={28} aria-hidden="true" />
      {t.category && <span className="badge badge--outline">{t.category}</span>}
      <h3 className="testimonial__headline">“{t.headline}”</h3>
      <div className="testimonial__body">
        {t.quote.map((p) => (
          <p key={p} className="muted">{p}</p>
        ))}
      </div>
      <footer className="testimonial__person">
        <ImagePlaceholder kind="portrait" src={t.image} label={t.name} className="testimonial__avatar" />
        <div>
          <strong>{t.name}</strong>
          <span>{t.title}</span>
          <span className="testimonial__co">{t.company}</span>
        </div>
      </footer>
    </article>
  );
}
