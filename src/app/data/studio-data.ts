export interface ClientProject {
  id: string;
  name: string;
  domain: string;
  url: string;
  category: 'Storefronts' | 'Local Brands';
  heroTitleLines: string[];
  tagline: string;
  description: string;
  deliverables: string[];
  outcome: string;
  themeBg: string;
  themeText: string;
  blobA: string;
  blobB: string;
  tileBg: string;
  tileText: string;
}

export interface StudioService {
  id: 'software' | 'uiux' | 'marketing';
  index: string;
  title: string;
  summary: string;
  bgClass: string;
  textClass: string;
  items: string[];
}

export interface ServiceBundle {
  id: string;
  index: string;
  name: string;
  objective: string;
  highlights: string[];
  note: string;
  serviceId: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  category: 'Mobile App' | 'Web & Design System';
  summary: string;
  actionLabel: string;
  previewImage: string;
  fullImage: string;
  backdropColor: string;
  prototypeUrl?: string;
  role: string;
  tools: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface ClientReview {
  id: string;
  brand: string;
  quote: string;
  outcome: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const WHATSAPP_NUMBER = '918668929159';
export const WHATSAPP_DISPLAY = '+91 86689 29159';
export const WHATSAPP_DEFAULT_URL =
  'https://wa.me/918668929159?text=Hi%20itsdesignsocial%2C%20I%20want%20to%20talk%20about%20a%20project';

export const CLIENT_PROJECTS: ClientProject[] = [
  {
    id: 'khoobbsurat',
    name: 'Khoobbsurat',
    domain: 'khoobbsurat.in',
    url: 'https://www.khoobbsurat.in',
    category: 'Storefronts',
    heroTitleLines: ['khoobbsurat'],
    tagline: 'beauty, but make it online',
    description:
      'A mobile-first beauty e-commerce storefront designed to showcase products clearly and drive direct WhatsApp enquiries.',
    deliverables: ['Web design', 'Brand identity', 'Mobile-first UI'],
    outcome: '+165% Instagram-to-WhatsApp enquiries in 90 days',
    themeBg: '#ffd9e8',
    themeText: '#4a0a2a',
    blobA: '#ff7eb6',
    blobB: '#ffb36b',
    tileBg: '#ffd9e8',
    tileText: '#1b0f3a',
  },
  {
    id: 'millennium',
    name: 'Millennium Fitness Club',
    domain: 'millenniumfitnessclub.co.in',
    url: 'https://www.millenniumfitnessclub.co.in',
    category: 'Local Brands',
    heroTitleLines: ['MILLENNIUM', 'FITNESS CLUB'],
    tagline: 'train loud. look sharp.',
    description:
      'A high-converting fitness club website engineered for fast mobile loading, membership discovery, and trial lead capture.',
    deliverables: ['Web design', 'Lead generation', 'Speed optimization'],
    outcome: '2.4x faster mobile load & 48 trial bookings per month',
    themeBg: '#16161d',
    themeText: '#ffffff',
    blobA: '#ff2e4d',
    blobB: '#7a1d2b',
    tileBg: '#16161d',
    tileText: '#ffffff',
  },
  {
    id: 'satyam',
    name: 'Satyam Jewelers',
    domain: 'satyamjewelers.shop',
    url: 'https://www.satyamjewelers.shop',
    category: 'Storefronts',
    heroTitleLines: ['Satyam', 'Jewelers'],
    tagline: 'shine goes digital',
    description:
      'An editorial jewellery catalogue website built to highlight bridal collections and convert online browsing into store enquiries.',
    deliverables: ['Web design', 'Product catalogue', 'Online storefront'],
    outcome: '120+ bridal & festive catalogue enquiries online',
    themeBg: '#fff3d1',
    themeText: '#3a2600',
    blobA: '#f3c24a',
    blobB: '#d99a1e',
    tileBg: '#f3c24a',
    tileText: '#1b0f3a',
  },
  {
    id: 'pahat',
    name: 'Pahat Coffee Roasters',
    domain: 'pahat-coffee-roasters.vercel.app',
    url: 'https://pahat-coffee-roasters.vercel.app/',
    category: 'Storefronts',
    heroTitleLines: ['Pahat', 'Coffee Roasters'],
    tagline: 'fresh roasted, freshly built',
    description:
      'A specialty coffee roastery website featuring roast profiles, brand storytelling, and smooth interactive scrolling.',
    deliverables: ['Web design', 'Brand storytelling', 'Interactive UI'],
    outcome: 'Direct bean orders up 85% in first quarter',
    themeBg: '#2b1a12',
    themeText: '#fff1e0',
    blobA: '#8a5230',
    blobB: '#c78a54',
    tileBg: '#8a5230',
    tileText: '#fff1e0',
  },
  {
    id: 'dreambig',
    name: 'Dream Big Fitness',
    domain: 'dreambigfitness.in',
    url: 'https://www.dreambigfitness.in/',
    category: 'Local Brands',
    heroTitleLines: ['DREAM BIG', 'FITNESS'],
    tagline: 'better results. better choices. a stronger you.',
    description:
      'A high-energy gym website for Sanaswadi’s 22,000 sq. ft. fitness centre featuring imported equipment, CrossFit, Zumba, Yoga, and a 2-Day Free Trial booking flow.',
    deliverables: ['Web design', 'Local SEO', 'Free trial booking'],
    outcome: 'Live 2-Day Free Trial booking & local search ready',
    themeBg: '#1c0f0c',
    themeText: '#ffffff',
    blobA: '#c84b18',
    blobB: '#26a9bd',
    tileBg: '#c84b18',
    tileText: '#ffffff',
  },
];

export const STUDIO_SERVICES: StudioService[] = [
  {
    id: 'software',
    index: '01.',
    title: 'Web Development & Apps',
    summary: 'Fast, SEO-ready websites, online stores, and custom web applications built to scale.',
    bgClass: 'bg-[#5ed4ff]',
    textClass: 'text-[#1b0f3a]',
    items: [
      'Custom business and portfolio websites',
      'Online stores, product catalogues and checkout flows',
      'Admin dashboards, portals and booking web apps',
      'WhatsApp integrations, lead forms and automation',
      'Hosting, technical SEO, fixes and ongoing support',
    ],
  },
  {
    id: 'uiux',
    index: '02.',
    title: 'UI/UX Design',
    summary: 'User-centred website and mobile app interfaces designed to make buying and booking effortless.',
    bgClass: 'bg-[#ff3d97]',
    textClass: 'text-white',
    items: [
      'Website UI and mobile application UI design',
      'Wireframes, user flows and information architecture',
      'Interactive Figma prototypes and UX audits',
      'Existing website redesigns and mobile-first layouts',
      'Brand colours, typography and scalable design systems',
    ],
  },
  {
    id: 'marketing',
    index: '03.',
    title: 'Digital & Performance Marketing',
    summary: 'Social media content and paid ad campaigns that reach local buyers and drive enquiries.',
    bgClass: 'bg-[#ffe45e]',
    textClass: 'text-[#1b0f3a]',
    items: [
      'Social media posts, festival creatives and content calendars',
      'Meta Ads (Facebook & Instagram) and Google Search Ads',
      'Google Business Profile optimization and local SEO',
      'Conversion copywriting and ad creative design',
      'Campaign monitoring and monthly performance reports',
    ],
  },
];

export const SERVICE_BUNDLES: ServiceBundle[] = [
  {
    id: 'uiux-design',
    index: '01.',
    name: 'UI/UX Design',
    objective: 'Improve the user experience of websites and applications.',
    highlights: [
      'Website UI & mobile application UI design',
      'Wireframing, user flows & information architecture',
      'Interactive prototypes, UX audits & website redesigns',
    ],
    note: 'Also available as white-label UI/UX support for developers and agencies.',
    serviceId: 'UI/UX Design',
  },
  {
    id: 'social-media',
    index: '02.',
    name: 'Digital Marketing & Social Media',
    objective: 'Build brand awareness and maintain a consistent social media presence.',
    highlights: [
      'Monthly tiers: Starter (8 posts), Growth (12 posts + captions) & Premium (15 posts + planning + management)',
      'Instagram & Facebook page setup, post designs, festival & product creatives',
      'Content planning, monthly calendar, captions, hashtags & management',
    ],
    note: 'Video production and reels editing are available as optional add-ons.',
    serviceId: 'Digital Marketing & Social Media',
  },
  {
    id: 'performance-marketing',
    index: '03.',
    name: 'Performance Marketing',
    objective: 'Help businesses reach potential customers through paid advertising.',
    highlights: [
      'Meta Ads (Facebook & Instagram) & Google Search Ads',
      'Lead generation & website traffic campaigns',
      'Audience research, ad creatives, monitoring & monthly performance reports',
    ],
    note: 'Client advertising budget is kept separate from our management fee.',
    serviceId: 'Performance Marketing',
  },
  {
    id: 'webapps-automation',
    index: '04.',
    name: 'Web Apps & Automation',
    objective: 'Digitize business operations and reduce manual work.',
    highlights: [
      'Admin dashboards, customer login portals & booking applications',
      'Product, inventory & order management + database integration & workflow automation',
      'Built for gyms, restaurants, jewellery shops, coaching & service teams',
    ],
    note: 'Every build is verified for authentication, database permissions, backups, data privacy & thorough testing before handover.',
    serviceId: 'Web Apps & Automation',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'ecofood',
    title: 'EcoFood',
    category: 'Mobile App',
    summary: 'A food ordering app with easy browsing, quick checkout and live order tracking.',
    actionLabel: 'Read case study',
    previewImage: '/assets/cases/ecofood-preview.jpg',
    fullImage: '/assets/cases/ecofood-full.jpg',
    backdropColor: '#bdf0cf',
    role: 'End-to-End Product UI/UX',
    tools: 'Figma · User Flows · Prototyping',
  },
  {
    slug: 'chefconnect',
    title: 'ChefConnect',
    category: 'Mobile App',
    summary: 'A private chef booking app with smart chef search, menus, and live time slots.',
    actionLabel: 'Read case study',
    previewImage: '/assets/cases/chefconnect-preview.jpg',
    fullImage: '/assets/cases/chefconnect-full.jpg',
    backdropColor: '#ffe0b8',
    prototypeUrl:
      'https://www.figma.com/proto/L9IhtA3ZF00MWgggqi63pi/samruddhi-10-to-1?node-id=1732-5965&p=f&viewport=-255%2C-73%2C0.08&t=HdD0Pi5M2KaE126C-1&scaling=scale-down&content-scaling=fixed&page-id=49%3A325',
    role: 'UX Research & Interactive Prototype',
    tools: 'Figma · Interactive Flows',
  },
  {
    slug: 'journeycraft',
    title: 'Journey Craft',
    category: 'Mobile App',
    summary: 'A travel planning app with smart itinerary search and real-time availability.',
    actionLabel: 'Read case study',
    previewImage: '/assets/cases/journeycraft-preview.jpg',
    fullImage: '/assets/cases/journeycraft-full.jpg',
    backdropColor: '#b9dcff',
    prototypeUrl:
      'https://www.figma.com/proto/L9IhtA3ZF00MWgggqi63pi/samruddhi-10-to-1?node-id=550-16700&p=f&viewport=717%2C729%2C0.05&t=x9XrVnZFg6zZX6xY-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=338%3A8517&page-id=16%3A73',
    role: 'Mobile UX & Visual Direction',
    tools: 'Figma · Clickable Prototype',
  },
  {
    slug: 'smartbites',
    title: 'SmartBites',
    category: 'Web & Design System',
    summary: 'Food delivery for web and mobile, built with a complete type, colour and grid system.',
    actionLabel: 'Read case study',
    previewImage: '/assets/cases/smartbites-preview.jpg',
    fullImage: '/assets/cases/smartbites-full.jpg',
    backdropColor: '#fff27a',
    role: 'Design System & Cross-Platform UI',
    tools: 'Figma · Tokens · Component Library',
  },
  {
    slug: 'smartbitesweb',
    title: 'SmartBites web design',
    category: 'Web & Design System',
    summary: 'The full responsive desktop website experience, designed from hero to footer.',
    actionLabel: 'View design',
    previewImage: '/assets/cases/smartbitesweb-preview.jpg',
    fullImage: '/assets/cases/smartbitesweb-full.jpg',
    backdropColor: '#fff27a',
    role: 'Desktop Web Art Direction',
    tools: 'Figma · Responsive Grid',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '1',
    title: 'Discovery',
    description: 'A quick WhatsApp chat or call about your brand, target audience, and business goals.',
  },
  {
    number: '2',
    title: 'UI/UX Design',
    description: 'We share interactive Figma screens and a custom visual system for your feedback.',
  },
  {
    number: '3',
    title: 'Development',
    description: 'We build responsive code, test on real mobile devices, and set up on-page SEO and WhatsApp.',
  },
  {
    number: '4',
    title: 'Launch & Growth',
    description: 'Your website goes live smoothly, backed by ongoing maintenance and marketing support.',
  },
];

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'rev-khoobbsurat',
    brand: 'Khoobbsurat',
    quote:
      'Before our site went live, customers kept asking for product photos in DMs one by one. Now they browse the whole range on their phone and message us ready to order.',
    outcome: '+165% WhatsApp enquiries',
  },
  {
    id: 'rev-millennium',
    brand: 'Millennium Fitness Club',
    quote:
      'They understood our gym energy immediately—bold, dark, and straight to the point. Walk-in trials jumped within the first month because people could see programs clearly.',
    outcome: '48 new trial signups/mo',
  },
  {
    id: 'rev-satyam',
    brand: 'Satyam Jewelers',
    quote:
      'We needed an online presence that felt warm and trustworthy for bridal families without looking generic. Every tweak on WhatsApp was turned around the same day.',
    outcome: '120+ bridal enquiries',
  },
];

