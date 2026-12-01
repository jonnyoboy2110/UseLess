import Hero from '../components/Hero.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import ImagePlaceholder from '../components/ImagePlaceholder.jsx';
import Button from '../components/Button.jsx';
import Icon from '../components/Icon.jsx';
import { ABOUT, LEADERSHIP, CULTURE, MILESTONES } from '../data/company.js';

export default function About() {
  return (
    <>
      <Hero
        eyebrow={ABOUT.hero.eyebrow}
        title={ABOUT.hero.title}
        text={ABOUT.hero.text}
        background={ABOUT.hero.background}
        graphic
      >
        <Button to="#mission" size="lg">Our Mission</Button>
        <Button to="/careers" variant="secondary" size="lg">Careers</Button>
      </Hero>

      <section className="section" id="mission">
        <div className="container">
          <div className="grid grid--2">
            <div className="panel">
              <span className="eyebrow">Mission</span>
              <h2 className="h-md">{ABOUT.mission.title}</h2>
              <p className="lead">{ABOUT.mission.text}</p>
            </div>
            <div className="panel" id="vision">
              <span className="eyebrow">Vision</span>
              <h2 className="h-md">{ABOUT.vision.title}</h2>
              <p className="lead">{ABOUT.vision.text}</p>
            </div>
          </div>
          <div className="stats stats--4 mt-48">
            {ABOUT.stats.map((s) => (
              <div key={s.label} className="stat">
                <div className="stat__value">{s.value}</div>
                <div className="stat__label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt section--bordered" id="philosophy">
        <div className="container split">
          <div>
            <SectionHeader eyebrow={ABOUT.philosophy.eyebrow} title={ABOUT.philosophy.title} />
            {ABOUT.philosophy.text.map((p) => (
              <p key={p} className="muted lead lead--sm">{p}</p>
            ))}
          </div>
          <div className="steps-card">
            <p className="steps-card__intro">{ABOUT.philosophy.stepsIntro}</p>
            <ol className="steps">
              {ABOUT.philosophy.steps.map((s, i) => (
                <li key={s}><span className="steps__n">{i + 1}</span><span>{s}</span></li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section" id="leadership">
        <div className="container">
          <SectionHeader eyebrow="Leadership" title="Meet the executive team." text="Seasoned technology leaders united by a shared commitment to doing less, expensively." />
          <div className="grid grid--3 mt-48">
            {LEADERSHIP.map((p) => (
              <article key={p.id} className="exec">
                <ImagePlaceholder kind="portrait" src={p.image} label={p.name} className="exec__photo" />
                <h3>{p.name}</h3>
                <p className="exec__title">{p.title}</p>
                <p className="muted">{p.bio}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt section--bordered" id="culture">
        <div className="container">
          <SectionHeader eyebrow={CULTURE.eyebrow} title={CULTURE.title} text={CULTURE.text} />
          <div className="grid grid--4 mt-48">
            {CULTURE.values.map((v) => (
              <div key={v.title} className="card card--industry">
                <span className="card__icon"><Icon name={v.icon} size={26} /></span>
                <h3>{v.title}</h3>
                <p className="muted">{v.text}</p>
              </div>
            ))}
          </div>
          <div className="gallery mt-48">
            {CULTURE.photos.map((p) => (
              <figure key={p.key}>
                <ImagePlaceholder kind="photo" src={p.image} label={p.label} className="gallery__img" />
                <figcaption>{p.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="milestones">
        <div className="container">
          <SectionHeader eyebrow="Company milestones" title="An established global enterprise, since 2026." />
          <ol className="timeline mt-48">
            {MILESTONES.map((m) => (
              <li key={m.title}>
                <span className="timeline__year">{m.year}</span>
                <h3>{m.title}</h3>
                <p className="muted">{m.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
