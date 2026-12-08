// Shared by the static page generator and client-side navigation. Keep public
// URLs aligned with the www host that the production domain redirects to.
export const SITE_ORIGIN = 'https://www.praiseakinde.dev';
export const SHARED_OG_PATH = '/assets/og/praise-akinde-og-premium.png';

export const SEO_PAGES = [
  {
    path: '/',
    title: 'Praise Akinde | Product Designer & Design Engineer',
    description: 'Explore Praise Akinde’s product design and design engineering work: fintech, AI wellness, web and mobile experiences, from research to working products.',
    breadcrumbName: 'Home'
  },
  {
    path: '/about',
    title: 'About Praise Akinde | Product Designer & Design Engineer',
    description: 'Meet Praise Akinde, product designer, design engineer and teacher. Explore the curiosity, people and experiences behind his approach to digital products.',
    breadcrumbName: 'About'
  },
  {
    path: '/resume',
    title: 'Praise Akinde’s Resume | Product Design & Design Engineering',
    description: 'Explore Praise Akinde’s product design experience, skills and education, including work at Ewave Finance, TES Digital and TechCrush. Download his resume.',
    breadcrumbName: 'Resume'
  },
  {
    path: '/work/aurevia',
    title: 'Aurevia UX Design Case Study | Praise Akinde',
    description: 'Explore Aurevia, Praise Akinde’s self-initiated wealth management workspace, from product strategy and brand identity to a French and English prototype.',
    breadcrumbName: 'Aurevia'
  },
  {
    path: '/work/aurevia/full',
    title: 'Aurevia: Full Product Design Case Study | Praise Akinde',
    description: 'Read the full Aurevia case study: how Praise Akinde shaped an adviser workspace through dashboard priorities, client recommendations and bilingual design.',
    breadcrumbName: 'Full case study'
  },
  {
    path: '/work/ewave',
    title: 'Ewave Fintech Product Design Case Study | Praise Akinde',
    description: 'See how Praise Akinde redesigned Ewave, a stablecoin financial product, from onboarding and wallets to a live beta with 200+ users and $100K+ processed.',
    breadcrumbName: 'Ewave'
  },
  {
    path: '/work/ewave/full',
    title: 'Ewave: Full Fintech UX Design Case Study | Praise Akinde',
    description: 'Read the full Ewave design case study: product decisions behind onboarding, verification, transfers and security for a stablecoin-powered financial app.',
    breadcrumbName: 'Full case study'
  },
  {
    path: '/work/mindwell',
    title: 'MindWell AI Wellness Product Case Study | Praise Akinde',
    description: 'Explore MindWell, a private AI wellness companion for university students. Praise Akinde researched, designed, built and tested the product independently.',
    breadcrumbName: 'MindWell'
  },
  {
    path: '/work/mindwell/full',
    title: 'MindWell: Full AI Product Design Case Study | Praise Akinde',
    description: 'Read the full MindWell case study: the research, rebuild, AI model decisions and privacy architecture behind a wellness product designed and built solo.',
    breadcrumbName: 'Full case study'
  },
  {
    path: '/work/swiftconnect',
    title: 'SwiftConnect Fintech UX Design Case Study | Praise Akinde',
    description: 'Explore Praise Akinde’s SwiftConnect redesign: one fintech experience for vendors and everyday users across mobile, web and the product’s landing page.',
    breadcrumbName: 'SwiftConnect'
  },
  {
    path: '/work/washhub',
    title: 'WashHub Web App UX Design Case Study | Praise Akinde',
    description: 'See Praise Akinde’s WashHub product design: a mobile web app for scan-to-site laundry ordering, clear pricing and order tracking from pickup to delivery.',
    breadcrumbName: 'WashHub'
  }
];

const pagesByPath = new Map(SEO_PAGES.map(page => [page.path, page]));

// Only a trailing slash is normalized. Unknown routes and extra path segments
// must not inherit the home page's canonical URL or structured data.
export function getPageSeo(pathname) {
  if (typeof pathname !== 'string' || !pathname.startsWith('/')) return null;
  const path = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  return pagesByPath.get(path) || null;
}