export const STUDIO_FAQS: FaqItem[] = [
  {
    id: 'process',
    question: 'How does your custom website design and development process work?',
    answer:
      'We start with a quick WhatsApp discovery brief, design mobile-first screens in Figma for your review, and build a fast, SEO-ready website tested on real phones.',
  },
  {
    id: 'whatsapp',
    question: 'Can customers book appointments or order on WhatsApp from the website?',
    answer:
      'Yes. Every business website, catalogue, and storefront we build can route product enquiries, trial bookings, or order summaries directly into your business WhatsApp.',
  },
  {
    id: 'figma',
    question: 'Do we review Figma UI/UX designs before web development starts?',
    answer:
      'Always. Everything is designed in Figma first so you can click through screens, review copy and branding, and request revisions before development begins.',
  },
  {
    id: 'maintenance',
    question: 'Do you provide ongoing website maintenance and digital marketing support?',
    answer:
      'Yes. We handle domain setup, hosting, performance checks, content updates, social media management, and Meta or Google Search Ads after launch.',
  },
];

export type PopupMoment =
  | 'first-visit'
  | 'client-work'
  | 'case-studies'
  | 'ready-to-contact'
  | 'exit-intent';

export interface PopupMessage {
  id: string;
  moment: PopupMoment;
  momentLabel: string;
  headline: string;
  body: string;
  buttonLabel: string;
  accentBg: string;
  actionType: 'scroll-work' | 'scroll-services' | 'scroll-contact' | 'open-case' | 'whatsapp';
}

