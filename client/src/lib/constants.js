export const BRAND = {
  name: 'Travistan',
  tagline: 'Know Before You Go.',
  seoTitle: 'Travistan | Live Road Updates & Verified Local Guides in Gilgit Baltistan',
  description:
    'Travistan is a tourism platform for Gilgit Baltistan featuring live road updates, verified local guides, travel planning, and authentic local experiences.',
  url: 'https://travistanpk.com',
};

export const ROAD_STATUS = {
  open: { label: 'Open', classes: 'bg-mountain/10 text-mountain border-mountain/20' },
  caution: { label: 'Caution', classes: 'bg-golden/15 text-golden border-golden/30' },
  closed: { label: 'Closed', classes: 'bg-red-50 text-red-600 border-red-200' },
};

export const ROAD_STATUS_ORDER = ['open', 'caution', 'closed'];

export const NAV_LINKS = [
  { key: 'home', path: '/' },
  { key: 'roadStatus', path: '/road-status' },
  { key: 'guides', path: '/guides' },
  { key: 'about', path: '/about' },
  { key: 'contact', path: '/contact' },
];

export const REGIONS = ['Gilgit-Baltistan', 'KPK', 'Chitral', 'Skardu', 'Hunza', 'Naran'];

export const GUIDE_TYPES = ['guide', 'agency'];
