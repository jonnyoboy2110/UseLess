import { MEDIA } from './media.js';

// Site-wide content. Sources: homepageContent.txt, softwareAndServices.txt

export const BRAND = {
  name: 'UseLess',
  legal: 'UseLess Technologies',
  tagline: 'Less Software. More Synergy. Maximum Disruption.',
};

// Main navigation. `children` render as hover dropdowns on desktop.
export const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  {
    label: 'Solutions',
    to: '/solutions',
    children: [
      { label: 'EATaaS™', to: '/solutions#eataas', desc: 'Enterprise Annihilation of Technology as a Service' },
      { label: 'LessOps™', to: '/solutions#lessops', desc: 'Workflow de-optimization' },
      { label: 'UseLess Intelligence™', to: '/solutions#useless-intelligence', desc: 'AI that knows when you don’t need AI' },
      { label: 'UseLess Architecture™', to: '/solutions#useless-architecture', desc: 'Why have one layer when you can have twelve?' },
      { label: 'UseLess Cloud™', to: '/solutions#useless-cloud', desc: 'Migrate everything. Question nothing.' },
      { label: 'License Liberation™', to: '/solutions#license-liberation', desc: 'Cost optimization' },
    ],
  },
  {
    label: 'Services',
    to: '/services',
    children: [
      { label: 'Enterprise Consulting', to: '/services#enterprise-consulting', desc: 'Strategy & advisory' },
      { label: 'Software Annihilation', to: '/services#software-annihilation', desc: 'EATaaS™ implementation' },
      { label: 'AI Consulting', to: '/services#ai-consulting', desc: 'AI dependency assessments' },
      { label: 'Cloud Transformation', to: '/services#cloud-transformation', desc: 'Consolidate and migrate' },
      { label: 'The UseLess Framework', to: '/services#framework', desc: 'Our five-stage methodology' },
    ],
  },
  { label: 'Newsroom', to: '/newsroom' },
  { label: 'Customer Reviews', to: '/customer-reviews' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Careers', to: '/careers' },
  {
    label: 'About UseLess',
    to: '/about',
    children: [
      { label: 'Mission & Vision', to: '/about#mission', desc: 'Why we exist' },
      { label: 'Leadership', to: '/about#leadership', desc: 'Our executive team' },
      { label: 'Culture', to: '/about#culture', desc: 'How we work (less)' },
      { label: 'Milestones', to: '/about#milestones', desc: 'Our history' },
    ],
  },
];

export const ANNOUNCEMENT_BANNER = {
  text: 'Introducing LessOps™ 2.0 — The Future of Software Reduction',
  to: '/newsroom/introducing-lessops-2',
};

export const FOOTER_COLUMNS = [
  {
    title: 'Company',
    links: [
      { label: 'About UseLess', to: '/about' },
      { label: 'Leadership', to: '/about#leadership' },
      { label: 'Careers', to: '/careers' },
      { label: 'Newsroom', to: '/newsroom' },
    ],
  },
  {
    title: 'Solutions',
    links: [
      { label: 'EATaaS™', to: '/solutions#eataas' },
      { label: 'LessOps™', to: '/solutions#lessops' },
      { label: 'UseLess Intelligence™', to: '/solutions#useless-intelligence' },
      { label: 'UseLess Architecture™', to: '/solutions#useless-architecture' },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'Enterprise Consulting', to: '/services#enterprise-consulting' },
      { label: 'Cloud Transformation', to: '/services#cloud-transformation' },
      { label: 'AI Architecture', to: '/services#enterprise-architecture' },
      { label: 'Software Reduction', to: '/services#software-annihilation' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Customer Reviews', to: '/customer-reviews' },
      { label: 'FAQs', to: '/faq' },
      { label: 'Market Research', to: '/newsroom?category=Market%20Research' },
      { label: 'Enterprise Insights', to: '/newsroom?category=Industry%20Insights' },
    ],
  },
];

export const FOOTER_DISCLAIMER =
  'UseLess Technologies is committed to reducing unnecessary enterprise software through the strategic implementation of additional enterprise software.';

export const FOOTER_SHORT_DISCLAIMER =
  'UseLess is committed to making your business less dependent on software, one software subscription at a time.';

export const CONTACT = {
  address: '3284 Kimber Court, San Jose, CA 95124, United States',
  phone: '+1 (408) 486-2000',
  email: 'RespondingIsUseLess@useless.com',
};

export const NEWSLETTER = {
  title: 'Subscribe to our quarterly Software Reduction & Enterprise Synergy Report',
  note: 'Subscription cancellation requires a comprehensive dependency assessment.',
};

