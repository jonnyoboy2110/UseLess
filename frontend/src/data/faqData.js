// FAQ data. Source: contentForAgent/FAQSEction.txt
//
// Each question may define:
//   next:        id of the next question in the troubleshooting loop ("Still experiencing issues?")
//   recommended: { label, to }  — the UseLess service recommended at the bottom of the answer
//   related:     ids of related questions (shown as clickable links)
//
// Loop questions (loop-1 … loop-9) are intentionally circular: loop-9 → loop-1.
// To add questions, just append objects here; the FAQ page needs no changes.

export const FAQ_TITLE = 'Enterprise Knowledge & Resolution Center';

export const FAQ_CATEGORIES = [
  { id: 'general', name: 'General Questions', icon: 'HelpCircle' },
  { id: 'eataas', name: 'EATaaS™ & Technology Annihilation', icon: 'Flame' },
  { id: 'architecture', name: 'Software & Architecture Solutions', icon: 'Layers' },
  { id: 'ai', name: 'AI & Automation', icon: 'BrainCircuit' },
  { id: 'billing', name: 'Billing & Subscriptions', icon: 'CreditCard' },
  { id: 'support', name: 'Enterprise Support', icon: 'LifeBuoy' },
];

const R = {
  eataas: { label: 'EATaaS™', to: '/solutions#eataas' },
  architecture: { label: 'UseLess Architecture™', to: '/solutions#useless-architecture' },
  lessops: { label: 'LessOps™', to: '/solutions#lessops' },
  intelligence: { label: 'UseLess Intelligence™', to: '/solutions#useless-intelligence' },
  governance: { label: 'UseLess Intelligence™ Enterprise Governance', to: '/solutions#useless-intelligence' },
  cloud: { label: 'UseLess Cloud™', to: '/solutions#useless-cloud' },
  license: { label: 'License Liberation™', to: '/solutions#license-liberation' },
  sdt: { label: 'Strategic Digital Transformation™', to: '/solutions#strategic-digital-transformation' },
};

