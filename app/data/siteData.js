const contactEmail = 'nitinbarad.dev@gmail.com';

export const siteConfig = {
  brandFirst: 'Nitin',
  brandLast: 'Barad',
  brandFull: 'Nitin Barad',
  roleTitleLines: ['Creative', 'Web Designer', '& Developer'],
  heroIntro: "Hello — I'm",
  heroDescription:
    'I design and build modern, high-performing websites and custom web applications using React, Next.js, Angular, and WordPress.',
  email: contactEmail,
  faqEmail: contactEmail,
  phone: '+91 91061 61625',
  phoneHref: 'tel:+919106161625',
  location: 'Ahmedabad, India',
  instagramUrl: 'https://www.instagram.com/nitin_barad_369/',
  videoUrl: 'https://www.youtube.com/embed/-t-Um5td6Ic?autoplay=1',
  cvUrl: '#Contact-Section',
};

export const navLinks = [
  { label: 'Home', href: '/#Hero-Section', id: 'Hero-Section' },
  { label: 'About us', href: '/#About-Section', id: 'About-Section' },
  { label: 'Services', href: '/#Service-Section', id: 'Service-Section' },
  { label: 'Portfolio', href: '/#Work-Section', id: 'Work-Section' },
  { label: 'Blogs', href: '/#Blog-Section', id: 'Blog-Section' },
];

export const heroStats = [
  {
    id: '01',
    type: 'stars',
    title: '50+',
    subtitle: 'Projects Completed',
  },
  {
    id: '02',
    type: 'briefcase',
    title: '5+',
    subtitle: 'Years of Experience',
  },
  {
    id: '03',
    type: 'bolt',
    title: 'Full-Stack Expert',
    subtitle: 'React · Next · WP · Angular',
    smallTitle: true,
  },
];

export const topMarqueeItems = [
  'NEXT.JS',
  'REACT',
  'WORDPRESS',
  'ANGULAR',
  'CUSTOM WEB APPS',
  'UI / UX DESIGN',
  'RESPONSIVE',
];

export const skills = [
  { name: 'React & Next.js', percent: 96, className: 'one', icon: 'monitor' },
  { name: 'WordPress & CMS', percent: 95, className: 'two', icon: 'webflow' },
  { name: 'Angular & Custom Web Apps', percent: 90, className: 'three', icon: 'ai' },
  { name: 'UI / UX & Animations', percent: 94, className: 'four', icon: 'bolt' },
];

export const clientLogos = [
  { src: '/images/client-1.svg', alt: 'Cols' },
  { src: '/images/client-2.svg', alt: 'Olab' },
  { src: '/images/client-3.svg', alt: 'Flowin' },
  { src: '/images/client-4.svg', alt: 'Elio' },
  { src: '/images/client-5.svg', alt: 'Flowin' },
];

