import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/usePWAInstall';

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 lg:bottom-5 left-1/2 -translate-x-1/2 z-[60] flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-600 text-white text-xs sm:text-sm font-medium shadow-lg whitespace-nowrap"
    >
      <WifiOff className="w-4 h-4 shrink-0" />
      <span>Offline Mode — Opening saved app &amp; factory photos</span>
    </div>
  );
}
