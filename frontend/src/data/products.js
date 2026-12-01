import { MEDIA } from './media.js';

// Source: contentForAgent/softwareAndServices.txt + homepageContent.txt

export const EATAAS = {
  slug: 'eataas',
  name: 'EATaaS™',
  fullName: 'Enterprise Annihilation of Technology as a Service',
  badge: 'Flagship Enterprise Solution',
  tagline: 'We don’t just simplify your technology stack. We annihilate it.',
  intro:
    'Your enterprise software didn’t become complicated overnight. It took years of bad decisions. Let us reverse that.',
  description: [
    'EATaaS™ is UseLess’s flagship enterprise technology elimination framework, designed to systematically identify, dismantle, and permanently eradicate unnecessary software dependencies across your organization.',
    'Leveraging proprietary annihilation algorithms, intelligent decommissioning protocols, and advanced infrastructure dismantlement methodologies, EATaaS™ transforms bloated enterprise environments into streamlined ecosystems of strategic technological absence.',
  ],
  manifesto: [
    'The modern enterprise has become over-engineered, over-automated, and fundamentally over-softwared. Organizations are burdened by thousands of redundant applications, fragmented platforms, unnecessary integrations, and enterprise solutions that solve problems nobody knew existed.',
    'Through our proprietary annihilation architecture, we help organizations achieve unprecedented levels of digital minimalism by strategically removing the software dependencies that have been holding their businesses hostage.',
  ],
  question: 'Why manage 47 enterprise applications when you could manage zero?',
  upside: 'With EATaaS™, we turn digital transformation upside down by removing the technology instead of adding to it.',
  capabilities: [
    { name: 'Application Annihilation', text: 'Systematically identify and eliminate redundant enterprise applications.' },
    {
      name: 'Infrastructure Decommissioning',
      text: 'Strategically dismantle unnecessary infrastructure while introducing new infrastructure to manage its dismantlement.',
    },
    {
      name: 'License Liberation',
      text: 'Eliminate recurring software expenses through our recurring software elimination subscription.',
    },
    { name: 'Workflow Extinction', text: 'Remove unnecessary business processes, workflows, and automations.' },
    { name: 'Digital Detoxification', text: 'Remove years of accumulated technological complexity and dependency.' },
    {
      name: 'Enterprise Reset',
      text: 'Return your organization to a simpler, more manageable state of operational existence.',
    },
  ],
  deliverables: [
    'Enterprise Annihilation Roadmap™',
    'Software Extinction Report™',
    'Digital Minimalism Assessment™',
    'Complimentary 90-day post-annihilation monitoring subscription',
  ],
  phases: [
    {
      title: 'Enterprise Assessment',
      text: 'Conduct a comprehensive audit of your existing software ecosystem to identify opportunities for strategic annihilation.',
    },
    {
      title: 'Complexity Mapping',
      text: 'Map every unnecessary application, integration, dashboard, and subscription into our proprietary Enterprise Complexity Index (ECI).',
    },
    {
      title: 'Strategic Deconstruction',
      text: 'Develop a multi-quarter annihilation roadmap aligned with your organization’s digital transformation objectives.',
    },
    {
      title: 'Technology Annihilation',
      text: 'Deploy our proprietary EATaaS™ framework to systematically eliminate unnecessary enterprise technology.',
    },
    {
      title: 'Post-Annihilation Optimization',
      text: 'Implement UseLess monitoring software to ensure your organization continues operating with fewer software dependencies.',
    },
  ],
  banner: {
    eyebrow: 'Introducing EATaaS™',
    headline: 'Analyze less. Annihilate more.',
    sub: 'The enterprise software extinction event has arrived.',
    text: 'Powered by proprietary AI. Delivered through enterprise architecture. Designed to eliminate the very systems that keep your business running.',
    disclaimer:
      'Annihilation outcomes may vary. Existing business operations may be affected. Additional UseLess software required.',
  },
  slogans: [
    'Destroying Complexity. One Subscription at a Time.',
    'Your Software Stack Called. It’s Time to Let Go.',
    'The Only Enterprise Solution That Solves Enterprise Solutions.',
    'We Don’t Manage Your Technology. We Make It Disappear.',
    'Less Infrastructure. More Destruction.',
    'End the Cycle of Unnecessary Innovation.',
    'Enterprise Software Is Temporary. UseLess Is Forever.',
    'Making Enterprise Architecture Extinct Since 2026.',
  ],
  favoriteTagline: 'If it runs on software, it runs the risk of being annihilated.',
  disclaimer:
    'EATaaS™ requires additional UseLess software, a 90-day monitoring subscription, and a post-monitoring monitoring subscription.',
  image: MEDIA.products.eataas,
  background: MEDIA.backgrounds.eataas,
};

