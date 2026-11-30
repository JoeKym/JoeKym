// Everything about you lives here. The pages read from this file.

export const site = {
  name: 'Joe Kym',
  url: 'https://joekym.pages.dev',
  role: 'Full-stack developer and creative technologist',
  location: 'Nairobi',
  timezone: 'Africa/Nairobi',
  email: 'mail.jkyme@gmail.com',
  phone: '+254 117 412 271',
  whatsapp: 'https://wa.me/254117412271',
  calendly: 'https://calendly.com/joekymlabs',
  studio: 'https://joekymlabs.pages.dev',
  studioName: 'JoeKym Labs',
  available: true,
  intro: 'I build dark, editorial websites and full-stack products. IT student, founder of JoeKym Labs, shipping from Nairobi to clients anywhere.',
  socials: [
    { label: 'GitHub', href: 'https://github.com/JoeKym' },
    { label: 'X', href: 'https://x.com/JoeKym07' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/joekym07' },
    { label: 'TikTok', href: 'https://tiktok.com/@joekym07' },
  ],
  marquee: [
    'Full-stack development',
    'Interface design',
    'Creative development',
    'React and TypeScript',
    'Supabase',
    'Editorial web',
  ],
}

const siteHost = new URL(site.url).host

export interface Project {
  slug: string
  title: string
  client: string
  category: string
  year: string
  cover: string
  tint: string
  summary: string
  role: string[]
  deliverables: string[]
  link?: string
  body: string[]
  size: 'large' | 'small'
}

export const projects: Project[] = [
  {
    slug: 'joekymlabs',
    title: 'JoeKym Labs',
    client: 'JoeKym Labs',
    category: 'Studio website',
    year: '2026',
    cover: '/images/joekymlabs.webp',
    tint: '#000000',
    summary: 'The studio website for JoeKym Labs, an independent digital product studio in Nairobi, built around services, selected work and project enquiries.',
    role: ['Design', 'Development'],
    deliverables: ['Studio site', 'Services and process', 'Selected work index'],
    link: 'https://joekymlabs.pages.dev',
    body: [
      'JoeKym Labs is the studio I run from Nairobi, and the site has one job: explain what the studio builds before a client asks for a call. It leads with the offer (business websites, web applications and custom software) rather than a showreel.',
      'Services are grouped into six areas, from web development and product design to backend engineering and deployment, then followed by selected client work: OpenMind, YuriOrbit, Launchpad Academy, TaskTuned and QinSpace. Each project links through to its own description, so the argument is made by shipped work.',
      'A four-step process page, a founder section and a persistent enquiry path close it out: start a project, browse the work, or book a call. Every section exists to get a serious brief into the inbox.',
    ],
    size: 'large',
  },
  {
    slug: 'animegao',
    title: 'AnimeGao',
    client: 'Self-directed',
    category: 'Streaming platform',
    year: '2026',
    cover: '/images/animegao.webp',
    tint: '#14100b',
    summary: 'A donghua streaming catalogue with weekly release schedules, episode countdowns, AniList community scores and multi-server playback.',
    role: ['Design', 'Development'],
    deliverables: ['Featured, trending and new release rows', 'Release calendar and countdowns', 'AniList scores'],
    link: 'https://animegao.pages.dev',
    body: [
      'AnimeGao is a streaming catalogue for Chinese donghua: ongoing series, movies and specials, organised around what is airing rather than a flat list of titles.',
      'The home page leads with a featured show, then rows for trending, new releases and top rated titles. Every card carries its episode count, airing day and the countdown to the next episode, and a full release calendar groups the schedule by day and status.',
      'Scores come from AniList community ratings, with an editorial estimate marked where AniList has none. Series pages add multi-server playback, so a bad stream is not the end of the visit.',
    ],
    size: 'small',
  },
  {
    slug: 'openmind-shoes',
    title: 'OpenMind Style Haven',
    client: 'OpenMind Style Haven',
    category: 'E-commerce',
    year: '2025',
    cover: '/images/openmind.webp',
    tint: '#1a1b1a',
    summary: 'An online storefront for a Nairobi shop selling shoes, clothing, electronics and accessories, with delivery across Kenya.',
    role: ['Design', 'Development'],
    deliverables: ['Storefront', 'Supabase catalogue', 'Order and delivery flow'],
    link: 'https://openmindshoescollection.pages.dev',
    body: [
      'OpenMind is a real shop in Nairobi that had outgrown a phone full of WhatsApp orders. They needed a storefront that could hold four very different product lines without looking like four different shops.',
      'The catalogue, stock and orders run on Supabase, and the front end is React and Tailwind. Products, categories and photography are managed without touching code, so the shop can add a drop on a Friday afternoon.',
      'Delivery across Kenya is built into the flow rather than bolted on: the customer picks a county, sees the cost before checkout, and the shop gets an order it can act on.',
    ],
    size: 'large',
  },
  {
    slug: 'yuriorbit',
    title: 'YuriOrbit',
    client: 'Self-directed',
    category: 'Discovery platform',
    year: '2025',
    cover: '/images/yuriorbit.webp',
    tint: '#241826',
    summary: 'A curated discovery and tracking platform for Yuri and Girls’ Love anime, manga, manhwa, webtoons, light novels and dramas.',
    role: ['Product design', 'Development'],
    deliverables: ['Catalogue and search', 'Personal tracking', 'Supabase schema'],
    link: 'https://yuriorbit.pages.dev',
    body: [
      'Most media databases treat this corner of the catalogue as a tag on a general-purpose site. YuriOrbit starts there instead: one place for anime, manga, manhwa, webtoons, light novels and dramas, organised the way people actually browse them.',
      'The build is React and TypeScript over Supabase, with a schema that keeps titles, formats and release status separate so filtering and search stay fast as the catalogue grows.',
      'Personal lists and progress tracking turn it from a browsable index into something people return to weekly.',
    ],
    size: 'small',
  },
  {
    slug: 'launchpad-academy',
    title: 'Launchpad Academy',
    client: 'JoeKym Labs',
    category: 'Learning platform',
    year: '2025',
    cover: '/images/launchpad.webp',
    tint: '#191410',
    summary: 'A structured web development learning platform where tutorials, tips and courses are organised as a path rather than a dump of articles.',
    role: ['Curriculum', 'Design', 'Development'],
    deliverables: ['Learning path', 'Lesson structure', 'Progress tracking'],
    link: 'https://learn-joekymlabs.pages.dev',
    body: [
      'Launchpad Academy began as a way to teach the things I kept explaining one-to-one. The hard part was not the content; it was the order. A folder of tutorials does not teach anyone, a path does.',
      'Every lesson sits at a point on a progression from markup to full-stack, and each one ends with something the learner can actually ship. React, TypeScript and Tailwind carry the interface.',
      'It doubles as my own teaching notes: the curriculum gets revised every time a concept turns out to be harder to explain than it looked.',
    ],
    size: 'small',
  },
  {
    slug: 'tasktuned',
    title: 'TaskTuned',
    client: 'TaskTuned',
    category: 'Product',
    year: '2025',
    cover: '/images/tasktuned.webp',
    tint: '#1c1712',
    summary: 'A task platform that combines lists with automation, so repetitive work does not stay stuck inside a to-do app.',
    role: ['Product design', 'Development'],
    deliverables: ['Marketing site', 'Task lists', 'Automation rules'],
    link: 'https://tasktuned.pages.dev',
    body: [
      'A to-do list tells you what to do; it does not do any of it. TaskTuned pairs lists with rules, so recurring work can move itself: create the next task, change a status, clear a queue.',
      'The marketing site was rebuilt around the product rather than around adjectives, with persona-tabbed sections, interactive pricing and interface mockups that show the automation instead of describing it.',
      'React and TypeScript on the front, Node behind it, deployed on Render.',
    ],
    size: 'small',
  },
  {
    slug: 'renegade-immortal',
    title: 'Renegade Immortal Wiki',
    client: 'Self-directed',
    category: 'Fan wiki',
    year: '2025',
    cover: '/images/renegade.webp',
    tint: '#191627',
    summary: 'A searchable lore and wiki site for Renegade Immortal (仙逆), covering characters, cultivation, artifacts, locations and the donghua.',
    role: ['Editorial', 'Design', 'Development'],
    deliverables: ['Character and lore pages', 'Search', 'Cultivation reference'],
    link: 'https://renegade-immortal.pages.dev',
    body: [
      'Fandom wikis are useful and exhausting: the information is there, buried under ads and inconsistent article structures. This one is built for reading, with cultivation-themed branding and a custom mark.',
      'Characters, realms, artifacts and locations each have their own structure, and the search is designed for the way readers look things up mid-chapter: a name, a technique, a place.',
      'The editorial content is original rather than scraped, and it sits inside a wider Er Gen cross-reference project.',
    ],
    size: 'small',
  },
  {
    slug: 'threebee-3d',
    title: 'ThreeBee 3D Experience',
    client: 'Concept study',
    category: 'Creative development',
    year: '2024',
    cover: '/images/threebee.webp',
    tint: '#1b1e17',
    summary: 'A scroll-driven Three.js scene with a GLTF bee, GSAP motion and a layout built around the model rather than beside it.',
    role: ['3D', 'Development'],
    deliverables: ['Three.js scene', 'Scroll choreography', 'GLTF integration'],
    link: 'https://3dbeewebsite.pages.dev',
    body: [
      'A study in making a 3D object the page instead of a decoration on it. The bee is a GLTF model lit and framed in Three.js, and the camera moves with the scroll so each section is a different view of the same thing.',
      'GSAP handles the choreography: the model holds still while copy changes around it, then travels as you move to the next idea.',
      'It was built as a luxury-brand concept, but mostly it was an excuse to get comfortable with cameras, materials and the cost of every extra polygon.',
    ],
    size: 'small',
  },
  {
    slug: 'filmhaven',
    title: 'FilmHaven',
    client: 'Self-directed',
    category: 'Discovery platform',
    year: '2026',
    cover: '/images/filmhaven.webp',
    tint: '#141210',
    summary: 'A discovery site for movies, anime and donghua that shows where each title streams, plus a library of free public domain films that play in the browser.',
    role: ['Design', 'Development'],
    deliverables: ['Catalogue and filters', 'Streaming availability', 'Free film library'],
    link: 'https://filmhaven.lovable.app',
    body: [
      'FilmHaven started from a small annoyance: a title you want to watch is spread across YouTube, Tubi, Pluto TV, Plex, Crunchyroll, Bilibili and a dozen other services, and finding the legal stream takes longer than choosing what to watch.',
      'The catalogue pulls movies from TMDB and anime and donghua from AniList, then lists where each one is available, with filters for genre, year and rating. The layout keeps the poster and the title in charge rather than the service logos.',
      'A separate Free to Watch library pulls public domain features from the Internet Archive and plays them in the browser, which gives the catalogue thousands of titles that need no subscription at all.',
    ],
    size: 'large',
  },
]

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug)