export const STUDIO_POPUPS: PopupMessage[] = [
  {
    id: 'popup-first-1',
    moment: 'first-visit',
    momentLabel: 'Welcome',
    headline: 'Good taste brought you here 👀',
    body: 'We build scroll-stopping websites, sharp UI/UX, and socials that make local brands unforgettable.',
    buttonLabel: 'Show me around',
    accentBg: 'bg-[var(--but)]',
    actionType: 'scroll-work',
  },
  {
    id: 'popup-first-2',
    moment: 'first-visit',
    momentLabel: 'Welcome',
    headline: 'Your brand deserves a glow-up ✨',
    body: 'No boring templates here. Just bold design, fast code, and marketing that lands.',
    buttonLabel: 'Explore our work',
    accentBg: 'bg-[var(--sky)]',
    actionType: 'scroll-work',
  },
  {
    id: 'popup-work-1',
    moment: 'client-work',
    momentLabel: 'Client work',
    headline: 'Like what you’re scrolling?',
    body: 'Every site here is live right now. Tap around and picture your brand next. 🚀',
    buttonLabel: 'Build mine next',
    accentBg: 'bg-[var(--pink)]',
    actionType: 'scroll-contact',
  },
  {
    id: 'popup-work-2',
    moment: 'client-work',
    momentLabel: 'Client work',
    headline: 'Big brand look, local roots ⚡',
    body: 'From gyms to coffee roasters, we give every business its own distinct voice.',
    buttonLabel: 'See packages',
    accentBg: 'bg-[var(--org)]',
    actionType: 'scroll-services',
  },
  {
    id: 'popup-uiux-1',
    moment: 'case-studies',
    momentLabel: 'UI/UX',
    headline: 'Yes, we sweat every pixel 🎨',
    body: 'Peek behind the Figma boards to see how messy ideas become clean screens.',
    buttonLabel: 'Open prototype',
    accentBg: 'bg-[var(--sky)]',
    actionType: 'open-case',
  },
  {
    id: 'popup-uiux-2',
    moment: 'case-studies',
    momentLabel: 'UI/UX',
    headline: 'Pretty screens that actually work',
    body: 'Good design is never just cute. It guides users straight to booking or buying. 💡',
    buttonLabel: 'Let’s design yours',
    accentBg: 'bg-[var(--but)]',
    actionType: 'scroll-contact',
  },
  {
    id: 'popup-contact',
    moment: 'ready-to-contact',
    momentLabel: 'Let’s talk',
    headline: 'Got a brief in mind? 💬',
    body: 'Tell us what you sell and who you serve. We reply super fast.',
    buttonLabel: 'Chat on WhatsApp',
    accentBg: 'bg-[#25d366]',
    actionType: 'whatsapp',
  },
  {
    id: 'popup-exit',
    moment: 'exit-intent',
    momentLabel: 'Before you go',
    headline: 'Wait, don’t ghost your website 👋',
    body: 'Save our link or ping us on WhatsApp whenever your brand is ready.',
    buttonLabel: 'Send a message',
    accentBg: 'bg-[var(--pink)]',
    actionType: 'scroll-contact',
  },
];

