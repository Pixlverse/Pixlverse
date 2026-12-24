// Central content + config for Pixlverse.
// Keep marketing copy and structured data in one place so pages stay in sync.
// Copy source: "Website Content, Version 2" (updated-content.docx).

export const SITE = {
  name: "Pixlverse",
  legalName: "Pixlverse",
  tagline: "Digital Product Studio",
  url: "https://www.pixlverse.in",
  email: "explore.pixlverse@gmail.com",
  /* `phone` is how the number is shown; `phoneE164` feeds tel: links, the
     WhatsApp chat link and the schema */
  phone: "+91 80784 94239",
  phoneE164: "+918078494239",
  whatsapp: "https://wa.me/918078494239",
  instagram: "https://www.instagram.com/explore.pixlverse/",
  region: "Kerala",
  country: "India",
  // Schema.org-friendly names
  areasServed: [
    "India",
    "United Kingdom",
    "Qatar",
    "United Arab Emirates",
    "Sweden",
  ],
  // Human-readable list used in body copy
  countries: "India, the UK, Qatar, the UAE and Sweden",
  countryCount: "5",
  projectCount: "25+",
  founded: "2023",
  responseTime: "24 hours",
  defaultOgImage: "https://www.pixlverse.in/images/og/home.jpg",
  /* square, light-background mark — what Google wants for Organization.logo */
  organizationLogo: "https://www.pixlverse.in/images/pixlverse-logo-white-bg.png",
};

export const NAV_LINKS = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Projects", path: "/projects" },
  { label: "Contact", path: "/contact" },
];

/**
 * SERVICES
 * `card`  — short copy for the Home services grid.
 * `blurb` — the longer intro used on the Services page.
 * `heading` / `slug` — the Services page H2 and its jump-link anchor.
 * `titleTop` / `titleBottom` — the two-tone title on the Home cards.
 */