// The homepage highlights a curated set; the rest stay available from More work.
export const featuredSlugs = ['joekymlabs', 'animegao', 'yuriorbit', 'openmind-shoes', 'renegade-immortal', 'tasktuned', 'filmhaven']
export const featuredProjects = featuredSlugs
  .map((slug) => projects.find((project) => project.slug === slug))
  .filter((project): project is Project => Boolean(project))
export const archiveProjects = projects.filter((project) => !featuredSlugs.includes(project.slug))

// Live projects listed in My Websites.docx that are not featured above.
// Names come from the domains; no descriptions or dates are claimed.
export const moreWork = [
  { name: 'Joe Kym Portfolio', host: siteHost, href: `${site.url}/` },
  { name: 'Math Arsenal', host: 'matharsenal.pages.dev', href: 'https://matharsenal.pages.dev/' },
  { name: 'Satoshi BTC Tracker', host: 'satoshibtctracker.pages.dev', href: 'https://satoshibtctracker.pages.dev/' },
  { name: 'TechFolio', host: 'techfolio.lovable.app', href: 'https://techfolio.lovable.app/dashboard' },
  { name: 'QinSpace', host: 'qinspace.lovable.app', href: 'https://qinspace.lovable.app/feed' },
  { name: 'JoeKym Labs IDE', host: 'joekymlabside.pages.dev', href: 'https://joekymlabside.pages.dev/' },
  { name: 'FYML', host: 'fyml.pages.dev', href: 'https://fyml.pages.dev' },
]