export const FAQS = [
  // ---------- 1. General questions ----------
  {
    id: 'general-1',
    category: 'general',
    question: 'What exactly does UseLess Technologies do?',
    answer: [
      'UseLess is a next-generation enterprise technology consultancy specializing in software reduction, workflow de-optimization, and enterprise technology annihilation.',
      'We help organizations reduce their reliance on unnecessary software through proprietary solutions that introduce intelligent software ecosystems designed to manage the elimination of existing software ecosystems.',
      'In short, we help businesses UseLess.',
    ],
    recommended: R.eataas,
    related: ['general-3', 'loop-1'],
  },
  {
    id: 'general-2',
    category: 'general',
    question: 'Why should my company use UseLess?',
    answer: [
      'Modern businesses are burdened by excessive software, redundant integrations, and unnecessary digital infrastructure.',
      'UseLess provides a comprehensive suite of enterprise solutions designed to address these challenges through strategic technology reduction.',
      'Our proprietary frameworks allow organizations to achieve more with less, provided they are willing to invest in the necessary infrastructure to support doing less.',
    ],
    recommended: R.sdt,
    related: ['general-1', 'billing-3'],
  },
  {
    id: 'general-3',
    category: 'general',
    question: 'Does UseLess require additional software to eliminate existing software?',
    answer: [
      'Yes.',
      'Our solutions leverage proprietary enterprise-grade software to analyze, monitor, and manage the elimination of unnecessary software.',
      'While this may initially appear counterintuitive, our research indicates that the most effective way to reduce software dependency is through a centralized software dependency management platform.',
    ],
    recommended: R.intelligence,
    related: ['general-1', 'loop-4'],
  },

  // ---------- 2. Solutions & troubleshooting (the loop) ----------
  {
    id: 'loop-1',
    category: 'eataas',
    question: 'My company has too many software applications. How can UseLess help?',
    answer: [
      'We recommend beginning with our EATaaS™ (Enterprise Annihilation of Technology as a Service) offering.',
      'EATaaS™ performs a comprehensive assessment of your software ecosystem, identifies unnecessary applications, and develops a strategic annihilation roadmap.',
    ],
    recommended: R.eataas,
    next: 'loop-2',
    related: ['general-1', 'eataas-4'],
  },
  {
    id: 'loop-2',
    category: 'eataas',
    question:
      'We implemented EATaaS™, but now our employees can’t access several business-critical applications. What should we do?',
    answer: [
      'This is a common occurrence during enterprise technology rationalization.',
      'We recommend engaging our UseLess Architecture™ Consulting Division to evaluate your organization’s newly reduced infrastructure and identify any operational gaps resulting from the annihilation process.',
      'Our architects can design a middleware abstraction layer to restore communication between your remaining applications.',
    ],
    recommended: R.architecture,
    next: 'loop-3',
    related: ['support-1', 'loop-1'],
  },
  {
    id: 'loop-3',
    category: 'architecture',
    question:
      'We implemented UseLess Architecture™, but now we have too many middleware layers and integrations. How do we simplify them?',
    answer: [
      'Congratulations! Your organization has successfully identified an opportunity for secondary architectural optimization.',
      'We recommend deploying LessOps™, our proprietary workflow de-optimization framework, to analyze the middleware dependencies introduced during your architecture transformation.',
      'LessOps™ will identify redundant architectural layers and generate a comprehensive reduction strategy.',
    ],
    recommended: R.lessops,
    next: 'loop-4',
    related: ['loop-2', 'general-3'],
  },
  {
    id: 'loop-4',
    category: 'architecture',
    question:
      'LessOps™ identified 37 unnecessary processes, but now we have a new dashboard to manage the elimination of those processes. Is this normal?',
    answer: [
      'Yes. This is an expected component of the LessOps™ implementation lifecycle.',
      'Our proprietary Complexity Intelligence Index™ requires a centralized reporting environment to monitor operational simplification activities.',
      'However, if the reporting environment introduces additional operational overhead, we recommend our UseLess Intelligence™ platform to evaluate whether the reporting dashboard itself is necessary.',
    ],
    recommended: R.intelligence,
    next: 'loop-5',
    related: ['loop-3', 'general-3'],
  },
  {
    id: 'loop-5',
    category: 'ai',
    question:
      'UseLess Intelligence™ determined that the dashboard is unnecessary, but it also identified several unnecessary AI models. What now?',
    answer: [
      'This indicates an opportunity for AI ecosystem rationalization.',
      'We recommend engaging our AI Decommissioning Advisory Team to evaluate the models identified by UseLess Intelligence™ and determine which models should be strategically retired.',
      'For organizations requiring ongoing monitoring of retired AI models, we recommend deploying our AI Lifecycle Governance Platform.',
    ],
    recommended: R.governance,
    next: 'loop-6',
    related: ['ai-1', 'loop-4'],
  },
  {
    id: 'loop-6',
    category: 'ai',
    question:
      'Our AI Lifecycle Governance Platform is consuming more resources than the AI models we originally eliminated. Is this a problem?',
    answer: [
      'Not necessarily.',
      'Our research suggests that resource consumption is a natural byproduct of enterprise-grade digital minimalism.',
      'However, if your organization is experiencing elevated infrastructure utilization, we recommend migrating your governance platform to UseLess Cloud™ for improved workload distribution and resource abstraction.',
    ],
    recommended: R.cloud,
    next: 'loop-7',
    related: ['loop-5', 'ai-1'],
  },
  {
    id: 'loop-7',
    category: 'billing',
    question: 'We migrated to UseLess Cloud™, but our cloud infrastructure costs have increased. How can we reduce them?',
    answer: [
      'Cloud expenditure optimization is a critical component of sustainable digital transformation.',
      'We recommend engaging our License Liberation™ team to perform a comprehensive audit of your cloud subscriptions, infrastructure licenses, and recurring platform expenditures.',
      'Our specialists will identify opportunities to eliminate unnecessary costs and consolidate your cloud ecosystem.',
    ],
    recommended: R.license,
    next: 'loop-8',
    related: ['loop-6', 'billing-1'],
  },
  {
    id: 'loop-8',
    category: 'billing',
    question:
      'License Liberation™ identified several unnecessary subscriptions, including our UseLess subscriptions. Should we cancel them?',
    answer: [
      'We strongly advise against independently terminating any UseLess subscriptions.',
      'Your subscriptions may contain critical dependencies required to monitor the ongoing elimination of your organization’s software ecosystem.',
      'We recommend scheduling a consultation with our Strategic Digital Transformation™ team to determine the operational implications of subscription termination.',
    ],
    recommended: R.sdt,
    next: 'loop-9',
    related: ['billing-2', 'billing-3'],
  },
  {
    id: 'loop-9',
    category: 'eataas',
    question:
      'We completed Strategic Digital Transformation™, but our company still has too many software applications. What should we do?',
    answer: [
      'This is precisely why UseLess exists.',
      'We recommend initiating a new EATaaS™ engagement to reassess your organization’s software footprint and identify additional opportunities for enterprise technology annihilation.',
    ],
    recommended: R.eataas,
    next: 'loop-1',
    nextLabel: 'Recommended resolution',
    related: ['loop-8', 'eataas-4'],
  },

  // ---------- 3. Billing & subscriptions ----------
  {
    id: 'billing-1',
    category: 'billing',
    question: 'Why am I being charged for software that UseLess recommended eliminating?',
    answer: [
      'UseLess subscriptions are classified as strategic technology elimination assets.',
      'Although the original software may no longer be operational, the monitoring, governance, and lifecycle management services associated with its elimination remain active.',
      'These services ensure that eliminated software stays eliminated.',
    ],
    recommended: R.license,
    related: ['billing-2', 'loop-7'],
  },
  {
    id: 'billing-2',
    category: 'billing',
    question: 'Can I cancel my UseLess subscription?',
    answer: [
      'Yes. However, subscription cancellation requires a comprehensive dependency assessment to ensure that no active enterprise annihilation processes are disrupted.',
      'We recommend scheduling a consultation with our Subscription Liberation Advisory Team.',
      'Please note that the Subscription Liberation Advisory Team operates through the UseLess Enterprise Portal, which requires an active subscription.',
    ],
    recommended: R.sdt,
    related: ['loop-8', 'billing-3'],
  },
  {
    id: 'billing-3',
    category: 'billing',
    question: 'Why does every consultation result in another consultation?',
    answer: [
      'UseLess follows a continuous engagement methodology designed to ensure that every strategic recommendation is supported by the appropriate level of stakeholder alignment.',
      'Our consultants believe that sustainable transformation cannot occur without comprehensive cross-functional collaboration.',
      'Additional consultations may be recommended as part of your organization’s ongoing transformation journey.',
    ],
    recommended: R.sdt,
    related: ['billing-2', 'support-6'],
  },
  {
    id: 'billing-4',
    category: 'billing',
    question: 'Can UseLess guarantee a reduction in software costs?',
    answer: ['We guarantee a comprehensive assessment of your organization’s software expenditure.'],
    recommended: R.license,
    related: ['billing-1', 'loop-7'],
  },
  {
    id: 'billing-5',
    category: 'billing',
    question: 'Does UseLess offer free trials?',
    answer: ['Yes. Free trials are available for select services, subject to a mandatory enterprise onboarding assessment.'],
    recommended: R.sdt,
    related: ['billing-6', 'support-6'],
  },
  {
    id: 'billing-6',
    category: 'billing',
    question: 'Can we use UseLess without an enterprise contract?',
    answer: ['Technically, yes. Strategically, we wouldn’t recommend it.'],
    recommended: R.sdt,
    related: ['billing-5', 'billing-2'],
  },

  // ---------- 4. Enterprise support ----------
  {
    id: 'support-1',
    category: 'support',
    question: 'Our business operations have stopped following a UseLess implementation. Is this expected?',
    answer: [
      'Temporary operational disruption may occur during enterprise-wide technology annihilation.',
      'We recommend submitting a Level 3 Enterprise Complexity Incident through our support portal.',
      'Please allow 3–5 business days for initial triage, followed by an additional 5–7 business days for stakeholder alignment.',
    ],
    recommended: R.architecture,
    next: 'loop-3',
    related: ['loop-2', 'support-2'],
  },
  {
    id: 'support-2',
    category: 'support',
    question: 'Can I speak to a real person?',
    answer: [
      'Absolutely.',
      'UseLess offers premium human-assisted enterprise support through our Strategic Client Relationship Management Division.',
      'To access an agent, please first complete our automated support assessment to determine the appropriate level of human intervention required.',
    ],
    recommended: R.intelligence,
    related: ['support-1', 'billing-3'],
  },
  {
    id: 'support-3',
    category: 'support',
    question: 'What happens if UseLess itself becomes unnecessary?',
    answer: [
      'UseLess is committed to continuous self-optimization.',
      'Should our internal research determine that UseLess is no longer required, we will initiate a comprehensive internal EATaaS™ assessment to evaluate the feasibility of our own strategic annihilation.',
      'Any resulting findings will be reviewed by our Board of Directors and our newly established UseLess Self-Preservation Committee.',
    ],
    recommended: R.eataas,
    related: ['general-1', 'loop-9'],
  },
  {
    id: 'support-4',
    category: 'support',
    question: 'What happens if our software stops working?',
    answer: ['We recommend consulting the software governance platform responsible for monitoring its operational status.'],
    recommended: R.lessops,
    related: ['support-1', 'support-2'],
  },
  {
    id: 'support-5',
    category: 'support',
    question: 'Does UseLess eliminate unnecessary meetings?',
    answer: ['Yes. We offer a proprietary Meeting Reduction Assessment that requires an initial alignment meeting.'],
    recommended: R.sdt,
    related: ['billing-3', 'support-6'],
  },
  {
    id: 'support-6',
    category: 'support',
    question: 'How long does implementation take?',
    answer: [
      'Implementation timelines vary based on organizational complexity, stakeholder alignment, and the number of additional solutions required.',
    ],
    recommended: R.sdt,
    related: ['billing-3', 'support-5'],
  },

  // ---------- Extra one-liners ----------
  {
    id: 'ai-1',
    category: 'ai',
    question: 'Does UseLess use AI?',
    answer: ['Only when traditional software is insufficient to determine whether AI is necessary.'],
    recommended: R.intelligence,
    related: ['loop-5', 'loop-6'],
  },
  {
    id: 'eataas-4',
    category: 'eataas',
    question: 'Is EATaaS™ reversible?',
    answer: ['Reversal services are available through our premium Enterprise Technology Restoration program.'],
    recommended: R.eataas,
    related: ['loop-1', 'loop-2'],
  },
];

