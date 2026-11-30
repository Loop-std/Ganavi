export const paths = {
  home: '/',
  ourStory: '/our-story',
  collections: '/collections',
  collection: (slug: string) => `/collections/${slug}`,
  designArchive: '/design-archive',
  design: (id: string) => `/design-archive/${id}`,
  bridal: '/bridal',
  express: '/ganavi-express',
  artisans: '/artisans',
  enquiry: '/custom-enquiry',
  enquiryFor: (code: string) => `/custom-enquiry?reference=${encodeURIComponent(code)}`,
  contact: '/contact',
} as const
