import { useEffect } from 'react';

export default function JsonLd({ data }) {
  useEffect(() => {
    const id = `jsonld-${Math.random().toString(36).slice(2, 8)}`;
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = id;
    script.text = JSON.stringify(data);
    document.head.appendChild(script);
    return () => {
      document.getElementById(id)?.remove();
    };
  }, [JSON.stringify(data)]);

  return null;
}