// The UseLess Continuous Improvement Lifecycle™
export const LIFECYCLE = {
  title: 'The UseLess Continuous Improvement Lifecycle™',
  steps: [
    { name: 'Problem Identified', text: 'Your company has too much software.', to: null },
    { name: 'EATaaS™', text: 'Annihilates unnecessary software.', to: '/solutions#eataas' },
    { name: 'UseLess Architecture™', text: 'Rebuilds the infrastructure to support the reduced environment.', to: '/solutions#useless-architecture' },
    { name: 'LessOps™', text: 'Optimizes the newly created architectural complexity.', to: '/solutions#lessops' },
    { name: 'UseLess Intelligence™', text: 'Determines which optimization processes are unnecessary.', to: '/solutions#useless-intelligence' },
    { name: 'UseLess Cloud™', text: 'Hosts the infrastructure required to manage the optimization processes.', to: '/solutions#useless-cloud' },
    { name: 'License Liberation™', text: 'Identifies unnecessary subscriptions and recurring expenses.', to: '/solutions#license-liberation' },
    { name: 'Strategic Digital Transformation™', text: 'Reassesses the entire technology ecosystem.', to: '/solutions#strategic-digital-transformation' },
    { name: 'EATaaS™', text: 'Identifies that your company has too much software.', to: '/solutions#eataas' },
  ],
  status: 'Continuously Improving',
  note: 'The lifecycle has no defined termination state. This is a feature, not a limitation.',
};

export const FAQ_CLOSING = {
  title: 'Can’t find the answer you’re looking for?',
  text: 'Our team of enterprise specialists is standing by to help you find the solution to the problem our solutions may have created.',
  tagline: 'At UseLess, there’s always another solution.',
};