export const SERVICES = [
  {
    icon: "idea",
    slug: "idea-to-product",
    title: "Idea to Product",
    titleTop: "Idea",
    titleBottom: "to Product",
    heading: "From a Rough Idea to a Product People Use",
    card:
      "Bring us a sentence or a sketch. We shape it into a clear plan, a prototype you can click and a first version you can launch.",
    blurb:
      "You don't need a specification to start. We help you work out who it's for and what it has to do first, then design, build and launch it with you, one clear step at a time.",
    points: [
      "Working sessions to shape the idea and its first goal",
      "A clickable prototype to test with real people",
      "A first version (MVP) with only what matters",
      "New releases guided by what your users tell you",
    ],
    bestFor:
      "Founders with a new idea, and businesses ready to turn a manual process into a product.",
  },
  {
    icon: "design",
    slug: "website-design",
    title: "Website Design",
    titleTop: "Website",
    titleBottom: "Design",
    heading: "Website Design That Turns Visitors Into Customers",
    card:
      "Clean, modern layouts designed around your customers, so visitors understand what you do in seconds and know exactly what to do next.",
    blurb:
      "People decide in seconds whether to trust a business online. We design clean, modern, mobile-first layouts that tell your brand story clearly and guide visitors toward one action: contacting you.",
    points: [
      "Custom UI/UX wireframes planned around your customers",
      "Responsive, mobile-first layouts for every screen size",
      "Brand colour and typography systems for a consistent look",
      "Figma mockups on request, so you approve the design before we build",
    ],
    bestFor:
      "New businesses, rebrands and anyone whose site doesn't reflect the quality of their work.",
  },
  {
    icon: "code",
    slug: "web-development",
    title: "Web Development",
    titleTop: "Web",
    titleBottom: "Development",
    heading: "Fast, Secure Web Development for Growing Businesses",
    card:
      "Fast, secure, mobile-friendly websites and online stores, built with clean code and ready to grow with you.",
    blurb:
      "Speed and reliability directly affect both Google rankings and sales. We build with clean, efficient code, from simple business sites to full online stores.",
    points: [
      "Business websites, content sites and online stores",
      "Optimised code and lazy loading for faster pages",
      "Tested across all major browsers and devices",
      "APIs and third-party integrations (payments, forms, booking, CRM)",
    ],
    bestFor:
      "Business websites, online stores and sites that need to connect with other tools.",
  },
  {
    icon: "webapp",
    slug: "web-apps",
    title: "Web Apps & Software",
    titleTop: "Web Apps",
    titleBottom: "& Software",
    heading: "Web Apps and Software Built Around How You Work",
    card:
      "Dashboards, customer portals, booking systems and SaaS products that replace spreadsheets and repeated work.",
    blurb:
      "When a website isn't enough, we build the system behind it. Everyone signs in to one place and sees exactly what they need, on any device with a browser.",
    points: [
      "Dashboards and admin panels",
      "Customer portals and booking systems",
      "SaaS products with accounts and payments",
      "Automation that connects the tools you already use",
    ],
    bestFor:
      "Teams that have outgrown spreadsheets, and founders building a software product.",
  },
  {
    icon: "mobile",
    slug: "mobile-apps",
    title: "Mobile Apps",
    titleTop: "Mobile",
    titleBottom: "Apps",
    heading: "Mobile Apps Your Customers Keep Coming Back To",
    card:
      "iPhone and Android apps that feel quick and natural, designed, built and launched by one team.",
    blurb:
      "An app earns its place on someone's phone by being quick, clear and useful. We design and build for iPhone and Android, along with everything that runs behind the screen.",
    points: [
      "Design for iPhone and Android",
      "Sign-in, payments and notifications",
      "The server and admin panel behind the app",
      "Help with App Store and Google Play launch",
    ],
    bestFor:
      "Businesses with regular customers, and ideas that belong in someone's pocket.",
  },
  {
    icon: "seo",
    slug: "seo-optimization",
    title: "SEO Optimization",
    titleTop: "SEO",
    titleBottom: "Optimization",
    heading: "SEO Services to Help Your Business Get Found on Google",
    card:
      "Technical SEO, clean code and speed tuning built in from day one, so the right customers can find you on Google.",
    blurb:
      "Great design means little if nobody finds it. We build technical SEO into every public page and help local businesses show up when nearby customers search.",
    points: [
      "Technical and on-page SEO",
      "Structured data and XML sitemaps",
      "Core Web Vitals and page-speed tuning",
      "Local search optimisation for the areas you serve",
    ],
    bestFor:
      "Businesses that want more enquiries from search rather than relying on referrals or ads alone.",
  },
  {
    icon: "tools",
    slug: "maintenance-support",
    title: "Maintenance & Support",
    titleTop: "Maintenance",
    titleBottom: "& Support",
    heading: "Maintenance and Support After Launch",
    card:
      "Backups, updates, security checks and quick fixes. Your website or app stays fast and safe while you run your business.",
    blurb:
      "Websites and apps need care: updates, backups and protection. We keep yours secure, fast and current, so you never need to worry about it.",
    points: [
      "Regular backups",
      "Security and uptime monitoring",
      "Performance audits",
      "Bug fixes and content updates",
    ],
    bestFor:
      "Anyone who'd rather run their business than manage their website or app.",
  },
  {
    icon: "revamp",
    slug: "website-revamps",
    title: "Website Revamps",
    titleTop: "Website",
    titleBottom: "Revamps",
    heading: "Website Redesign: Upgrade Your Look Without Starting Over",
    card:
      "Is your site slow, dated or not bringing in enquiries? We audit it, redesign it and rebuild it into a site that performs.",
    blurb:
      "If your website is slow, outdated or not generating leads, we'll find out why. We audit what exists, keep what's working and rebuild the rest into something modern that converts.",
    points: [
      "Visual and functional audit",
      "Redesigned UI/UX",
      "Content optimisation for search and clarity",
      "Rebranding support",
    ],
    bestFor:
      "Businesses whose website is 3+ years old, isn't mobile-friendly or has stopped bringing in enquiries.",
  },
  {
    icon: "hosting",
    slug: "domain-hosting",
    title: "Domain & Hosting",
    titleTop: "Domain",
    titleBottom: "& Hosting",
    heading: "Domain and Hosting Setup, Handled for You",
    card:
      "We set up your domain, DNS, hosting and SSL, so you launch smoothly without wrestling with tech.",
    blurb:
      "We take the technical setup off your plate so you can launch with confidence.",
    points: [
      "Domain registration help",
      "DNS and CNAME configuration",
      "Hosting setup and deployment",
      "SSL certificate installation (the padlock that builds trust)",
    ],
    bestFor: "First-time website owners and anyone migrating from another host.",
  },
];

/**
 * PROJECTS
 * `featured` — shown in the Home page "Websites We've Built" grid.
 * `result`   — one-line outcome. Awaiting client input, so it renders only
 *              when a string is supplied (see Section 9 of the content doc).
 * `image` / `url` may be null; cards fall back to a monogram tile and drop
 *              the "Visit live site" link.
 */
