import Button from '../components/Button.jsx';

export default function NotFound({ what = 'page', back = '/', backLabel = 'Return Home' }) {
  return (
    <section className="section notfound">
      <div className="container container--narrow">
        <span className="eyebrow">Error 404</span>
        <h1 className="article__title">This {what} has been successfully annihilated.</h1>
        <p className="lead">
          Our EATaaS™ framework determined it was unnecessary. Restoration is available through our premium
          Enterprise Technology Restoration program.
        </p>
        <div className="mt-32"><Button to={back}>{backLabel}</Button></div>
      </div>
    </section>
  );
}