export const services = [
  {
    slug: 'custom-web-applications',
    number: '01',
    title: 'Custom Web Applications',
    tags: ['React', 'Next.js', 'Angular', 'Web Apps'],
    image: '/images/service-webapps.jpg',
    description:
      'I architect and develop fast, scalable custom web applications with React, Next.js, and Angular—delivering clean code, smooth state management, and reliable API integrations.',
    ctaLabel: 'Explore Web Apps',
    details: {
      intro:
        'I help startups, agencies, and growing businesses build custom web applications that solve real operational problems. From interactive SaaS dashboards in React and Next.js to structured enterprise portals in Angular, every build is engineered for speed and long-term maintainability.',
      sections: [
        {
          heading: 'React, Next.js & Angular Engineering',
          paragraphs: [
            'Modern web applications demand instant responsiveness, clean architecture, and seamless user flows. I build modular frontends and full-stack Next.js platforms backed by clean REST/GraphQL integrations.',
            'Whether launching an MVP, a customer portal, or an internal CRM/automation tool, I focus on clean TypeScript/JavaScript structure, security, and rock-solid performance.',
          ],
          bulletsTitle: 'What I can help with:',
          bullets: [
            'Next.js Full-Stack Platforms',
            'React Single-Page Apps',
            'Angular Enterprise Portals',
            'Custom CRM & Dashboards',
            'API & Third-Party Integrations',
            'GSAP & Motion Interactions',
          ],
        },
        {
          heading: 'My Approach',
          paragraphs: [
            'Every project begins by mapping your business workflows, defining clean data models, and shipping fast iterations you can test and scale confidently.',
          ],
        },
      ],
    },
  },
  {
    slug: 'wordpress-cms-development',
    number: '02',
    title: 'WordPress & CMS Development',
    tags: ['WordPress', 'WooCommerce', 'Custom Themes', 'Webflow'],
    image: '/images/service-wordpress.jpg',
    description:
      'I build bespoke WordPress websites, custom themes, WooCommerce stores, and CMS platforms that are easy for your team to manage, secure, and built to convert visitors.',
    ctaLabel: 'Explore WordPress',
    details: {
      intro:
        'I turn designs and business requirements into polished, high-converting WordPress and CMS websites that empower your team to update content effortlessly without touching code.',
      sections: [
        {
          heading: 'WordPress, WooCommerce & Headless CMS',
          paragraphs: [
            'From tailored corporate websites to high-performing WooCommerce storefronts and headless WordPress + Next.js setups, I avoid bloated page builders in favor of clean, fast, maintainable implementations.',
          ],
          bulletsTitle: 'What I can help with:',
          bullets: [
            'Custom WordPress Themes',
            'WooCommerce E-Commerce',
            'Headless WordPress + Next.js',
            'Plugin & API Integrations',
            'Webflow Development',
            'Easy Content Management',
          ],
        },
        {
          heading: 'My Approach',
          paragraphs: [
            'Every CMS build prioritizes clean editorial workflows, responsive fidelity across every screen, and technical SEO readiness from day one.',
          ],
        },
      ],
    },
  },
  {
    slug: 'ui-ux-design-branding',
    number: '03',
    title: 'UI / UX Design & Branding',
    tags: ['UI Design', 'UX Design', 'Wireframes', 'Branding'],
    image: '/images/service-uiux.jpg',
    description:
      'I design intuitive digital interfaces and cohesive brand visuals with thoughtful layouts, clear hierarchy, and user-focused prototypes that feel effortless to use.',
    ctaLabel: 'Explore UI/UX',
    details: {
      intro:
        'Good design should make information easy to understand and actions easy to take. I create user interfaces and visual brand systems that balance aesthetic clarity with everyday usability.',
      sections: [
        {
          heading: 'UI / UX Design & Creative Direction',
          paragraphs: [
            'From early wireframes and user flows to polished high-fidelity Figma prototypes and design systems, every screen is crafted to build trust and drive engagement.',
          ],
          bulletsTitle: 'What I can help with:',
          bullets: [
            'UI & UX Design',
            'Figma Design Systems',
            'Wireframing & Prototyping',
            'Brand Visual Identity',
            'Interactive User Flows',
            'Landing Page Design',
          ],
        },
        {
          heading: 'My Approach',
          paragraphs: [
            'I focus on visual hierarchy, typography, spacing, and micro-interactions so your website or web app feels intentional across desktop and mobile.',
          ],
        },
      ],
    },
  },
  {
    slug: 'website-optimization',
    number: '04',
    title: 'Website Optimization',
    tags: ['Speed', 'SEO', 'Core Web Vitals', 'Conversion'],
    image: '/images/service-optimization.jpg',
    description:
      'I refine React, Next.js, Angular, and WordPress websites for faster load speeds, stronger SEO, better accessibility, and smoother conversion journeys.',
    ctaLabel: 'Optimize Your Website',
    details: {
      intro:
        'I optimize websites and web applications for speed, SEO, and usability by eliminating performance bottlenecks and polishing responsive UX so every page loads quickly and converts effectively.',
      sections: [
        {
          heading: 'Website Optimization',
          paragraphs: [
            'A website should not only look sharp—it should load rapidly, rank cleanly, and perform reliably across every connection and device.',
          ],
          bulletsTitle: 'What I can help with:',
          bullets: [
            'Core Web Vitals Tuning',
            'WordPress Speed Optimization',
            'Next.js & React Performance',
            'Technical SEO Foundations',
            'Responsive & A11y Fixes',
            'Conversion Rate Improvements',
          ],
        },
        {
          heading: 'My Approach',
          paragraphs: [
            'Using real Core Web Vitals diagnostics, asset optimization, and clean code refactoring, I transform sluggish sites into fast, reliable experiences.',
          ],
        },
      ],
    },
  },
];