export const PROJECTS = [
  {
    name: "Hiwaga Makers",
    url: "https://hiwagamakers.com/",
    image: "/images/hiwaga-makers.webp",
    category: "Advertising",
    location: "India",
    blurb:
      "A full-service advertising and marketing agency that grew from video production and storytelling into a strategic creative partner. We built a website that reflects that story and helps them win brands through strategy, content and campaigns. We are also the web partner for their clients.",
    result: null,
    featured: false,
  },
  {
    name: "Between Global",
    url: "https://betweenglobal.com/",
    image: "/images/between-global.webp",
    category: "Business growth",
    location: "India",
    blurb:
      "A website for a founder-led collective of independent specialists in branding, consulting, marketing and SEO. Visitors can see who would work on their business and build their own team around a brief.",
    result: null,
    featured: false,
  },
  {
    name: "Nearbymart",
    url: "https://www.thenearbymart.com/",
    image: "/images/nearbymart.webp",
    category: "E-commerce",
    location: "India",
    blurb:
      "An online storefront for Nearbymart Hypermarket, bringing quality products and everyday convenience to the neighbourhood at prices customers love.",
    result: null,
    featured: false,
  },
  {
    name: "Mio Pizzeria",
    url: "https://mio-pizzeria.com/",
    image: "/images/mio-pizzeria.webp",
    partner: "Hiwaga Makers",
    category: "Restaurant",
    location: "Qatar",
    blurb:
      "A website for Mio Pizzeria in Qatar, giving the restaurant a polished online home that reflects its brand and makes it easy for customers to find and choose it. Built in collaboration with Hiwaga Makers.",
    result: null,
    featured: true,
  },
  {
    name: "Ananthu Vasudev",
    url: "https://ananthu.in/",
    image: "/images/ananthu-vasudev.webp",
    category: "Personal brand",
    location: "India",
    blurb:
      "A personal website for marketing consultant Ananthu Vasudev, bringing his services, approach, clients and writing together around one line: ideas, made clear.",
    result: null,
    featured: false,
  },
  {
    name: "Alisha Tours & Travels",
    url: "https://alishatravels.in/",
    image: "/images/alishatravels.webp",
    partner: "Hiwaga Makers",
    category: "Travel",
    location: "India",
    blurb:
      "Alisha Tours & Travels creates personalised travel experiences with over a decade of expertise, offering customised leisure, corporate and MICE journeys with seamless planning and exceptional service worldwide.",
    result: null,
    featured: true,
  },
  {
    name: "AJ Homes & Lettings Ltd",
    url: "https://www.ajhomeslettings.co.uk/",
    image: "/images/aj-homes-lettings-ltd.webp",
    category: "Real Estate",
    location: "UK",
    blurb:
      "A website for one of Birmingham's leading property agencies, showcasing their lettings and sales services and property listings clearly for tenants, landlords and buyers.",
    result: null,
    featured: true,
  },
  {
    name: "Komath & Associates",
    url: "https://komathassociates.in/",
    image: "/images/komath-associates.webp",
    category: "Legal",
    location: "India",
    blurb:
      "A professional website for a respected law firm with nearly two decades of experience, built to communicate trust and make it easy for clients to get in touch.",
    result: null,
    featured: false,
  },
  {
    name: "Evolvers Career Clinic",
    url: "https://www.evolverscareerclinic.com/",
    image: "/images/evolvers-career-clinic.webp",
    category: "Careers",
    location: "India",
    blurb:
      "A career transformation platform offering recruiter-backed resumes, LinkedIn profiles, interview prep and global application support, presented clearly so job seekers know exactly how to get started.",
    result: null,
    featured: false,
  },
  {
    name: "Government High School for the Blind, Olassa",
    url: "https://blindschoolktm.com/",
    image: "/images/government-high-school-for-the-blind-olassa.webp",
    category: "Non-profit",
    location: "India",
    blurb:
      "A website for the only high school for visually challenged students owned by the Government of Kerala, designed with accessibility at its core.",
    result: null,
    featured: false,
  },
  {
    name: "Intern-Preneur Development Program",
    url: "https://internpreneur.in/",
    image: "/images/intern-preneur-development-program.webp",
    category: "EdTech",
    location: "India",
    blurb:
      "A website for India's exclusive online finishing school, helping students and professionals build employability through real-world, career-ready training.",
    result: null,
    featured: false,
  },
  {
    name: "N'Able by Shibi Anand",
    url: "https://shibianand.com/",
    image: "/images/nable-by-shibi-anand.webp",
    category: "Education",
    location: "India",
    blurb:
      "A website for a personalised support and learning practice that helps individuals and institutions realise their full potential.",
    result: null,
    featured: false,
  },
];

