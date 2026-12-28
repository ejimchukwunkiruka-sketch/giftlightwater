import { useEffect, useState } from 'react';

export function SplashScreen() {
  const [phase, setPhase] = useState<'visible' | 'fading' | 'hidden'>(() => {
    if (typeof window === 'undefined') return 'hidden';
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return 'hidden';
    return 'visible';
  });

  useEffect(() => {
    if (phase === 'hidden') return;
    const fadeTimer = window.setTimeout(() => setPhase('fading'), 750);
    const hideTimer = window.setTimeout(() => setPhase('hidden'), 1100);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, [phase]);

  if (phase === 'hidden') return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white text-slate-900 transition-opacity duration-300 ${
        phase === 'fading' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      aria-hidden={phase === 'fading'}
    >
      <div className="flex flex-col items-center text-center px-6">
        <img
          src="/assets/aistudio/IMG-20261228-WA0008_c1535cfb.webp"
          alt="Gift & Light Water Factory logo"
          className="w-56 h-56 sm:w-64 sm:h-64 object-contain"
        />
        <p className="text-sm font-medium text-[#0f4c81] mt-2">
          Abakaliki, Ebonyi State, Nigeria
        </p>
      </div>
    </div>
  );
}