export const funFacts = [
  {
    icon: '/images/icon-heart.avif',
    count: '98%',
    title: 'Satisfied Clients',
    text: 'Clients love the results and keep coming back.',
  },
  {
    icon: '/images/icon-rocket.avif',
    count: '24+',
    title: 'Technologies Mastered',
    text: 'Across React, Next.js, Angular, WordPress, and UI/UX.',
  },
  {
    icon: '/images/icon-briefcase.avif',
    count: '320',
    title: 'Projects Completed',
    text: 'Successful websites and web apps delivered worldwide',
  },
  {
    icon: '/images/icon-trophy.avif',
    count: '4+',
    title: 'Awards & Recognition',
    text: 'Recognized for creativity, design and impact.',
  },
];

export const projectTabs = [
  'All Projects',
  'React & Next.js',
  'WordPress',
  'Angular & Apps',
  'UI/UX Design',
];

export const projects = [
  {
    slug: 'pulseflow-saas',
    title: 'PulseFlow SaaS',
    tagline: 'Real-Time Analytics & Team Operations Web App',
    serviceType: 'Custom Web Applications',
    industry: 'Next.js & React',
    year: '2026',
    categories: ['All Projects', 'React & Next.js', 'UI/UX Design'],
    image: '/images/project-pulseflow.jpg',
    liveUrl: 'https://nitinbarad.com',
    overview:
      'PulseFlow needed a high-speed SaaS analytics dashboard and workflow web app capable of rendering live telemetry without sluggish page transitions. Built with Next.js App Router and React, the platform brings revenue tracking, sprint deployments, and API health monitoring into one clean dark-mode workspace.',
    challenge:
      'Their previous dashboard relied on heavy client-side bundles and uncached polling queries, causing slow initial loads and visual lag when filtering thousands of sprint and API records.',
    approach:
      'I architected a modular React & Next.js frontend with server-rendered initial data, lightweight interactive chart components, role-scoped state management, and crisp obsidian UI hierarchy.',
    features: [
      'Next.js App Router with Server Components & streaming',
      'Interactive React real-time analytics & sprint boards',
      'Sub-20ms API latency monitoring widgets',
      'Modular dark-mode design system with accessible contrast',
      'Role-based workspace navigation & responsive layouts',
      '99 Core Web Vitals performance tuning',
    ],
    result:
      'Cut initial dashboard load time by 64% while giving engineering and product teams an intuitive, scalable React & Next.js platform ready for multi-tenant growth.',
  },
  {
    slug: 'velocart-commerce',
    title: 'VeloCart Commerce',
    tagline: 'Custom WordPress & WooCommerce Luxury Storefront',
    serviceType: 'WordPress & CMS Development',
    industry: 'WordPress & WooCommerce',
    year: '2026',
    categories: ['All Projects', 'WordPress', 'UI/UX Design'],
    image: '/images/project-velocart.jpg',
    liveUrl: 'https://nitinbarad.com',
    overview:
      'VeloCart wanted a bespoke WordPress and WooCommerce hardware storefront that looks like a custom-coded digital flagship while letting their marketing team update products, editorial blocks, and seasonal drops effortlessly.',
    challenge:
      'Generic WooCommerce page-builder templates slowed mobile checkout down to 4+ seconds and cluttered product discovery with inconsistent typography and heavy scripts.',
    approach:
      'I engineered a custom lightweight WordPress block theme paired with tailored WooCommerce templates, streamlined AJAX cart drawers, clean schema markup, and responsive product grids.',
    features: [
      'Bespoke WordPress theme with zero bloated page builders',
      'Custom WooCommerce product cards & quick Add-to-Cart flows',
      'Modular Gutenberg editorial sections for marketing teams',
      'Mobile-first one-page checkout UX',
      'Image compression, script deferral & technical SEO schema',
      'Secure plugin hygiene & easy admin workflows',
    ],
    result:
      'Delivered sub-second storefront browsing across desktop and mobile, boosting add-to-cart engagement while keeping WordPress administration clean and effortless.',
  },
  {
    slug: 'coregrid-portal',
    title: 'CoreGrid Portal',
    tagline: 'Enterprise Angular Client CRM & Automation Hub',
    serviceType: 'Custom Web Applications',
    industry: 'Angular Web App',
    year: '2026',
    categories: ['All Projects', 'Angular & Apps', 'React & Next.js'],
    image: '/images/project-coregrid.jpg',
    liveUrl: 'https://nitinbarad.com',
    overview:
      'CoreGrid required a structured, scalable Angular enterprise portal to manage 140+ B2B client accounts, SLA compliance tracking, and automated onboarding pipelines inside a unified internal web application.',
    challenge:
      'Operations teams were juggling spreadsheets and disconnected legacy tools, leading to manual errors and zero real-time visibility into client SLA metrics.',
    approach:
      'I built a typed Angular single-page application using modular feature libraries, reactive RxJS data streams, REST API integrations, and clear status-driven workflow views.',
    features: [
      'Typed Angular architecture with modular lazy-loaded routes',
      'Reactive Client Directory with instant search & tier filtering',
      'Automated SLA compliance & system health widgets',
      'REST API integration with audit-ready role permissions',
      'Clean workflow pipeline tracker for onboarding stages',
      'Keyboard-friendly enterprise data tables',
    ],
    result:
      'Replaced fragmented spreadsheets with a dependable Angular portal delivering 99.9% operational reliability and streamlined multi-team client workflows.',
  },
  {
    slug: 'apex-fintech',
    title: 'Apex FinTech Revamp',
    tagline: 'UI/UX System Redesign & Core Web Vitals Optimization',
    serviceType: 'UI / UX Design & Speed Optimization',
    industry: 'UI/UX & Speed',
    year: '2026',
    categories: ['All Projects', 'UI/UX Design', 'WordPress'],
    image: '/images/project-apex.jpg',
    liveUrl: 'https://nitinbarad.com',
    overview:
      'Apex Pay partnered with me to overhaul their digital flagship—combining a clean UI/UX design system across desktop, tablet, and mobile with rigorous Core Web Vitals and conversion optimization.',
    challenge:
      'High bounce rates on mobile and inconsistent visual components hurt user trust and kept Lighthouse performance scores below 60.',
    approach:
      'Starting from Figma wireframes and component tokens, I redesigned the key financial dashboards and landing flows, refactored blocking assets, and unified typography and motion.',
    features: [
      'End-to-end UI/UX redesign across desktop, tablet & mobile',
      'Figma component library with clear typographic hierarchy',
      'Core Web Vitals optimization (99/100 Performance score)',
      'Clean asset pipeline & layout-shift elimination',
      'High-contrast FinTech portfolio & transaction cards',
      'Conversion-focused CTAs and interactive controls',
    ],
    result:
      'Lifted Lighthouse performance to 99, stabilized responsive layouts across every device, and created a cohesive UI/UX system ready for continuous product launches.',
  },
];