/** The id a project has on the Projects page, for links straight to it. */
export const projectId = (name) =>
  name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/**
 * Agencies whose clients we build websites for. `name` matches an entry in
 * PROJECTS, and projects delivered together carry it as `partner`.
 */
export const PARTNERS = [
  {
    name: "Hiwaga Makers",
    logo: "/images/logo-hiwaga.webp",
    height: 173,
    kind: "Advertising and marketing",
    note:
      "We are the web partner for their clients, so a brand looks and feels the same from the first ad to the final click.",
  },
  {
    name: "Between Global",
    logo: "/images/logo-between.webp",
    height: 151,
    kind: "Founder-led business growth",
    note:
      "When a client's plan calls for a website, we design and build it alongside their specialists.",
  },
];

export const TESTIMONIALS = [
  {
    name: "Ananthu Vasudev",
    role: "Founder, Evolvers",
    img: "/images/ananthu.webp",
    headline: "The best team I have worked with", // words from the message
    message:
      "I have been working with the team at Pixlverse since 2023, right from their early stages. Having collaborated with several developers over the past 13 years, I can confidently say this is the best team I have worked with. They value their words and our time, and communicate clearly without over-committing. Completely dependable, trustworthy and a true pleasure to work with.",
  },
  {
    name: "Shibi Anand",
    role: "Founder, N'Able",
    img: "/images/shibi.webp",
    headline: "A team that listens, understands what you need and actually delivers",
    message:
      "The Pixlverse team built my website and made the whole process easy. They were approachable, patient and open to feedback. What I really valued was their balance of professionalism and flexibility. If you're looking for a team that listens, understands what you need and actually delivers, I'd recommend them without hesitation.",
  },
];

/** `desc` is used on Home; `descShort` on the Services page. */
export const PROCESS = [
  {
    step: "01",
    title: "Discover",
    desc: "We learn about your business, customers and goals, then turn the idea into a clear plan.",
    descShort: "We learn your business, goals and audience, then shape the idea into a plan.",
  },
  {
    step: "02",
    title: "Design",
    desc: "You see clean, on-brand layouts and interactive prototypes before we build anything.",
    descShort:
      "You see and approve layouts and prototypes before development starts.",
  },
  {
    step: "03",
    title: "Develop",
    desc: "We turn the approved design into a fast, reliable product that works on every phone, tablet and browser.",
    descShort:
      "We build a fast, reliable product with clean code that works on every device.",
  },
  {
    step: "04",
    title: "Launch & Support",
    desc: "We go live, learn from real use and stay on as your ongoing product partner.",
    descShort:
      "We launch, learn from real use and stay on to keep improving it.",
  },
];

export const STATS = [
  { value: "25+", label: "Websites delivered", note: null },
  { value: "5", label: "Countries served", note: "India · UK · Qatar · UAE · Sweden" },
  { value: "2023", label: "Crafting since", note: null },
  { value: "100%", label: "Client-first focus", note: null },
];

/**
 * Hero proof — the three claims worth a headline figure. The reply-time
 * promise is not one of them: it is an undertaking rather than a track
 * record, and it already appears on the Contact page.
 */
export const HERO_TRUST = [
  { value: "25+", label: "Websites launched", note: "Live and in business" },
  {
    value: "5",
    label: "Countries served",
    note: null,
    /* ISO codes drive the flag art; `name` is the text that stays in the
       markup for crawlers and screen readers. */
    flags: [
      { code: "in", name: "India" },
      { code: "gb", name: "UK" },
      { code: "qa", name: "Qatar" },
      { code: "ae", name: "UAE" },
      { code: "se", name: "Sweden" },
    ],
  },
  { value: "2023", label: "Building since", note: "Independent studio" },
];


/** "Why Pixlverse" differentiators on the Home page. */
export const WHY_POINTS = [
  {
    icon: "details",
    color: "#7b3fe4",
    title: "Sharp on the details",
    text: "Spacing, speed, and how a screen feels in the hand. We sweat the small stuff so you don't have to.",
  },
  {
    icon: "found",
    color: "#f5a524",
    title: "Built to be found",
    text: "Public pages ship with technical SEO and fast load times, because a beautiful product nobody finds earns nothing.",
  },
  {
    icon: "plain",
    color: "#00abff",
    title: "Plain-English communication",
    text: "We say what we'll do, do what we said and never over-promise.",
  },
  {
    icon: "roof",
    color: "#b43f8f",
    title: "Design and engineering under one roof",
    text: "The people who design your product also build it, so it looks great, runs great and nothing gets lost in between.",
  },
  {
    icon: "stay",
    color: "#24b700",
    title: "We don't vanish after launch",
    text: "Updates, fixes and improvements come from the same team that built it. Ongoing support is part of how we work.",
  },
];

