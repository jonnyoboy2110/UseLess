import { Link } from 'react-router-dom';
import ImagePlaceholder from './ImagePlaceholder.jsx';
import { formatDate } from '../utils/format.js';

export default function NewsCard({ article, featured = false }) {
  return (
    <article className={`news-card ${featured ? 'news-card--featured' : ''}`}>
      <Link to={`/newsroom/${article.slug}`} className="news-card__img" tabIndex={-1} aria-hidden="true">
        <ImagePlaceholder kind="photo" src={article.image} label={article.category} />
      </Link>
      <div className="news-card__body">
        <div className="news-card__meta">
          <span className="badge">{article.category}</span>
          <time dateTime={article.date}>{formatDate(article.date)}</time>
        </div>
        <h3><Link to={`/newsroom/${article.slug}`}>{article.title}</Link></h3>
        <p className="muted">{article.summary}</p>
        <p className="news-card__author">By {article.author.name}</p>
        <Link to={`/newsroom/${article.slug}`} className="card__link">Read More →</Link>
      </div>
    </article>
  );
}