export const approachSteps = [
  {
    number: '01',
    title: 'Discovery',
    text: 'We dive into your goals, audience and vision to uncover what drives your success forward.',
  },
  {
    number: '02',
    title: 'Design',
    text: 'We sketch ideas into vibrant concepts, prioritizing user needs and creative flair.',
  },
  {
    number: '03',
    title: 'Development',
    text: 'We build with React, Next.js, Angular, or WordPress—ensuring speed, security, and scalability.',
  },
  {
    number: '04',
    title: 'Launch',
    text: 'We test rigorously, launch seamlessly, and support your growth long after go-live.',
  },
];

export const loopWords = [
  'React',
  'Next.js',
  'WordPress',
  'Angular',
  'Custom Web Apps',
  'Responsive',
  'UI / UX',
];

export const testimonials = [
  {
    quote:
      'Nitin brought our vision to life with a clean, modern Next.js website. The attention to detail was impressive, and everything feels polished and fast.',
    name: 'Sophia Bennett',
    rolePrefix: 'Co-Founder,',
    company: 'Nevora',
    avatar: '/images/avatar-1.avif',
  },
  {
    quote:
      'Working with Nitin was a great experience. Our custom WordPress platform looks professional, performs smoothly, and is effortless for our team to manage.',
    name: 'Daniel Carter',
    rolePrefix: 'Founder,',
    company: 'Northlane',
    avatar: '/images/avatar-2.avif',
  },
  {
    quote:
      'Nitin understood our ideas right away and turned them into a responsive React web app. Communication was clear and the final result exceeded expectations.',
    name: 'Emma Wilson',
    rolePrefix: 'Creative Director,',
    company: 'Forma',
    avatar: '/images/avatar-3.avif',
  },
  {
    quote:
      'From the first concept to the final launch, Nitin handled our Angular web portal with great precision. The interface feels modern, refined, and fast.',
    name: 'James Mitchell',
    rolePrefix: 'Founder',
    company: 'Avenor',
    avatar: '/images/avatar-4.avif',
  },
  {
    quote:
      'We wanted a custom web application that felt premium without being complicated, and Nitin delivered exactly that with smooth interactions.',
    name: 'Olivia Harris',
    rolePrefix: 'Brand Manager,',
    company: 'Luma',
    avatar: '/images/avatar-5.avif',
  },
];

