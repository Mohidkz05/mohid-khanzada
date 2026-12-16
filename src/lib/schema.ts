import { SITE } from '../site.config';

export function personId(site: URL) {
  return new URL('/#person', site).toString();
}

export function websiteId(site: URL) {
  return new URL('/#website', site).toString();
}

export function personSchema(site: URL) {
  return {
    '@type': 'Person',
    '@id': personId(site),
    name: SITE.name,
    alternateName: SITE.legalName,
    givenName: 'Mohid',
    familyName: 'Khanzada',
    url: new URL('/', site).toString(),
    image: new URL('/og/home.png', site).toString(),
    email: `mailto:${SITE.email}`,
    jobTitle: SITE.role,
    description: SITE.description,
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE.city,
      addressRegion: SITE.region,
      addressCountry: SITE.country,
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: SITE.university.name,
      url: SITE.university.url,
    },
    knowsAbout: [
      'Large language models',
      'Model Context Protocol',
      'Retrieval-augmented generation',
      'AWS Bedrock',
      'Next.js',
      'FastAPI',
      'Search engine optimization',
    ],
    sameAs: [SITE.github, SITE.linkedin],
  };
}

export function websiteSchema(site: URL) {
  return {
    '@type': 'WebSite',
    '@id': websiteId(site),
    url: new URL('/', site).toString(),
    name: SITE.name,
    description: SITE.description,
    inLanguage: 'en-AU',
    publisher: { '@id': personId(site) },
  };
}

export function breadcrumbSchema(site: URL, crumbs: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: new URL(c.path, site).toString(),
    })),
  };
}
