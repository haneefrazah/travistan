import { useEffect, useState } from 'react';

const FLAG = 'travistan-loader-seen';

export default function RouteLoader() {
  const [visible, setVisible] = useState(() => {
    try {
      return !sessionStorage.getItem(FLAG);
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!visible) return undefined;
    try {
      sessionStorage.setItem(FLAG, '1');
    } catch {
      /* ignore */
    }
    const timer = setTimeout(() => setVisible(false), 1100);
    return () => clearTimeout(timer);
  }, [visible]);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[70] bg-[#12151E] flex flex-col items-center justify-center gap-6 loader-fade">
      <img src="/img/logo-128.png" alt="Travistan" className="w-14 h-14 object-contain" />
      <svg width="180" height="20" viewBox="0 0 180 20" aria-hidden="true">
        <path
          d="M4 16 L40 4 L70 12 L110 4 L176 14"
          fill="none"
          stroke="#E8A020"
          strokeWidth="2"
          strokeLinecap="round"
          style={{ strokeDasharray: 260, strokeDashoffset: 260, animation: 'loader-draw 0.9s ease forwards' }}
        />
      </svg>
      <style>{`
        @keyframes loader-draw { to { stroke-dashoffset: 0; } }
        .loader-fade { animation: loader-fade 1.1s ease forwards; }
        @keyframes loader-fade { 0%, 70% { opacity: 1; } 100% { opacity: 0; pointer-events: none; } }
        @media (prefers-reduced-motion: reduce) { .loader-fade { animation-duration: 0.3s; } }
      `}</style>
    </div>
  );
}
