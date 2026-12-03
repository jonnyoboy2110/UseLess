import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import ImagePlaceholder from '../components/ImagePlaceholder.jsx';
import NewsCard from '../components/NewsCard.jsx';
import Button from '../components/Button.jsx';
import NotFound from './NotFound.jsx';
import { NEWS_ARTICLES } from '../data/newsArticles.js';
import { formatDate } from '../utils/format.js';

function Block({ b }) {
  if (typeof b === 'string') return <p>{b}</p>;
  if (b.heading) return <h2 className="article__h2">{b.heading}</h2>;
  if (b.list)
    return (
      <ul className="article__list">
        {b.list.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  if (b.quote)
    return (
      <blockquote className="article__quote">
        “{b.quote}”{b.cite && <cite>— {b.cite}</cite>}
      </blockquote>
    );
  return null;
}

export default function NewsArticle() {
  const { slug } = useParams();
  const article = NEWS_ARTICLES.find((a) => a.slug === slug);
  if (!article) return <NotFound what="article" back="/newsroom" backLabel="Back to Newsroom" />;

  const related = NEWS_ARTICLES.filter((a) => a.slug !== article.slug)
    .sort((a, b) => (a.category === article.category ? -1 : 0) - (b.category === article.category ? -1 : 0) || b.date.localeCompare(a.date))
    .slice(0, 3);

  return (
    <>
      <section className="article-hero">
        <div className="container container--narrow">
          <Link to="/newsroom" className="back"><ArrowLeft size={16} /> Newsroom</Link>
          <div className="news-card__meta">
            <Link to={`/newsroom?category=${encodeURIComponent(article.category)}`} className="badge">{article.category}</Link>
            <time dateTime={article.date}>{formatDate(article.date)}</time>
          </div>
          <h1 className="article__title">{article.title}</h1>
          <p className="lead">{article.summary}</p>
          <p className="article__byline">
            By <strong>{article.author.name}</strong>, {article.author.title}
          </p>
        </div>
      </section>

      <div className="container container--narrow">
        <ImagePlaceholder kind="photo" src={article.image} label={article.category} className="article__img" />
      </div>

      <article className="container container--narrow article__body">
        {article.body.map((b, i) => (
          <Block key={i} b={b} />
        ))}
        <div className="mt-32"><Button to="/newsroom" variant="secondary">Back to Newsroom</Button></div>
      </article>

      <section className="section section--alt section--bordered">
        <div className="container">
          <h2 className="h-md">More from the Newsroom</h2>
          <div className="grid grid--3 mt-32">
            {related.map((a) => (
              <NewsCard key={a.slug} article={a} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
