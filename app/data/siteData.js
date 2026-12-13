export const siteConfig = {
  brandFirst: 'Nitin',
  brandLast: 'Barad',
  brandFull: 'Nitin Barad',
  roleTitleLines: ['Creative', 'Web Designer', '& Developer'],
  heroIntro: "Hello — I'm",
  heroDescription:
    'I design modern, high-performing websites that combine clean aesthetics, and seamless development.',
  email: 'infomail@mail.com',
  faqEmail: 'hello@nitinbarad.com',
  phone: '+1800 698 6984',
  phoneHref: 'tel:+18006986984',
  location: '92 Bowery St, New York',
  instagramUrl: 'https://instagram.com/',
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
    title: '8+',
    subtitle: 'Years of Experience',
  },
  {
    id: '03',
    type: 'bolt',
    title: 'Webflow Expert',
    subtitle: 'Built to perform',
    smallTitle: true,
  },
];

export const topMarqueeItems = [
  'INTERACTIONS',
  'GSAP',
  'RESPONSIVE',
  'Webflow',
  'BRANDING',
  'DEVELOPMENT',
];

export const skills = [
  { name: 'UI / UX Design', percent: 95, className: 'one', icon: 'monitor' },
  { name: 'Tools & Integration', percent: 82, className: 'two', icon: 'ai' },
  { name: 'Webflow Developement', percent: 98, className: 'three', icon: 'webflow' },
  { name: 'Animation & Interactions', percent: 89, className: 'four', icon: 'bolt' },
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
    slug: 'branding-creative-direction',
    number: '01',
    title: 'Branding & Creative Direction',
    tags: ['Branding', 'Strategy', 'Identity', 'Direction'],
    image: '/images/service-branding.jpg',
    description:
      'I design modern, user-focused websites with clean layouts, thoughtful typography, and intuitive navigation that communicate your brand and engage your audience from the very first interaction.',
    ctaLabel: 'Explore Branding',
    details: {
      intro:
        'I help businesses, startups, and personal brands build modern digital experiences that look professional, communicate clearly, and perform smoothly across every device. From visual direction and interface design to Webflow development and website optimization, I combine design and development to create websites that are both visually engaging and easy to use.',
      sections: [
        {
          heading: 'Branding & Creative Direction',
          paragraphs: [
            'A strong website starts with a clear visual identity. I develop thoughtful creative directions that bring together typography, color, layout, imagery, and visual details to create a consistent brand experience.',
            "Whether you're starting from scratch or refining an existing identity, I focus on creating a visual system that feels distinctive, professional, and aligned with your goals.",
          ],
          bulletsTitle: 'What I can help with:',
          bullets: [
            'Brand Direction',
            'Visual Identity',
            'Creative Strategy',
            'Typography & Color',
            'Art Direction',
            'Digital Branding',
          ],
        },
        {
          heading: 'My Approach',
          paragraphs: [
            'Every project is different, but my process stays focused on the same fundamentals: understand the goal, create a clear direction, build with purpose, and refine every detail.',
            'I combine strategic thinking with hands-on design and development to create websites that are not only visually strong but also practical, responsive, and ready to grow.',
          ],
        },
      ],
    },
  },
  {
    slug: 'webflow-development',
    number: '02',
    title: 'Webflow Development',
    tags: ['Frontend', 'HTML', 'JavaScript', 'Website'],
    image: '/images/service-dev.jpg',
    description:
      'I turn polished designs into fast, responsive Webflow websites with clean structure, smooth interactions, and a seamless experience across every device and screen size.',
    ctaLabel: 'Explore Webflow',
    details: {
      intro:
        'I turn designs and ideas into responsive, polished websites built with clean structure and maintainable interactions. Every section is carefully developed to provide a smooth experience across desktop, tablet, and mobile devices.',
      sections: [
        {
          heading: 'Webflow Development',
          paragraphs: [
            'From a simple portfolio to a complete business website, I build with performance, responsiveness, accessibility, and scalability in mind.',
            'Clean class naming, modular components, and smooth GSAP & Lenis interactions ensure your website remains fast and effortless to maintain.',
          ],
          bulletsTitle: 'What I can help with:',
          bullets: [
            'Figma to Webflow',
            'Responsive Development',
            'CMS Development',
            'Custom Interactions',
            'HTML, CSS & JavaScript',
            'Webflow Animations',
          ],
        },
        {
          heading: 'My Approach',
          paragraphs: [
            'Every build starts with clean semantic architecture, responsive grid planning, and motion choreography that elevates storytelling without hurting load speed.',
          ],
        },
      ],
    },
  },
  {
    slug: 'ui-ux-design',
    number: '03',
    title: 'UI / UX Design',
    tags: ['UI Design', 'UX Design', 'Wireframes', 'Prototypes'],
    image: '/images/service-uiux.jpg',
    description:
      'I design intuitive digital experiences with thoughtful layouts, clear visual hierarchy, and user-focused interfaces that are easy to understand and enjoyable to use for everyone.',
    ctaLabel: 'Explore UI/UX',
    details: {
      intro:
        'Good design should make information easy to understand and actions easy to take. I create user interfaces that balance visual appeal with usability, helping visitors navigate your website naturally and confidently.',
      sections: [
        {
          heading: 'UI / UX Design',
          paragraphs: [
            'From early wireframes to polished high-fidelity interfaces, the design process focuses on creating clear layouts and meaningful user experiences.',
          ],
          bulletsTitle: 'What I can help with:',
          bullets: [
            'UI Design',
            'UX Design',
            'Wireframing',
            'Prototyping',
            'User Flows',
            'Design Systems',
          ],
        },
        {
          heading: 'My Approach',
          paragraphs: [
            'I focus on hierarchy, spacing, typography, and micro-interactions so every screen feels effortless and intentional.',
          ],
        },
      ],
    },
  },
  {
    slug: 'website-optimization',
    number: '04',
    title: 'Website Optimization',
    tags: ['Speed', 'SEO', 'Performance', 'Conversion'],
    image: '/images/service-optimization.jpg',
    description:
      'I refine websites for better speed, responsiveness, accessibility, and overall performance—helping every page load faster, work more effectively, and deliver a smoother user experience.',
    ctaLabel: 'Optimize Your Website',
    details: {
      intro:
        'I optimize websites for speed, SEO, and usability by refining performance, structure, and accessibility so every page loads quickly and converts visitors effectively.',
      sections: [
        {
          heading: 'Website Optimization',
          paragraphs: [
            'A website should not only look good, it should also load quickly, work reliably, and provide a frictionless experience. I identify unnecessary friction and technical bottlenecks, then make practical improvements without compromising design.',
          ],
          bulletsTitle: 'What I can help with:',
          bullets: [
            'Performance Optimization',
            'Responsive Improvements',
            'SEO Foundations',
            'Conversion Optimization',
            'Image Optimization',
            'Technical Cleanup',
          ],
        },
        {
          heading: 'My Approach',
          paragraphs: [
            'Using Core Web Vitals diagnostics, asset compression, semantic HTML audits, and responsive polish, I help existing sites feel brand new.',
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
    title: 'Years of Experience',
    text: 'hands-on experience across design, and development.',
  },
  {
    icon: '/images/icon-briefcase.avif',
    count: '320',
    title: 'Projects Completed',
    text: 'Successful websites delivered worldwide',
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
  'Web Designing',
  'Web Developement',
  'UI/UX DESIGN',
  'Branding',
];

export const projects = [
  {
    slug: 'fit-fuel',
    title: 'Fit Fuel',
    tagline: 'Stronger Body. Stronger You.',
    industry: 'Web Design',
    year: '2026',
    categories: ['All Projects', 'Branding'],
    image: '/images/project-fitfuel.jpg',
    liveUrl: 'https://nitinbarad.com',
  },
  {
    slug: 'milo-photography',
    title: 'Milo Photography',
    tagline: 'Photography That Tells Stories.',
    industry: 'Branding',
    year: '2026',
    categories: ['All Projects', 'Web Developement', 'UI/UX DESIGN'],
    image: '/images/project-milo.jpg',
    liveUrl: 'https://nitinbarad.com',
  },
  {
    slug: 'lune-studio',
    title: 'Lune Studio',
    tagline: 'Timeless Pieces Made for You.',
    industry: 'UI/UX Design',
    year: '2026',
    categories: ['All Projects', 'Web Designing', 'UI/UX DESIGN'],
    image: '/images/project-lune.avif',
    liveUrl: 'https://nitinbarad.com',
  },
  {
    slug: 'nexora-agency',
    title: 'Nexora Agency',
    tagline: 'Digital Innovation That Delivers.',
    industry: 'Development',
    year: '2026',
    categories: ['All Projects', 'Web Designing', 'Web Developement'],
    image: '/images/project-nexora.jpg',
    liveUrl: 'https://nitinbarad.com',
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
    text: 'We code with precision, ensuring speed, security, and scalability at every step.',
  },
  {
    number: '04',
    title: 'Launch',
    text: 'We test rigorously, launch seamlessly, and support your growth long after go-live.',
  },
];

export const loopWords = [
  'HTML, CSS',
  'Responsive',
  'Coding',
  'branding',
  'development',
  'Identity',
  'smooth',
];

export const testimonials = [
  {
    quote:
      'Nitin brought our vision to life with a clean, modern website. The attention to detail was impressive, and everything feels polished and easy to navigate.',
    name: 'Sophia Bennett',
    rolePrefix: 'Co-Founder,',
    company: 'Nevora',
    avatar: '/images/avatar-1.avif',
  },
  {
    quote:
      'Working with Nitin was a great experience. The website looks professional, performs smoothly, and perfectly captures the style we wanted for our brand.',
    name: 'Daniel Carter',
    rolePrefix: 'Founder,',
    company: 'Northlane',
    avatar: '/images/avatar-2.avif',
  },
  {
    quote:
      'Nitin understood our ideas right away and turned them into a beautiful website. The process was smooth, communication was clear, and the final result exceeded our expectations.',
    name: 'Emma Wilson',
    rolePrefix: 'Creative Director,',
    company: 'Forma',
    avatar: '/images/avatar-3.avif',
  },
  {
    quote:
      'From the first concept to the final launch, Nitin handled everything with great attention to detail. The website feels modern, refined, and built around our brand.',
    name: 'James Mitchell',
    rolePrefix: 'Founder',
    company: 'Avenor',
    avatar: '/images/avatar-4.avif',
  },
  {
    quote:
      'We wanted a website that felt premium without being complicated, and Nitin delivered exactly that. Great design, smooth interactions, and a very professional result.',
    name: 'Olivia Harris',
    rolePrefix: 'Brand Manager,',
    company: 'Luma',
    avatar: '/images/avatar-5.avif',
  },
];

export const pricingPlans = [
  {
    name: 'Starter',
    subtitle: 'Perfect for: Personal projects',
    price: '$99',
    period: '/One-time payment',
    icon: '/images/icon-box.avif',
    features: [
      'Up to 3 pages',
      'Responsive design',
      'Basic SEO setup',
      'Contact form',
      'Media integration',
      '7 days support',
    ],
  },
  {
    name: 'Professional',
    subtitle: 'Perfect for: Professional websites',
    price: '$299',
    period: '/One-time payment',
    icon: '/images/icon-diamond.avif',
    features: [
      'Up to 7 pages',
      'Responsive design',
      'CMS integration',
      'Advanced SEO setup',
      'Custom interactions',
      '14 days support',
    ],
  },
  {
    name: 'Premium',
    subtitle: 'Perfect for: Complex websites',
    price: '$499',
    period: '/One-time payment',
    icon: '/images/icon-crown.avif',
    features: [
      'Up to 15 pages',
      'CMS & dynamic content',
      'Advanced SEO & analytics',
      'Custom interactions',
      'Third-party integrations',
      '30 days support',
    ],
  },
];

export const faqs = [
  {
    question: 'What services do you offer?',
    answer:
      'I specialize in branding, creative direction, UI/UX design, Webflow development, and website optimization to create polished digital experiences.',
  },
  {
    question: 'How does your design process work?',
    answer:
      'I start by understanding your goals and audience, then move through strategy, wireframes, design, development, and final refinements.',
  },
  {
    question: 'Do you design websites from scratch?',
    answer:
      'Yes. I create custom website designs tailored to your brand, goals, content, and target audience rather than relying on generic templates.',
  },
  {
    question: 'Do you develop websites in Webflow?',
    answer:
      'Yes. I turn approved designs into responsive Webflow websites with clean structure, smooth interactions, and easy-to-manage content.',
  },
  {
    question: 'How long does a website project take?',
    answer:
      'Project timelines depend on the scope and complexity, but most projects are completed within a few weeks from initial concept to launch.',
  },
  {
    question: 'Can you improve an existing website?',
    answer:
      'Absolutely. I can redesign, optimize, and refine existing websites to improve their visual quality, usability, responsiveness, performance, and overall user experience.',
  },
];

export const blogs = [
  {
    slug: 'designing-interfaces-that-users-love-to-interact-with',
    category: 'UI/UX DESIGN',
    title: 'Designing Interfaces That Users Love to Interact With',
    excerpt:
      'Practical tips for creating intuitive, engaging interfaces that deliver real user satisfaction and business results.',
    date: 'Sep 8, 2026',
    fullDate: 'September 8, 2026',
    image: '/images/blog-1.avif',
  },
  {
    slug: 'clean-code-better-sites-best-practices-that-scale',
    category: 'WEB DEVELOPMENT',
    title: 'Clean Code, Better Sites: Best Practices That Scale',
    excerpt:
      'How writing clean, maintainable code leads to faster development, fewer bugs, and scalable Webflow projects.',
    date: 'Sep 8, 2026',
    fullDate: 'September 8, 2026',
    image: '/images/blog-2.avif',
  },
  {
    slug: 'how-to-grow-a-freelance-business-that-lasts',
    category: 'BUSINESS',
    title: 'How to Grow a Freelance Business That Lasts',
    excerpt:
      'Simple strategies for building a sustainable freelance business, attracting ideal clients, and increasing your impact.',
    date: 'Sep 8, 2026',
    fullDate: 'September 8, 2026',
    image: '/images/blog-3.avif',
  },
];
