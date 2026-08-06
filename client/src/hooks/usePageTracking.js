import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { initAnalytics, trackPageView } from '../lib/analytics';

export function usePageTracking() {
  const location = useLocation();
  const initRef = useRef(false);

  useEffect(() => {
    if (!initRef.current) {
      initRef.current = true;
      initAnalytics();
    }
    trackPageView(location.pathname + location.search);
  }, [location.pathname, location.search]);
}
