import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Icon from './Icon.jsx';
import ImagePlaceholder from './ImagePlaceholder.jsx';

// Compact technology card (homepage "Our Technology")
export function TechCard({ tech }) {
  return (
    <Link to={tech.to} className="card card--tech">
      <ImagePlaceholder kind="photo" src={tech.image} className="card__bg" />
      <div className="card__body">
        <span className="card__icon"><Icon name={tech.icon} size={28} /></span>
        <h3>{tech.name}</h3>
        <p className="muted">{tech.text}</p>
        <span className="card__link">Learn more <ArrowRight size={16} /></span>
      </div>
    </Link>
  );
}

// Solution card (Solutions page)
export default function ProductCard({ product }) {
  return (
    <article className="card card--product" id={product.slug}>
      <ImagePlaceholder kind="photo" src={product.image} label={product.name} className="card__media" />
      <div className="card__body">
        <div className="card__meta">
          <span className="card__num">{product.number}</span>
          <span className="eyebrow eyebrow--sm">{product.category}</span>
        </div>
        <h3>{product.name}</h3>
        <p className="card__tagline">{product.tagline}</p>
        <p className="muted">{product.short}</p>
        <details className="card__more">
          <summary>Full overview</summary>
          {product.description.map((p) => (
            <p key={p} className="muted">{p}</p>
          ))}
          <p className="card__kicker">{product.kicker}</p>
        </details>
        <h4 className="card__sub">Key capabilities</h4>
        <ul className="checklist">
          {product.capabilities.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        <p className="fine-print">* {product.disclaimer}</p>
        <Link to={`/faq#${product.faqId}`} className="card__link">
          Learn more <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  );
}