// Supporting solutions shown as cards on the Solutions page
export const PRODUCTS = [
  {
    slug: 'lessops',
    number: '01',
    name: 'LessOps™',
    category: 'Workflow Optimization',
    tagline: 'Less Operations. More Operational Overhead.',
    short: 'Our proprietary workflow de-optimization framework.',
    description: [
      'LessOps™ is our proprietary workflow de-optimization framework, designed to identify opportunities to reduce unnecessary operational activities while introducing intelligent layers of orchestration to manage the reduction process.',
      'Our consultants analyze your organization’s workflows, identify inefficiencies, and develop enterprise-grade optimization strategies that ensure no inefficiency goes unmeasured.',
    ],
    capabilities: [
      'Workflow redundancy analysis',
      'Operational complexity mapping',
      'Automated process elimination',
      'Cross-functional synergy alignment',
      'Enterprise workflow governance',
    ],
    kicker: 'Because sometimes the fastest way to complete a task is to spend six months automating it.',
    disclaimer: 'Introduces a new dashboard to manage the elimination of your dashboards.',
    icon: 'Workflow',
    image: MEDIA.products.lessops,
    faqId: 'loop-3',
  },
  {
    slug: 'useless-intelligence',
    number: '02',
    name: 'UseLess Intelligence™',
    category: 'Artificial Intelligence',
    tagline: 'AI That Knows When You Don’t Need AI.',
    short: 'AI-powered decision intelligence that audits your other AI.',
    description: [
      'Our next-generation artificial intelligence platform leverages advanced large language models, autonomous reasoning agents, and proprietary model orchestration to determine whether your business actually needs artificial intelligence.',
      'UseLess Intelligence™ continuously evaluates your existing AI ecosystem, identifies redundant AI implementations, and generates recommendations for additional AI integrations when necessary.',
    ],
    capabilities: [
      'AI dependency assessments',
      'Large language model rationalization',
      'Autonomous agent decommissioning',
      'Multi-model orchestration',
      'AI utilization intelligence',
    ],
    kicker: 'Powered by artificial intelligence to determine whether artificial intelligence is necessary.',
    disclaimer: 'Requires an additional application to function.',
    icon: 'BrainCircuit',
    image: MEDIA.products.intelligence,
    faqId: 'loop-4',
  },
  {
    slug: 'useless-architecture',
    number: '03',
    name: 'UseLess Architecture™',
    category: 'Enterprise Architecture',
    tagline: 'Why Have One Layer When You Can Have Twelve?',
    short: 'Middleware abstraction for your middleware abstractions.',
    description: [
      'Modern enterprise architecture is rarely as simple as it should be. UseLess Architecture™ introduces a proprietary approach to infrastructure simplification through strategic middleware abstraction, distributed orchestration, and multi-layer architectural consolidation.',
      'Our enterprise architects design sophisticated technology ecosystems that reduce the complexity of existing systems by introducing additional architectural layers that abstract away the complexity.',
    ],
    capabilities: [
      'Enterprise architecture assessments',
      'Middleware abstraction frameworks',
      'Cloud infrastructure rationalization',
      'API consolidation and orchestration',
      'Legacy system elimination',
    ],
    kicker: 'We don’t add complexity. We architecturally redistribute it.',
    disclaimer: 'May introduce up to twelve additional layers.',
    icon: 'Layers',
    image: MEDIA.products.architecture,
    faqId: 'loop-2',
  },
  {
    slug: 'useless-cloud',
    number: '04',
    name: 'UseLess Cloud™',
    category: 'Cloud Transformation',
    tagline: 'Migrate Everything. Question Nothing.',
    short: 'A centralized cloud-native ecosystem for your unnecessary workloads.',
    description: [
      'UseLess Cloud™ provides enterprise-grade cloud transformation services designed to consolidate unnecessary infrastructure into a centralized cloud-native ecosystem.',
      'Our proprietary cloud rationalization methodology helps organizations identify redundant workloads, migrate legacy systems, and establish scalable environments for managing their newly reduced infrastructure footprint.',
    ],
    capabilities: [
      'Cloud migration and modernization',
      'Infrastructure reduction strategies',
      'Multi-cloud dependency consolidation',
      'Serverless decommissioning',
      'Cloud expenditure optimization',
    ],
    kicker: 'Your infrastructure is too expensive. Let’s move it somewhere more expensive to manage.',
    disclaimer: 'Cloud expenditure may increase prior to cloud expenditure optimization.',
    icon: 'Cloud',
    image: MEDIA.products.cloud,
    faqId: 'loop-6',
  },
  {
    slug: 'license-liberation',
    number: '05',
    name: 'License Liberation™',
    category: 'Cost Optimization',
    tagline: 'Stop Paying for Software. Start Paying Us to Stop Paying for Software.',
    short: 'Eliminate unnecessary subscriptions with one centralized UseLess subscription.',
    description: [
      'Our License Liberation™ service helps organizations identify underutilized, redundant, and unnecessary software subscriptions across their enterprise.',
      'Through intelligent license analytics and automated subscription governance, we help businesses eliminate unnecessary licensing costs while establishing a centralized UseLess subscription to manage the savings.',
    ],
    capabilities: [
      'Enterprise license audits',
      'Subscription redundancy analysis',
      'SaaS expenditure rationalization',
      'Vendor dependency assessments',
      'Recurring savings management',
    ],
    kicker: 'We can’t guarantee you’ll spend less. But you’ll definitely understand where you’re spending more.',
    disclaimer: 'Requires a recurring subscription to manage your recurring subscriptions.',
    icon: 'KeyRound',
    image: MEDIA.products.licenseLiberation,
    faqId: 'loop-7',
  },
  {
    slug: 'strategic-digital-transformation',
    number: '06',
    name: 'Strategic Digital Transformation™',
    category: 'Consulting & Advisory',
    tagline: 'Transforming Your Business Into Something Slightly Less Complicated.',
    short: 'Consultants who tell you what you don’t need, and charge you for telling you.',
    description: [
      'Digital transformation is no longer about adopting the newest technology. It’s about strategically determining which technology should never have been adopted in the first place.',
      'Our senior consultants work alongside enterprise stakeholders to develop comprehensive transformation roadmaps aligned with your organization’s long-term strategic objectives.',
    ],
    capabilities: [
      'Digital maturity assessments',
      'Enterprise technology roadmaps',
      'Stakeholder alignment workshops',
      'Strategic synergy development',
      'Organizational technology realignment',
    ],
    kicker: 'Our consultants have the experience to tell you what you don’t need, and the credentials to charge you for telling you.',
    disclaimer: 'Every consultation may result in an additional consultation.',
    icon: 'Compass',
    image: MEDIA.products.transformation,
    faqId: 'loop-8',
  },
];