const PERSON_ID = `${SITE_ORIGIN}/#person`;
const WEBSITE_ID = `${SITE_ORIGIN}/#website`;
const PROJECT_IMAGES = {
  aurevia: '/assets/work/aurevia/cs-01-hero.jpg',
  ewave: '/assets/ewave/hero.jpg',
  mindwell: '/assets/mindwell/hero.jpg',
  swiftconnect: '/assets/swiftconnect_banner.png',
  washhub: '/assets/washhub_banner.png'
};

export function buildStructuredData(pathname) {
  const page = getPageSeo(pathname);
  if (!page) return null;
  const url = SITE_ORIGIN + page.path;
  const pageId = `${url}#webpage`;
  const isProfile = page.path === '/' || page.path === '/about' || page.path === '/resume';
  const isCaseStudy = page.path.startsWith('/work/');
  const graph = [
    {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: 'Praise Akinde',
      url: `${SITE_ORIGIN}/`,
      jobTitle: 'Product Designer & Design Engineer',
      description: 'Product designer and design engineer creating web and mobile experiences through research, product thinking, interface design and frontend development.',
      image: `${SITE_ORIGIN}/assets/about/story-closing-portrait.jpg`,
      sameAs: [
        'https://www.linkedin.com/in/akindepraise/',
        'https://x.com/akindepraise_',
        'https://www.behance.net/akindepraise_',
        'https://dribbble.com/akindepraise_'
      ],
      knowsAbout: ['Product Design', 'Design Engineering', 'UX Design', 'User Research', 'Design Systems', 'Frontend Development', 'AI-assisted Product Development']
    },
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: `${SITE_ORIGIN}/`,
      name: 'Praise Akinde',
      description: 'The product design and design engineering portfolio of Praise Akinde.',
      inLanguage: 'en',
      publisher: { '@id': PERSON_ID }
    }
  ];

  const pageEntity = {
    '@type': isProfile ? 'ProfilePage' : 'WebPage',
    '@id': pageId,
    url,
    name: page.title,
    description: page.description,
    inLanguage: 'en',
    isPartOf: { '@id': WEBSITE_ID },
    author: { '@id': PERSON_ID },
    primaryImageOfPage: { '@type': 'ImageObject', url: SITE_ORIGIN + SHARED_OG_PATH, width: 1200, height: 630 }
  };
  if (isProfile) pageEntity.mainEntity = { '@id': PERSON_ID };

  if (isCaseStudy) {
    const slug = page.path.split('/')[2];
    const shortPath = `/work/${slug}`;
    const project = pagesByPath.get(shortPath);
    const workId = `${url}#case-study`;
    pageEntity.mainEntity = { '@id': workId };
    graph.push({
      '@type': 'CreativeWork',
      '@id': workId,
      name: `${project.breadcrumbName}${page.path.endsWith('/full') ? ': Full' : ''} Product Design Case Study`,
      url,
      description: page.description,
      author: { '@id': PERSON_ID },
      mainEntityOfPage: { '@id': pageId },
      inLanguage: 'en',
      image: SITE_ORIGIN + PROJECT_IMAGES[slug]
    });
  }

  if (page.path !== '/') {
    const breadcrumbId = `${url}#breadcrumb`;
    const crumbs = [{ name: 'Home', path: '/' }];
    if (page.path.endsWith('/full')) {
      const shortPath = page.path.slice(0, -5);
      crumbs.push({ name: pagesByPath.get(shortPath).breadcrumbName, path: shortPath });
    }
    crumbs.push({ name: page.breadcrumbName, path: page.path });
    pageEntity.breadcrumb = { '@id': breadcrumbId };
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': breadcrumbId,
      itemListElement: crumbs.map((crumb, index) => ({
        '@type': 'ListItem', position: index + 1, name: crumb.name, item: SITE_ORIGIN + crumb.path
      }))
    });
  }

  graph.push(pageEntity);
  return { '@context': 'https://schema.org', '@graph': graph };
}
