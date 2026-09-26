import { useState, useEffect, useCallback, useMemo } from 'react';
import { api } from '../lib/api';
import { ALL_LOCATIONS, buildLocationOptions, locationMatches } from '../lib/locations';

export function useGuides() {
  const [guides, setGuides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getGuides();
      setGuides(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const featured = useMemo(() => guides.filter((g) => g.featured), [guides]);

  return { guides, featured, loading, error, reload: load };
}

export function useGuide(slug) {
  const [guide, setGuide] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(() => {
    if (!slug) return;
    setLoading(true);
    setError(null);
    api
      .getGuide(slug)
      .then(({ guide: g, reviews: r }) => {
        setGuide(g);
        setReviews(r || []);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [slug]);

  useEffect(() => {
    load();
  }, [load]);

  return { guide, reviews, loading, error, reload: load };
}

export function useGuideFilters(guides) {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [locationFilter, setLocationFilter] = useState(ALL_LOCATIONS);
  const [languageFilter, setLanguageFilter] = useState('all');

  const locationOptions = useMemo(
    () => buildLocationOptions(guides.map((g) => g.location)),
    [guides]
  );
  const languages = useMemo(
    () => [...new Set(guides.flatMap((g) => g.languages || []))],
    [guides]
  );

  const filtered = guides.filter((guide) => {
    const matchesSearch =
      (guide.name || '').toLowerCase().includes(search.toLowerCase()) ||
      (guide.location || '').toLowerCase().includes(search.toLowerCase()) ||
      (guide.specialization || '').toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === 'all' || guide.type === typeFilter;
    const matchesLocation = locationMatches(guide.location, locationFilter);
    const matchesLanguage =
      languageFilter === 'all' || (guide.languages || []).includes(languageFilter);
    return matchesSearch && matchesType && matchesLocation && matchesLanguage;
  });

  return {
    search,
    setSearch,
    typeFilter,
    setTypeFilter,
    locationFilter,
    setLocationFilter,
    languageFilter,
    setLanguageFilter,
    filtered,
    locationOptions,
    languages,
  };
}