// ---------------------------------------------------------------------------
// Homepage content (homepageContent.txt)
// ---------------------------------------------------------------------------
export const HOME = {
  hero: {
    eyebrow: 'Introducing the next generation of enterprise inefficiency',
    title: 'The future of work is doing less.',
    text: 'UseLess is redefining the digital workplace through next-generation software reduction, intelligent workflow de-optimization, and enterprise-grade solution architecture.',
    question: 'Why add another application to your technology stack when you can add an entire ecosystem?',
    badges: ['AI Powered', 'Cloud Native', 'Enterprise Ready'],
    primary: { label: 'Discover UseLess', to: '/about' },
    secondary: { label: 'Explore Our Solutions', to: '/solutions' },
    background: MEDIA.backgrounds.hero,
  },
  announcement: {
    eyebrow: 'Latest Innovation',
    title: 'Introducing LessOps™ 2.0',
    sub: 'Less software. More infrastructure. Zero unnecessary productivity.',
    text: [
      'Our latest breakthrough in Software Reduction as a Service combines proprietary AI models, distributed middleware orchestration, and adaptive workflow intelligence to help enterprises reduce their dependency on the very technology that powers them.',
      'LessOps™ 2.0 doesn’t just eliminate unnecessary software. It creates an entirely new category of software to manage the elimination process.',
    ],
    kicker: 'Because transformation requires commitment.',
    cta: { label: 'Explore LessOps™', to: '/solutions#lessops' },
    background: MEDIA.backgrounds.announcement,
  },
  technology: {
    eyebrow: 'Engineered for the enterprise',
    title: 'Doing less has never been more technologically advanced.',
    text: 'The modern enterprise doesn’t have a software problem. It has a software management problem. UseLess delivers an integrated suite of next-generation technologies designed to reduce operational complexity through strategic layers of abstraction.',
    cta: { label: 'Explore All Technologies', to: '/solutions' },
  },
  advantage: {
    eyebrow: 'Why UseLess?',
    title: 'Your business is complicated. We make it more strategically simple.',
    text: 'We believe operational excellence is achieved when organizations stop questioning the tools they use and start questioning how they use the tools that question the tools they use.',
    lead: 'Our proprietary methodology delivers measurable improvements across three key dimensions:',
    stats: [
      { value: '10x', label: 'More Efficiency', note: 'Up to 10x more efficient software management. Efficiency gains have not been independently verified.' },
      { value: '0', label: 'Extra Steps', note: 'Additional steps required to complete your existing workflows. Actual number of steps may vary.' },
      { value: '∞', label: 'Scalability', note: 'Unlimited potential for enterprise-wide platform expansion and recurring licensing opportunities.' },
    ],
  },
  philosophy: {
    eyebrow: 'A new way of thinking',
    title: 'Stop working harder. Start implementing smarter.',
    text: [
      'The technology industry has spent decades convincing businesses that every problem requires another application, another subscription, and another dashboard.',
      'We disagree.',
      'At UseLess, we believe the real competitive advantage comes from understanding which technologies you don’t need, then developing proprietary solutions to help you realize that you don’t need them.',
    ],
    stepsIntro: 'The UseLess Method™',
    steps: [
      'Assess the problem.',
      'Create a solution.',
      'Minimize the solution.',
      'Cut the fat off the solution.',
      'Leverage our consultants to advise on implementation.',
      'Deploy and de-optimize.',
    ],
    cta: { label: 'Discover Our Philosophy', to: '/about#philosophy' },
  },
  customers: {
    eyebrow: 'Trusted by industry leaders',
    title: 'Powering the world’s most unnecessarily complex organizations.',
    text: 'From global enterprises to emerging startups, organizations trust UseLess to navigate the complexities of modern digital transformation.',
    text2: 'Our clients include organizations across technology, finance, healthcare, manufacturing, and companies that probably just needed a better Excel spreadsheet.',
    logos: [
      { id: 'synergicorp', name: 'SynergiCorp', image: MEDIA.customerLogos.synergicorp },
      { id: 'cloudnexus', name: 'CloudNexus Global', image: MEDIA.customerLogos.cloudnexus },
      { id: 'optimax', name: 'OptiMax Solutions', image: MEDIA.customerLogos.optimax },
      { id: 'quantum', name: 'Quantum Dynamics', image: MEDIA.customerLogos.quantum },
      { id: 'innovantage', name: 'InnoVantage Systems', image: MEDIA.customerLogos.innovantage },
    ],
  },
  cta: {
    eyebrow: 'Your transformation starts here',
    title: 'Ready to do less?',
    sub: 'Let’s make doing nothing a whole lot more complicated.',
    text: 'Join the next generation of businesses embracing intelligent software reduction, strategic digital minimalism, and enterprise-grade operational excellence.',
    primary: { label: 'Get Started', to: '/solutions#eataas' },
    secondary: { label: 'Talk to an Architect', to: '/services' },
    background: MEDIA.backgrounds.cta,
  },
  careers: {
    title: 'Join the movement. Help us make technology less necessary.',
  },
};

export const SERVICES_CTA = {
  eyebrow: 'Begin your annihilation journey',
  title: 'Your enterprise has too much technology.',
  sub: 'Let’s do something unnecessarily sophisticated about it.',
  text: 'Connect with our enterprise solutions team to discover how UseLess can help your organization achieve digital minimalism through strategic technology annihilation.',
  cta: { label: 'Schedule an Enterprise Consultation', to: '/faq' },
  disclaimer: 'Consultation fees apply. Annihilation outcomes are not guaranteed. Additional subscriptions may be required.',
};