export const pricingPlans = [
  {
    name: 'Starter',
    subtitle: 'Perfect for: Personal & WordPress sites',
    price: '$99',
    period: '/One-time payment',
    icon: '/images/icon-box.avif',
    serviceOption: 'WordPress / WooCommerce Website',
    features: [
      'Up to 3 pages (WordPress / HTML)',
      'Responsive design',
      'Basic SEO setup',
      'Contact form integration',
      'Media & speed optimization',
      '7 days support',
    ],
  },
  {
    name: 'Professional',
    subtitle: 'Perfect for: Business & React / Next.js sites',
    price: '$299',
    period: '/One-time payment',
    icon: '/images/icon-diamond.avif',
    serviceOption: 'Custom Web App (React / Next.js)',
    features: [
      'Up to 7 pages (Next.js / WordPress)',
      'Responsive UI/UX design',
      'CMS / WooCommerce integration',
      'Advanced SEO setup',
      'Custom GSAP interactions',
      '14 days support',
    ],
  },
  {
    name: 'Premium',
    subtitle: 'Perfect for: Scalable Web Applications',
    price: '$499',
    period: '/One-time payment',
    icon: '/images/icon-crown.avif',
    serviceOption: 'Angular Application',
    features: [
      'Custom React / Next.js / Angular app',
      'Dynamic CMS & REST APIs',
      'Advanced SEO & analytics',
      'Custom auth & dashboards',
      'Third-party integrations',
      '30 days support',
    ],
  },
];