/** Values on the About page. */
export const VALUES = [
  {
    icon: "clarity",
    color: "#7b3fe4",
    title: "Clarity over jargon",
    text: "We explain things in plain language and never over-commit. You always know where your project stands.",
  },
  {
    icon: "craft",
    color: "#2b7fff",
    title: "Craft over shortcuts",
    text: "Clean, maintainable code and considered design, built to last and to scale.",
  },
  {
    icon: "partnership",
    color: "#12b886",
    title: "Partnership over hand-offs",
    text: "We don't disappear at launch. We're your long-term digital partner.",
  },
];

/** Industries served — shown on the About page. */
export const SECTORS = [
  "Technology",
  "Finance",
  "Healthcare",
  "Education",
  "Consulting",
  "Logistics",
  "Real estate",
  "Legal",
  "Restaurants",
  "Travel",
  "E-commerce",
];

/** "What do you need?" options in the contact form. */
export const ENQUIRY_TYPES = [
  "Idea to product",
  "Website design",
  "Web development",
  "Web app or software",
  "Mobile app",
  "SEO",
  "Website revamp",
  "Maintenance",
  "Domain & hosting",
  "Agency partnership",
  "Not sure yet",
];

/** "What happens after you send your message" — Contact page. */
export const NEXT_STEPS = [
  {
    step: "01",
    title: "We read it properly",
    text: "A real person reads every request.",
  },
  {
    step: "02",
    title: "We reply within 24 hours",
    text: "With questions, ideas or a quick call, whichever suits you.",
  },
  {
    step: "03",
    title: "You get a clear quote",
    text: "Transparent, no-obligation and written in plain English.",
  },
];

/** Areas listed in the footer. */
export const SERVING = [
  "India",
  "United Kingdom",
  "Qatar & UAE",
  "Sweden",
  "Clients worldwide",
];

export const FAQS = [
  {
    icon: "idea",
    q: "I only have an idea. Can you help me turn it into a product?",
    a: "Yes. We start by working out who it's for and what it has to do first. Then we design a prototype you can click through, build a first version, launch it and keep improving it with you. You don't need a specification or a technical background.",
  },
  {
    icon: "build",
    q: "Do you only build websites, or apps and software too?",
    a: "All of them. We design and build websites, online stores, web apps, dashboards, booking systems and mobile apps for iPhone and Android, and we look after them once they're live.",
  },
  {
    icon: "worldwide",
    q: "Which countries do you work with?",
    a: "We work with clients worldwide, including businesses in India, the UK, Qatar, the UAE (Dubai) and Sweden. Everything runs online through video calls, email and clear project updates, so distance is never a barrier.",
  },
  {
    icon: "price",
    q: "How much does a website or app cost?",
    a: "It depends on the features, the number of screens and your goals. A simple business site is very different from an online store, a custom web app or a mobile app. Tell us what you need and we'll send a clear, no-obligation quote within 24 hours.",
  },
  {
    icon: "ranking",
    q: "Do you help with SEO so my site ranks on Google?",
    a: "Yes. Every site we build includes technical SEO: clean code, fast loading, mobile-friendly layouts, structured data and sitemaps. We also offer local SEO and ongoing optimisation. No honest agency can guarantee a #1 ranking, but we make sure your site has every advantage.",
  },
  {
    icon: "upkeep",
    q: "Will you maintain my website or app after launch?",
    a: "Yes, and we encourage it. Our Maintenance & Support covers regular backups, security and uptime monitoring, performance checks, bug fixes and content updates.",
  },
  {
    icon: "rebuild",
    q: "Can you redesign or rebuild my existing website?",
    a: "Absolutely. We audit your current site, keep what works, fix what doesn't and rebuild it to look modern, load fast and convert better.",
  },
  {
    icon: "partnership",
    q: "Do you build for agencies and their clients?",
    a: "Yes. We are the web partner for agencies such as Hiwaga Makers and Between Global. They lead on strategy and marketing, and we design, build and support what their clients need online.",
  },
];
