import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import Hero from '../components/Hero.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import NewsCard from '../components/NewsCard.jsx';
import { NEWS_ARTICLES, NEWS_CATEGORIES } from '../data/newsArticles.js';
import { MEDIA } from '../data/media.js';
import { NEWSLETTER } from '../data/site.js';

export default function Newsroom() {
  const [params, setParams] = useSearchParams();
  const active = NEWS_CATEGORIES.includes(params.get('category')) ? params.get('category') : 'All';

  const sorted = useMemo(() => [...NEWS_ARTICLES].sort((a, b) => b.date.localeCompare(a.date)), []);
  const filtered = active === 'All' ? sorted : sorted.filter((a) => a.category === active);
  const featured = active === 'All' ? sorted.find((a) => a.featured) || sorted[0] : null;
  const rest = featured ? filtered.filter((a) => a.slug !== featured.slug) : filtered;

  const select = (cat) => {
    if (cat === 'All') setParams({});
    else setParams({ category: cat });
  };

  const counts = (cat) => (cat === 'All' ? sorted.length : sorted.filter((a) => a.category === cat).length);

  return (
    <>
      <Hero
        size="sm"
        eyebrow="UseLess Newsroom"
        title="Weekly market research, press coverage, and corporate announcements."
        text="Product announcements, industry research, analyst predictions, and milestones from the world’s leading enterprise software reduction company."
        background={MEDIA.backgrounds.newsroomHero}
      />

      <section className="section">
        <div className="container">
          <div className="filters" role="tablist" aria-label="Filter articles by category">
            {['All', ...NEWS_CATEGORIES].map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active === cat}
                className={`filter ${active === cat ? 'is-active' : ''}`}
                onClick={() => select(cat)}
              >
                {cat} <span className="filter__count">{counts(cat)}</span>
              </button>
            ))}
          </div>

          {featured && (
            <div className="mt-40">
              <NewsCard article={featured} featured />
            </div>
          )}

          {rest.length > 0 ? (
            <div className="grid grid--3 mt-40">
              {rest.map((a) => (
                <NewsCard key={a.slug} article={a} />
              ))}
            </div>
          ) : (
            !featured && (
              <p className="muted mt-40">
                No articles in this category yet. A weekly article about the absence of articles is in progress.
              </p>
            )
          )}
        </div>
      </section>

      <section className="section section--alt section--bordered">
        <div className="container">
          <SectionHeader eyebrow="Newsletter" title={NEWSLETTER.title} text={NEWSLETTER.note} />
        </div>
      </section>
    </>
  );
}
