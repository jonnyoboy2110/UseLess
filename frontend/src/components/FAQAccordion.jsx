import { Link } from 'react-router-dom';
import { ChevronDown, Sparkles, RotateCcw, CornerDownRight } from 'lucide-react';
import { FAQS } from '../data/faqData.js';

const byId = Object.fromEntries(FAQS.map((f) => [f.id, f]));

/**
 * One expandable FAQ entry.
 *  - open / onToggle: controlled by the FAQ page (so loop links can open the target)
 *  - onFollow(id): jump to another question (opens it and scrolls to it)
 */
export default function FAQAccordion({ item, open, onToggle, onFollow }) {
  const next = item.next ? byId[item.next] : null;
  const related = (item.related || []).map((id) => byId[id]).filter(Boolean);
  const panelId = `${item.id}-panel`;

  return (
    <div id={item.id} className={`faq-item ${open ? 'is-open' : ''}`}>
      <h3 className="faq-item__q">
        <button type="button" aria-expanded={open} aria-controls={panelId} onClick={() => onToggle(item.id)}>
          <span className="faq-item__text">{item.question}</span>
          <ChevronDown className="faq-item__chev" size={22} aria-hidden="true" />
        </button>
      </h3>

      <div id={panelId} className="faq-item__panel" role="region" hidden={!open}>
        <div className="faq-item__answer">
          {item.answer.map((p) => (
            <p key={p}>{p}</p>
          ))}

          {item.recommended && (
            <div className="recommended">
              <span className="recommended__tag"><Sparkles size={14} /> Recommended solution</span>
              <Link to={item.recommended.to} className="recommended__name">
                {item.recommended.label}
              </Link>
            </div>
          )}

          <div className="still">
            <h4>Still experiencing issues?</h4>
            {next ? (
              <button type="button" className="still__next" onClick={() => onFollow(next.id)}>
                {item.nextLabel ? <RotateCcw size={16} /> : <CornerDownRight size={16} />}
                <span>
                  <small>{item.nextLabel || 'Recommended resolution'}</small>
                  {next.question}
                </span>
              </button>
            ) : (
              <p className="muted still__text">
                Our recommendation engine suggests continuing your journey with{' '}
                <Link to={item.recommended.to}>{item.recommended.label}</Link>.
              </p>
            )}
            {related.length > 0 && (
              <div className="related">
                <span className="related__label">Related questions</span>
                <ul>
                  {related.map((r) => (
                    <li key={r.id}>
                      <button type="button" onClick={() => onFollow(r.id)}>{r.question}</button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