// Homepage "Our Technology" quad
export const TECHNOLOGIES = [
  {
    name: 'UseLess Intelligence™',
    icon: 'BrainCircuit',
    text: 'AI-powered decision intelligence that determines which of your existing applications are no longer serving your organization’s strategic objectives. Requires an additional application to function.',
    to: '/solutions#useless-intelligence',
    image: MEDIA.technology.intelligence,
  },
  {
    name: 'UseLess Architecture™',
    icon: 'Layers',
    text: 'Enterprise-grade middleware abstractions that connect your existing middleware abstractions into a unified middleware abstraction ecosystem.',
    to: '/solutions#useless-architecture',
    image: MEDIA.technology.architecture,
  },
  {
    name: 'UseLess Flow™',
    icon: 'GitBranch',
    text: 'Intelligent workflow optimization that automates the processes required to manage, monitor, and maintain your existing automation processes.',
    to: '/solutions#lessops',
    image: MEDIA.technology.flow,
  },
  {
    name: 'UseLess Cloud™',
    icon: 'Cloud',
    text: 'A scalable, cloud-native ecosystem that seamlessly migrates your unnecessary workloads into a centralized environment of unnecessary workloads.',
    to: '/solutions#useless-cloud',
    image: MEDIA.technology.cloud,
  },
];

