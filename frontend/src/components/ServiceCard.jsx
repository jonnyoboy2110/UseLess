import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Icon from './Icon.jsx';
import { PRODUCTS, EATAAS } from '../data/products.js';

function solutionFor(slug) {
  if (slug === EATAAS.slug) return EATAAS;
  return PRODUCTS.find((p) => p.slug === slug);
}

export default function ServiceCard({ service }) {
  const sol = solutionFor(service.solution);
  return (
    <article className="card card--service" id={service.id}>
      <span className="card__icon"><Icon name={service.icon} size={30} /></span>
      <h3>{service.name}</h3>
      <p className="card__engagement">{service.engagement}</p>
      <p className="muted">{service.text}</p>
      <ul className="checklist">
        {service.deliverables.map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>
      <p className="fine-print">* {service.disclaimer}</p>
      {sol && (
        <Link to={`/solutions#${sol.slug}`} className="card__link">
          Powered by {sol.name} <ArrowRight size={16} />
        </Link>
      )}
    </article>
  );
}