// The footer lists the other live projects; the portfolio itself is omitted.
export const footerMoreWork = moreWork.filter((item) => item.host !== siteHost)

export const services = [
  {
    title: 'Websites and storefronts',
    body: 'Marketing sites, catalogues and shops, designed and built end to end. Fast, mobile-first, and easy for you to update without calling me.',
  },
  {
    title: 'Full-stack products',
    body: 'React and TypeScript on the front, Node, PostgreSQL and Supabase behind it. Auth, data models, dashboards and the unglamorous parts that make a product hold together.',
  },
  {
    title: 'Interface design',
    body: 'Editorial layout, dark-luxury systems and interaction detail. I design in the browser, so what you approve is close to what ships.',
  },
  {
    title: 'Creative development',
    body: 'Three.js, WebGL, scroll choreography and the small motion decisions that make a site feel considered rather than assembled.',
  },
]

// No client quotes are published on the studio site, so this panel carries the
// principles the work is actually built on instead of invented testimonials.
export const principles = [
  {
    quote: 'I build the whole thing: the interface, the data, the deploy. One person to ask and one person accountable for whether it works.',
    label: 'On scope',
  },
  {
    quote: 'Every project starts with the problem, not the framework. The stack is whatever ships it and keeps it maintainable a year later.',
    label: 'On tools',
  },
  {
    quote: 'Dark, editorial, deliberate. An interface should feel considered before it feels clever, and it should still be quick on a phone in Nairobi.',
    label: 'On craft',
  },
]

export const experience = [
  { period: '2023 to now', title: 'Founder and lead developer, JoeKym Labs', detail: 'Design, build and deploy for clients and personal projects' },
  { period: '2022 to now', title: 'Freelance web developer', detail: 'Client sites with mobile-first design and WhatsApp integrations' },
  { period: '2021 to 2022', title: 'Front-end developer, personal projects', detail: 'Prototypes that became the JoeKym Labs design language' },
  { period: 'Current', title: 'BSc Information Technology', detail: 'Databases, networks, software engineering and systems design' },
]
