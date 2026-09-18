export const BRAND = {
  name: 'Travistan',
  tagline: 'Know Before You Go.',
  seoTitle: 'Travistan | Live Road Updates & Verified Local Guides in Gilgit Baltistan',
  description:
    'Travistan is a tourism platform for Gilgit Baltistan featuring live road updates, verified local guides, travel planning, and authentic local experiences.',
  url: 'https://travistanpk.com',
};

export const ROAD_STATUS = {
  open: { label: 'Open', classes: 'bg-mountain text-white border-mountain' },
  caution: { label: 'Caution', classes: 'bg-golden text-white border-golden' },
  closed: { label: 'Closed', classes: 'bg-red-600 text-white border-red-600' },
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