export const customPricingPlan = {
  badge: 'CUSTOM APPLICATION',
  name: 'Custom',
  subtitle: 'Tailored Full-Stack Web Apps, SaaS & Enterprise Systems',
  price: 'Custom',
  period: '/Based on project scope & architecture',
  icon: '/images/icon-rocket.avif',
  stackOptions: [
    'React / Next.js',
    'Angular Portal',
    'WordPress / Headless',
    'SaaS & Dashboards',
    'REST / GraphQL APIs',
    'Payment & Auth',
  ],
  timelineOptions: ['2–4 Weeks', '1–2 Months', 'Ongoing Retainer'],
  features: [
    'Bespoke React, Next.js or Angular architecture',
    'Custom WordPress, WooCommerce & Headless CMS',
    'Secure auth, RBAC roles & multi-tenant portals',
    'Database modeling, REST / GraphQL & webhooks',
    'Interactive admin dashboards & SaaS workflows',
    'Payment gateway, CRM & third-party integrations',
    'Tailored UI/UX design system & GSAP motion',
    'Core Web Vitals 99 tuning, CI/CD & deployment',
    'Dedicated technical scoping & weekly milestones',
    'Priority post-launch SLA & ongoing maintenance',
  ],
};

export const faqs = [
  {
    question: 'What technologies and services do you offer?',
    answer:
      'I build custom web applications, WordPress & WooCommerce websites, React & Next.js platforms, Angular portals, Webflow builds, UI/UX design, and speed optimization.',
  },
  {
    question: 'How does your design & development process work?',
    answer:
      'I start by understanding your goals and users, then move through architecture, wireframes, UI/UX design, clean frontend/backend development, and rigorous launch QA.',
  },
  {
    question: 'Do you build custom web apps in React, Next.js & Angular?',
    answer:
      'Yes. I build tailored single-page apps, SaaS dashboards, portals, and full-stack platforms using React, Next.js, Angular, and modern APIs.',
  },
  {
    question: 'Do you also develop custom WordPress websites?',
    answer:
      'Yes. I create custom WordPress themes, WooCommerce stores, and headless WordPress setups that load fast, rank well, and are simple for your team to edit.',
  },
  {
    question: 'How long does a website or web app project take?',
    answer:
      'Timelines depend on scope and complexity, but most business websites take 1–3 weeks and custom web applications are delivered in clear weekly milestones.',
  },
  {
    question: 'Can you improve or migrate an existing website?',
    answer:
      'Absolutely. I can redesign, speed-optimize, or migrate existing WordPress, React, Next.js, or Angular websites to improve UX, responsiveness, and Core Web Vitals.',
  },
];

