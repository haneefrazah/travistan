export const ALL_LOCATIONS = 'all';
export const REGION_PREFIX = 'region:';
export const PLACE_PREFIX = 'place:';

const REGION_DEFS = [
  {
    id: 'northern',
    parents: [],
    keywords: ['northern areas', 'northern pakistan', 'northern region', 'north pakistan', 'gb'],
  },
  {
    id: 'gbt',
    parents: ['northern'],
    keywords: [
      'gilgit', 'baltistan', 'skardu', 'skardo', 'hunza', 'nagar', 'diamer', 'chilas',
      'bunji', 'sost', 'khar', 'astore', 'astor', 'ghizer', 'yasin', 'gupis', 'ghanche',
      'manali', 'shigar', 'skoman', 'deosai', 'khunjerab', 'gojal', 'karimabad', 'aliabad',
      'passu', 'arango', 'attabad', 'phander', 'arctic circle', 'fairy meadows', 'rush lake',
    ],
  },
  {
    id: 'chitral',
    parents: ['northern'],
    keywords: ['chitral', 'shandur', 'bumburet', 'bumbet', 'rumbur', 'rumbot', 'mastuj', 'kalash', 'germat', 'balaam', 'bala masud'],
  },
  {
    id: 'kaghan',
    parents: ['hazara'],
    keywords: ['naran', 'kaghan', 'babusar', 'saiful muluk', 'anbot', 'lulusar', 'dudipatsar', 'malika parabat'],
  },
  {
    id: 'hazara',
    parents: ['northern'],
    keywords: ['hazara', 'mansehra', 'balakot', 'besham', 'abbottabad', 'garhi habibullah', 'sanjawi', 'haripur'],
  },
  {
    id: 'punjab',
    parents: [],
    keywords: [
      'punjab', 'islamabad', 'rawalpindi', 'pindi', 'lahore', 'murree', 'bhakkar',
      'sialkot', 'faisalabad', 'gujranwala', 'multan', 'bahawalpur', 'sargodha', 'mianwali',
    ],
  },
  {
    id: 'kpk',
    parents: [],
    keywords: [
      'khyber pakhtunkhwa', 'kpk', 'nwfp', 'peshawar', 'swat', 'malam jabba', 'shangla',
      'dir', 'mardan', 'nowshera', 'kohat', 'charsadda', 'torkhow', 'bajaur', 'waziristan',
    ],
  },
];

const REGIONS = new Map(REGION_DEFS.map((r) => [r.id, r]));

const NORMALIZED_KEYWORDS = new Map(
  REGION_DEFS.map((r) => [r.id, r.keywords.map(normalizeLocation).filter(Boolean)])
);

export function normalizeLocation(value) {
  return String(value ?? '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

function containsPhrase(haystack, phrase) {
  if (!haystack || !phrase) return false;
  return ` ${haystack} `.includes(` ${phrase} `);
}

export function regionChain(regionId) {
  const chain = [];
  const seen = new Set();
  let current = regionId;
  while (current && REGIONS.has(current) && !seen.has(current)) {
    seen.add(current);
    chain.push(current);
    current = REGIONS.get(current).parents[0] || null;
  }
  return chain;
}

export function resolveRegion(value) {
  const normalized = normalizeLocation(value);
  if (!normalized) return null;

  let best = null;
  for (const region of REGION_DEFS) {
    for (const keyword of NORMALIZED_KEYWORDS.get(region.id)) {
      if (keyword.length < 4) continue;
      if (!containsPhrase(normalized, keyword)) continue;
      if (!best || keyword.length > best.length) best = { id: region.id, length: keyword.length };
      break;
    }
  }
  return best ? best.id : null;
}

export function locationMatches(rawLocation, filterValue) {
  const value = String(filterValue ?? '');
  if (!value || value === ALL_LOCATIONS) return true;

  if (value.startsWith(REGION_PREFIX)) {
    const regionId = value.slice(REGION_PREFIX.length);
    const region = resolveRegion(rawLocation);
    if (!region) return false;
    return regionChain(region).includes(regionId) || regionChain(regionId).includes(region);
  }

  if (value.startsWith(PLACE_PREFIX)) {
    return normalizeLocation(rawLocation) === value.slice(PLACE_PREFIX.length);
  }

  return (
    normalizeLocation(rawLocation) === normalizeLocation(value) ||
    resolveRegion(rawLocation) === normalizeLocation(value)
  );
}

function collectPlaces(locations) {
  const places = new Map();
  for (const location of locations) {
    const key = normalizeLocation(location);
    if (!key) continue;
    const label = String(location).trim();
    const existing = places.get(key);
    if (existing) {
      existing.count += 1;
      existing.variants.set(label, (existing.variants.get(label) || 0) + 1);
      continue;
    }
    places.set(key, {
      value: `${PLACE_PREFIX}${key}`,
      key,
      label,
      variants: new Map([[label, 1]]),
      regionId: resolveRegion(label),
      count: 1,
    });
  }

  for (const place of places.values()) {
    place.label = [...place.variants.entries()].sort((a, b) => b[1] - a[1])[0][0];
    delete place.variants;
  }
  return places;
}

export function buildLocationOptions(locations) {
  const places = [...collectPlaces(locations).values()];

  const groups = REGION_DEFS.map((region) => {
    const inRegion = places.filter((p) => regionChain(p.regionId).includes(region.id));
    return {
      regionId: region.id,
      count: inRegion.reduce((sum, p) => sum + p.count, 0),
      places: inRegion
        .filter((p) => p.regionId === region.id)
        .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label)),
    };
  }).filter((group) => group.count > 0);

  const grouped = new Set(groups.flatMap((g) => g.places.map((p) => p.key)));
  const ungrouped = places
    .filter((p) => !grouped.has(p.key))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));

  return { groups, ungrouped, total: places.reduce((sum, p) => sum + p.count, 0) };
}

export function knownPlaceOptions() {
  const options = new Set();
  for (const region of REGION_DEFS) {
    for (const keyword of region.keywords) {
      if (keyword.length < 6) continue;
      options.add(keyword.replace(/\b[a-z]/g, (c) => c.toUpperCase()));
    }
  }
  return [...options].sort((a, b) => a.localeCompare(b));
}