// "aaS" extras from the services content
export const AAS_OFFERINGS = [
  { name: 'DaaS™', full: 'Decommissioning as a Service', text: 'A recurring subscription to remove things you already stopped using.' },
  { name: 'RaaS™', full: 'Redundancy as a Service', text: 'Adds redundant systems to identify and eliminate redundant systems.' },
  { name: 'SaaS™', full: 'Synergy as a Service', text: 'Provides enterprise-wide synergy tracking, monitoring, and reporting.' },
  { name: 'PaaS™', full: 'Productivity as a Service', text: 'Measures how much productivity your organization loses while measuring productivity.' },
  { name: 'UaaS™', full: 'Uninstallation as a Service', text: 'A premium service for removing software that you could have uninstalled yourself.' },
  { name: 'EATaaS™', full: 'Enterprise Annihilation of Technology as a Service', text: 'Total enterprise technology annihilation.' },
];

export const FRAMEWORK = {
  eyebrow: 'The UseLess Framework',
  title: 'A proven methodology for achieving strategically unnecessary excellence.',
  text: 'Every UseLess engagement follows our proprietary five-stage implementation methodology, designed to ensure consistency, scalability, and measurable annihilation outcomes across enterprise environments.',
  steps: [
    { title: 'Discover', text: 'Conduct a comprehensive assessment of your existing technology ecosystem to identify opportunities for strategic reduction.' },
    { title: 'Analyze', text: 'Leverage our proprietary Complexity Intelligence Index™ to quantify unnecessary software dependencies.' },
    { title: 'Architect', text: 'Develop a multi-layered strategic annihilation architecture tailored to your organization’s operational requirements.' },
    { title: 'Implement', text: 'Deploy our proprietary UseLess solutions to systematically eliminate unnecessary technology.' },
    { title: 'Optimize', text: 'Continuously monitor your reduced technology ecosystem through our enterprise monitoring platform to ensure nothing unnecessary makes its way back.' },
  ],
};

export const INDUSTRIES = [
  { name: 'Financial Services', icon: 'Landmark', text: 'Eliminating unnecessary financial technology and replacing it with financial technology elimination technology.' },
  { name: 'Healthcare', icon: 'HeartPulse', text: 'Reducing clinical software dependencies while maintaining redundant compliance monitoring systems.' },
  { name: 'Manufacturing', icon: 'Factory', text: 'Streamlining industrial automation through automated automation de-automation.' },
  { name: 'Technology', icon: 'Cpu', text: 'Helping technology companies use less technology to develop more technology.' },
  { name: 'Government', icon: 'Building2', text: 'Reducing bureaucratic software overhead through additional bureaucratic software oversight.' },
  { name: 'Retail & Commerce', icon: 'ShoppingBag', text: 'Eliminating unnecessary customer experience platforms to create a more seamless customer experience.' },
];
