// Central registry of every image reference used by the site.
// Drop a file into the matching /media subfolder with the filename below
// (or change the filename here) and it appears automatically.
// Missing files are fine: components fall back to a CSS placeholder.

const m = (folder, file) => `/media/${folder}/${encodeURI(file)}`;

export const MEDIA = {
  backgrounds: {
    hero: m('backgrounds', 'hero.jpg'),
    eataas: m('backgrounds', 'eataas.jpg'),
    announcement: m('backgrounds', 'lessops.jpg'),
    cta: m('backgrounds', 'cta.jpg'),
    servicesHero: m('backgrounds', 'services-hero.jpg'),
    solutionsHero: m('backgrounds', 'solutions-hero.jpg'),
    newsroomHero: m('backgrounds', 'newsroom-hero.jpg'),
    aboutHero: m('backgrounds', 'about-hero.jpg'),
    reviewsHero: m('backgrounds', 'reviews-hero.jpg'),
    faqHero: m('backgrounds', 'faq-hero.jpg'),
    careersHero: m('backgrounds', 'careers-hero.jpg'),
  },
  company: {
    office1: m('company', 'office-1.jpg'),
    office2: m('company', 'office-2.jpg'),
    event1: m('company', 'event-1.jpg'),
    event2: m('company', 'event-2.jpg'),
  },
  technology: {
    intelligence: m('technology', 'intelligence.jpg'),
    architecture: m('technology', 'architecture.jpg'),
    flow: m('technology', 'flow.jpg'),
    cloud: m('technology', 'cloud.jpg'),
  },
  products: {
    eataas: m('products', 'eataas.jpg'),
    lessops: m('products', 'lessops.jpg'),
    intelligence: m('products', 'intelligence.jpg'),
    architecture: m('products', 'architecture.jpg'),
    cloud: m('products', 'cloud.jpg'),
    licenseLiberation: m('products', 'license-liberation.jpg'),
    transformation: m('products', 'transformation.jpg'),
  },
  // Fake customer logos (homepage "Trusted by" strip)
  customerLogos: {
    synergicorp: m('logos', 'synergicorp.svg'),
    cloudnexus: m('logos', 'cloudnexus-global.svg'),
    optimax: m('logos', 'optimax-solutions.svg'),
    quantum: m('logos', 'quantum-dynamics.svg'),
    innovantage: m('logos', 'innovantage-systems.svg'),
  },
  publications: {
    nucleus: m('publications', 'nucleus-daily.svg'),
    techcrunchless: m('publications', 'techcrunchless.svg'),
    ms13: m('publications', 'ms13.svg'),
    ledger: m('publications', 'silicon-valley-ledger.svg'),
    anonymous: m('publications', 'anonymous-hacking-group.svg'),
    amish: m('publications', 'amish-of-silicon-valley.svg'),
  },
  executives: {
    olvera: m('executives', 'jonathan-olvera.jpg'),
    powell: m('executives', 'kimberly-powell.jpg'),
    huang: m('executives', 'alice-huang.jpg'),
    skilling: m('executives', 'jeffrey-skilling.jpg'),
    bankmanfried: m('executives', 'sam-bankman-fried.jpg'),
    neumann: m('executives', 'adam-neumann.jpg'),
    kiriakou: m('executives', 'john-kiriakou.jpg'),
  },
  customers: {
    thompson: m('customers', 'michael-thompson.jpg'),
    walsh: m('customers', 'jennifer-walsh.jpg'),
    chen: m('customers', 'david-chen.jpg'),
    mitchell: m('customers', 'robert-mitchell.jpg'),
    architect: m('customers', 'enterprise-architect.jpg'),
    whitmore: m('customers', 'thomas-whitmore.jpg'),
    foster: m('customers', 'richard-foster.jpg'),
  },
  news: (file) => m('news', file),
};