export const blogs = [
  {
    slug: 'building-scalable-custom-web-apps-with-react-nextjs-and-angular',
    category: 'WEB APPS',
    title: 'Building Scalable Custom Web Apps with React, Next.js & Angular',
    excerpt:
      'How to choose the right frontend architecture, structure clean state flows, and ship fast SaaS dashboards and enterprise portals.',
    date: 'Sep 8, 2026',
    fullDate: 'September 8, 2026',
    image: '/images/blog-webapps.jpg',
    details: {
      leadHeading: 'Choosing the Right Architecture for Custom Web Apps',
      leadParagraph:
        'Whether building an interactive SaaS dashboard in React and Next.js or a structured enterprise portal in Angular, long-term maintainability begins with clean component boundaries and predictable data flow.',
      midHeading: 'Performance & State Discipline from Day One',
      midParagraph:
        'Modern web applications slow down when client state, API caching, and UI rendering are tightly tangled. Separating server-fetched views, modular API hooks, and lightweight client components keeps every interaction instantaneous as features grow.',
      quote:
        'Clean engineering and intentional UI/UX design work together—when your React, Next.js, or Angular architecture is solid, new features ship faster and scale effortlessly.',
      bullets: [
        'Use Next.js App Router & Server Components for fast SEO and initial payloads',
        'Structure React and Angular modules by domain feature instead of deep nesting',
        'Keep API contracts typed and predictable across frontend & backend layers',
        'Measure real bundle sizes and render times before shipping animations',
      ],
      closingParagraph:
        'Choosing the right framework is only half the win—combining clean code discipline with thoughtful UX turns any custom web application into a dependable business asset.',
    },
  },
  {
    slug: 'custom-wordpress-and-woocommerce-development-without-the-bloat',
    category: 'WORDPRESS',
    title: 'Custom WordPress & WooCommerce Builds Without the Bloat',
    excerpt:
      'Why bespoke WordPress themes, lean block workflows, and clean WooCommerce setups outperform heavy page builders for speed and SEO.',
    date: 'Sep 8, 2026',
    fullDate: 'September 8, 2026',
    image: '/images/blog-wordpress.jpg',
    details: {
      leadHeading: 'Why Lean Custom WordPress Themes Outperform Heavy Builders',
      leadParagraph:
        'Many businesses associate WordPress with slow page loads only because bloated multi-purpose themes bundle dozens of unused scripts and stylesheets on every page. A bespoke block theme flips that equation completely.',
      midHeading: 'Streamlined WooCommerce & Headless Options',
      midParagraph:
        'By building clean native blocks, minimal asset loading, and focused WooCommerce checkout flows—or pairing headless WordPress with Next.js—teams enjoy effortless content editing without sacrificing speed or rankings.',
      quote:
        'Your CMS should empower your marketing team to publish in minutes without paying a speed or conversion penalty on every visit.',
      bullets: [
        'Replace multi-purpose builder bloat with clean custom WordPress themes',
        'Optimize WooCommerce product queries, cart fragments & mobile checkout',
        'Leverage headless WordPress + Next.js when ultra-fast global edge delivery matters',
        'Keep plugin footprints lean, audited, and effortless to maintain',
      ],
      closingParagraph:
        'Done cleanly, WordPress and WooCommerce deliver enterprise-grade editing freedom alongside crisp modern design and sub-second page transitions.',
    },
  },
  {
    slug: 'ui-ux-design-and-core-web-vitals-that-boost-conversions',
    category: 'UI/UX & SPEED',
    title: 'UI/UX Design & Core Web Vitals That Double Conversion Rates',
    excerpt:
      'Practical visual hierarchy, GSAP motion balance, and Core Web Vitals optimization habits that keep visitors engaged and converting.',
    date: 'Sep 8, 2026',
    fullDate: 'September 8, 2026',
    image: '/images/blog-uiux-speed.jpg',
    details: {
      leadHeading: 'Where Intentional UI/UX Meets Measurable Speed',
      leadParagraph:
        'Visitors judge credibility within seconds of landing on your website. Strong dark-mode contrast, scannable typography, and clear visual hierarchy only convert when pages load instantaneously on real mobile connections.',
      midHeading: 'Tuning LCP, CLS & Smooth Motion Together',
      midParagraph:
        'Premium animations with GSAP and Lenis should feel silky without blocking paint times or shifting layout geometry. Optimizing image aspect ratios, preloading key fonts, and GPU-friendly transforms gives you both studio polish and a 99 Performance score.',
      quote:
        'Design grabs attention, usability earns trust, and speed turns visitors into customers across desktop and mobile.',
      bullets: [
        'Lock explicit aspect ratios on media containers to eliminate Cumulative Layout Shift',
        'Prioritize crisp contrast, spacing rhythm, and frictionless CTAs above the fold',
        'Defer non-critical scripts while keeping GPU-composited GSAP motion smooth',
        'Audit real Core Web Vitals across React, Next.js, Angular, and WordPress builds',
      ],
      closingParagraph:
        'Uniting clean UI/UX design systems with technical speed optimization creates digital experiences that look memorable and perform reliably for years.',
    },
  },
];
