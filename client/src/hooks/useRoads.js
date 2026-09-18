import { useState, useEffect, useCallback } from 'react';
import { api } from '../lib/api';
import { resolveRoadStatus } from '../lib/constants';

export function useRoads() {
  const [roads, setRoads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getRoads();
      setRoads(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { roads, loading, error, reload: load };
}

export function useRoadFilters(roads) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [regionFilter, setRegionFilter] = useState('all');

  const regions = [...new Set(roads.map((r) => r.region))];

  const filtered = roads.filter((road) => {
    const matchesSearch = (road.name || '').toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || resolveRoadStatus(road) === statusFilter;
    const matchesRegion = regionFilter === 'all' || road.region === regionFilter;
    return matchesSearch && matchesStatus && matchesRegion;
  });

  return {
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    regionFilter,
    setRegionFilter,
    filtered,
    regions,
  };
}
