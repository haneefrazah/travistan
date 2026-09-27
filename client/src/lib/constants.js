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
  caution: { label: 'Caution', classes: 'bg-golden-strong text-white border-golden-strong' },
  closed: { label: 'Closed', classes: 'bg-red-600 text-white border-red-600' },
};

export const ROAD_STATUS_ORDER = ['open', 'caution', 'closed'];

export function resolveRoadStatus(road) {
  const raw = road && ROAD_STATUS[road.status] ? road.status : 'caution';
  if (raw === 'closed') return 'closed';
  const reason = (road?.reason || '').toLowerCase();
  const clear =
    /clear and passable|passable for all vehicle types|fully open|completely open|no restrictions|no issues/.test(
      reason
    );
  const hazardous =
    /snow|chain|ice|avalanche|landslide|rockfall|muddy|flood|caution|advis|heavy rain|risk/.test(reason);
  if (clear) return 'open';
  if (hazardous) return 'caution';
  return raw;
}

export const NAV_LINKS = [
  { key: 'home', path: '/' },
  { key: 'roadStatus', path: '/road-status' },
  { key: 'guides', path: '/guides' },
  { key: 'about', path: '/about' },
  { key: 'contact', path: '/contact' },
];

export const REGIONS = ['Gilgit-Baltistan', 'KPK', 'Chitral', 'Skardu', 'Hunza', 'Naran'];

export const GUIDE_TYPES = ['guide', 'agency'];
