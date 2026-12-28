import { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'header' | 'full' | 'banner';
  className?: string;
}

export function PWAInstallButton({
  variant = 'header',
  className = '',
}: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  // Hide automatically when already running as an installed standalone app
  if (isInstalled) return null;

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuide(true);
  };

  const buttonClasses =
    variant === 'full'
      ? `w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[48px] rounded-xl bg-[#0f4c81] hover:bg-[#0c3c66] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${className}`
      : variant === 'banner'
        ? `inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-xl bg-white text-[#0f4c81] hover:bg-sky-50 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${className}`
        : `inline-flex items-center justify-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg border border-[#0f4c81]/30 bg-[#e8f1fa] hover:bg-[#d8e8f7] text-[#0f4c81] text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${className}`;

  return (
    <>
      <button type="button" onClick={handleClick} className={buttonClasses}>
        <Download className="w-4 h-4 shrink-0" />
        <span>Install App</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-[1px]"
          role="dialog"
          aria-modal="true"
          aria-label="Install Gift & Light Water App"
        >
          <div
            className="absolute inset-0"
            onClick={() => setShowGuide(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-full max-w-sm bg-white rounded-2xl border border-slate-200 p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <img
                  src="/pwa-192x192.png"
                  alt="Gift & Light Water icon"
                  className="w-12 h-12 rounded-xl border border-slate-200 shrink-0"
                />
                <div>
                  <h3 className="text-base font-bold text-slate-950">
                    Install Gift &amp; Light Water
                  </h3>
                  <p className="text-xs text-slate-500">
                    Fast offline app on your phone
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
                aria-label="Close install guide"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {isIOS ? (
              <ol className="mt-4 space-y-2.5 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-xs font-bold text-[#0f4c81] mt-0.5">
                    1.
                  </span>
                  <span>
                    Tap the{' '}
                    <span className="inline-flex items-center gap-1 font-semibold text-slate-950">
                      <Share className="w-3.5 h-3.5" /> Share
                    </span>{' '}
                    button in Safari.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-xs font-bold text-[#0f4c81] mt-0.5">
                    2.
                  </span>
                  <span>
                    Scroll down and tap{' '}
                    <strong className="text-slate-950">
                      Add to Home Screen
                    </strong>
                    .
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-xs font-bold text-[#0f4c81] mt-0.5">
                    3.
                  </span>
                  <span>
                    Tap <strong className="text-slate-950">Add</strong> to place{' '}
                    <strong>Gift &amp; Light Water</strong> on your screen.
                  </span>
                </li>
              </ol>
            ) : (
              <ol className="mt-4 space-y-2.5 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-xs font-bold text-[#0f4c81] mt-0.5">
                    1.
                  </span>
                  <span>
                    Open your browser menu (three dots{' '}
                    <strong className="text-slate-950">&#8942;</strong> in
                    Chrome or Edge).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-xs font-bold text-[#0f4c81] mt-0.5">
                    2.
                  </span>
                  <span>
                    Tap <strong className="text-slate-950">Install app</strong>{' '}
                    or{' '}
                    <strong className="text-slate-950">
                      Add to Home screen
                    </strong>
                    .
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-xs font-bold text-[#0f4c81] mt-0.5">
                    3.
                  </span>
                  <span>
                    Confirm <strong className="text-slate-950">Install</strong>{' '}
                    to open anytime, even offline.
                  </span>
                </li>
              </ol>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-5 w-full px-4 py-2.5 min-h-[44px] rounded-lg bg-[#0f4c81] hover:bg-[#0c3c66] text-white text-sm font-semibold cursor-pointer"
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </>
  );
}
