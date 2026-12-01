import { MEDIA } from './media.js';

// About page content. Mission/philosophy derive from homepageContent.txt and FAQSEction.txt.
// Executives, culture, careers and milestones are fictional.

export const ABOUT = {
  hero: {
    eyebrow: 'About UseLess',
    title: 'We help businesses UseLess.',
    text: 'UseLess is a next-generation enterprise technology consultancy specializing in software reduction, workflow de-optimization, and enterprise technology annihilation.',
    background: MEDIA.backgrounds.aboutHero,
  },
  mission: {
    title: 'Our mission',
    text: 'To help organizations reduce their reliance on unnecessary software through proprietary solutions that introduce intelligent software ecosystems designed to manage the elimination of existing software ecosystems.',
  },
  vision: {
    title: 'Our vision',
    text: 'A world in which every enterprise operates with exactly the right amount of technology: none, plus the UseLess platform required to confirm it.',
  },
  philosophy: {
    eyebrow: 'Our philosophy',
    title: 'Stop working harder. Start implementing smarter.',
    text: [
      'The technology industry has spent decades convincing businesses that every problem requires another application, another subscription, and another dashboard. We disagree.',
      'We believe the real competitive advantage comes from understanding which technologies you don’t need, then developing proprietary solutions to help you realize that you don’t need them.',
      'The modern enterprise doesn’t have a software problem. It has a software management problem.',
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
  },
  stats: [
    { value: '73%', label: 'Software reduced' },
    { value: '340%', label: 'Increase in synergy' },
    { value: '147', label: 'Pages per roadmap' },
    { value: '∞', label: 'Scalability' },
  ],
};

export const LEADERSHIP = [
  { id: 'jonathan-olvera', name: 'Jonathan Olvera', title: 'Chief Executive Officer & Founder', bio: 'Oversees the strategic destruction of enterprise technology.', image: MEDIA.executives.olvera },
  { id: 'kimberly-powell', name: 'Kimberly Powell', title: 'Senior Vice President of Middleware Abstraction', bio: 'Creates additional layers between existing layers.', image: MEDIA.executives.powell },
  { id: 'alice-huang', name: 'Alice Huang', title: 'VP of AI Model Necessity Assessment', bio: 'Uses AI to determine whether AI is necessary.', image: MEDIA.executives.huang },
  { id: 'jeffrey-skilling', name: 'Jeffrey Skilling', title: 'Chief Revenue Preservation Officer', bio: 'Ensures subscriptions remain active regardless of business value.', image: MEDIA.executives.skilling },
  { id: 'sam-bankman-fried', name: 'Sam Bankman-Fried', title: 'Chief Complexity Officer', bio: 'Manages the complexity created by simplifying complexity.', image: MEDIA.executives.bankmanfried },
  { id: 'adam-neumann', name: 'Adam Neumann', title: 'Chief Visionary De-Optimization Officer', bio: 'Makes sure the company’s vision remains unnecessarily ambitious.', image: MEDIA.executives.neumann },
  { id: 'john-kiriakou', name: 'John Kiriakou', title: 'Chief Digital Deconstruction Officer', bio: 'Leads the dismantling of unnecessary digital infrastructure.', image: MEDIA.executives.kiriakou },
];

export const CULTURE = {
  eyebrow: 'Corporate culture',
  title: 'We do less. Together. In alignment.',
  text: 'UseLess is a global organization built around a simple principle: every employee should do significantly less actual work and significantly more reviewing of operational efficiency metrics.',
  values: [
    { icon: 'Minimize2', title: 'Strategic Minimalism', text: 'We remove what is unnecessary and add what is required to manage the removal.' },
    { icon: 'Users', title: 'Stakeholder Alignment', text: 'No decision is complete until it has been aligned, re-aligned, and documented in a deck.' },
    { icon: 'RefreshCw', title: 'Continuous Improvement', text: 'Our lifecycle has no defined termination state. This is a feature, not a limitation.' },
    { icon: 'ShieldCheck', title: 'Self-Preservation', text: 'We are committed to self-optimization, subject to review by our Self-Preservation Committee.' },
  ],
  photos: [
    { key: 'office1', label: 'Global headquarters', image: MEDIA.company.office1 },
    { key: 'office2', label: 'Innovation lounge', image: MEDIA.company.office2 },
    { key: 'event1', label: 'Annual Annihilation Summit', image: MEDIA.company.event1 },
    { key: 'event2', label: 'Quarterly alignment offsite', image: MEDIA.company.event2 },
  ],
};

export const CAREERS = {
  eyebrow: 'Careers at UseLess',
  heroTitle: 'Join the movement.',
  title: 'Help us make technology less necessary.',
  applyMessage:
    'No need for any additional information. UseLess’s in-house Deterministic Unified Masterplan Data Yielder Technologies (UseLess DUMBY Tech) uses AI to find someone to find you online to determine whether you should get this job or not.',
  text: 'We are always looking for talented professionals who are passionate about doing less, and who will be available for a series of preliminary interviews to determine whether they are necessary.',
  roles: [
    { title: 'Director of Enterprise Software Annihilation', team: 'Technology & Engineering', text: 'Determines which applications deserve to cease existing.' },
    { title: 'Principal Workflow De-Optimization Architect', team: 'Technology & Engineering', text: 'Makes workflows more sophisticated and less efficient.' },
    { title: 'Principal Reverse Automation Engineer', team: 'Technology & Engineering', text: 'Automates the process of eliminating automation.' },
    { title: 'Senior Director of Redundant Systems Integration', team: 'Technology & Engineering', text: 'Connects systems that shouldn’t need connecting.' },
    { title: 'Enterprise Complexity Consultant', team: 'Consulting & Strategy', text: 'Charges companies to explain why they’re complicated.' },
    { title: 'Principal Digital Transformation Reversal Consultant', team: 'Consulting & Strategy', text: 'Helps businesses return to a simpler technological era.' },
    { title: 'Director of Subscription-Based Simplification', team: 'Consulting & Strategy', text: 'Sells subscriptions that help reduce subscriptions.' },
    { title: 'Senior Talent Acquisition Evangelist', team: 'People & Operations', text: 'Recruits people to recruit more people.' },
    { title: 'Head of Mandatory Optional Training', team: 'People & Operations', text: 'Oversees training that is technically optional but mandatory.' },
    { title: 'Enterprise Narrative Architect', team: 'Marketing & Communications', text: 'Crafts elaborate explanations for simple problems.' },
    { title: 'Head of Customer Success Dependencies', team: 'Marketing & Communications', text: 'Makes sure customers need ongoing support.' },
  ],
  note: 'Applications are reviewed by an automated screening platform, which is in turn reviewed by a platform that determines whether the screening platform is necessary.',
};

export const MILESTONES = [
  { year: 'Q1 2026', title: 'UseLess is founded', text: 'Founded by Jonathan Olvera to eliminate unnecessary software. Immediately procures twelve internal tools.' },
  { year: 'Q2 2026', title: 'LessOps™ 1.0 released', text: 'First workflow de-optimization framework ships with a dashboard to manage the dashboards.' },
  { year: 'Q3 2026', title: 'Enterprise Complexity Index launched', text: 'The ECI maps every application, integration, dashboard and subscription. Reaches a record high within a quarter.' },
  { year: 'Q4 2026', title: 'EATaaS™ general availability', text: 'The enterprise software extinction event arrives. Monitoring subscriptions follow.' },
  { year: 'Next', title: 'Annihilation of the annihilation', text: 'Pending review by the UseLess Self-Preservation Committee.' },
];
