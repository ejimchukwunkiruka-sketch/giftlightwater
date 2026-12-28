import { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { GalleryPhoto } from '../data/factoryData';
import { downloadImage } from '../utils/download';
import { SafeImage } from './SafeImage';

interface PhotoLightboxProps {
  photos: GalleryPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function PhotoLightbox({
  photos,
  activeIndex,
  onClose,
  onSelectIndex,
}: PhotoLightboxProps) {
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const dragRef = useRef<{ startX: number; startY: number; origX: number; origY: number } | null>(
    null
  );

  const isOpen = activeIndex !== null && photos[activeIndex] !== undefined;
  const activePhoto = isOpen ? photos[activeIndex] : null;

  useEffect(() => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  }, [activeIndex]);

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onSelectIndex((activeIndex + 1) % photos.length);
      if (event.key === 'ArrowLeft')
        onSelectIndex((activeIndex - 1 + photos.length) % photos.length);
      if (event.key === '+' || event.key === '=') setZoom((z) => Math.min(3, Number((z + 0.5).toFixed(1))));
      if (event.key === '-') {
        setZoom((z) => {
          const next = Math.max(1, Number((z - 0.5).toFixed(1)));
          if (next === 1) setOffset({ x: 0, y: 0 });
          return next;
        });
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, photos.length, onClose, onSelectIndex]);

  if (!isOpen || activeIndex === null || !activePhoto) return null;

  const handleZoomIn = () => setZoom((z) => Math.min(3, Number((z + 0.5).toFixed(1))));
  const handleZoomOut = () =>
    setZoom((z) => {
      const next = Math.max(1, Number((z - 0.5).toFixed(1)));
      if (next === 1) setOffset({ x: 0, y: 0 });
      return next;
    });
  const handleResetZoom = () => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (zoom <= 1) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      startX: event.clientX,
      startY: event.clientY,
      origX: offset.x,
      origY: offset.y,
    };
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current || zoom <= 1) return;
    const dx = event.clientX - dragRef.current.startX;
    const dy = event.clientY - dragRef.current.startY;
    setOffset({
      x: dragRef.current.origX + dx,
      y: dragRef.current.origY + dy,
    });
  };

  const handlePointerUp = () => {
    dragRef.current = null;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-slate-950/95 text-white"
      role="dialog"
      aria-modal="true"
      aria-label={activePhoto.title}
    >
      <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-white/10 shrink-0">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-white truncate">{activePhoto.title}</p>
          <p className="text-xs text-slate-300 font-mono tabular-nums">
            {activeIndex + 1} / {photos.length}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleZoomOut}
            disabled={zoom <= 1}
            className="p-2 rounded-lg text-slate-200 hover:bg-white/10 disabled:opacity-40 transition-colors cursor-pointer"
            aria-label="Zoom out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="text-xs font-mono tabular-nums w-12 text-center text-slate-200">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={handleZoomIn}
            disabled={zoom >= 3}
            className="p-2 rounded-lg text-slate-200 hover:bg-white/10 disabled:opacity-40 transition-colors cursor-pointer"
            aria-label="Zoom in"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleResetZoom}
            disabled={zoom === 1 && offset.x === 0 && offset.y === 0}
            className="p-2 rounded-lg text-slate-200 hover:bg-white/10 disabled:opacity-40 transition-colors cursor-pointer"
            aria-label="Reset zoom"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => downloadImage(activePhoto.imageUrl, activePhoto.downloadName)}
            className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 ml-2 rounded-lg bg-[#1d4ed8] hover:bg-[#1e40af] text-white text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Download
          </button>

          <button
            type="button"
            onClick={onClose}
            className="p-2 ml-1 rounded-lg text-slate-200 hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close fullscreen viewer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div
        className={`relative flex-1 overflow-hidden flex items-center justify-center select-none ${
          zoom > 1 ? 'cursor-grab active:cursor-grabbing' : 'cursor-default'
        }`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <div
          className="max-w-full max-h-full p-4 sm:p-8 flex items-center justify-center transition-transform duration-150 ease-out"
          style={{
            transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoom})`,
          }}
        >
          <SafeImage
            src={activePhoto.imageUrl}
            alt={activePhoto.title}
            className="max-h-[74vh] max-w-[92vw] w-auto h-auto rounded-lg shadow-2xl object-contain pointer-events-none"
          />
        </div>

        <button
          type="button"
          onClick={() => onSelectIndex((activeIndex - 1 + photos.length) % photos.length)}
          className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 items-center justify-center rounded-full bg-slate-900/75 hover:bg-slate-800 border border-white/15 text-white transition-colors cursor-pointer"
          aria-label="Previous picture"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={() => onSelectIndex((activeIndex + 1) % photos.length)}
          className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 items-center justify-center rounded-full bg-slate-900/75 hover:bg-slate-800 border border-white/15 text-white transition-colors cursor-pointer"
          aria-label="Next picture"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <div className="px-5 py-3.5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
        <p className="text-sm text-slate-300 max-w-3xl">{activePhoto.caption}</p>
        <div className="flex items-center gap-2 sm:hidden">
          <button
            type="button"
            onClick={() => onSelectIndex((activeIndex - 1 + photos.length) % photos.length)}
            className="px-3 py-2 rounded-lg border border-white/20 text-xs font-medium text-white whitespace-nowrap"
          >
            Previous
          </button>
          <button
            type="button"
            onClick={() => onSelectIndex((activeIndex + 1) % photos.length)}
            className="px-3 py-2 rounded-lg border border-white/20 text-xs font-medium text-white whitespace-nowrap"
          >
            Next
          </button>
          <button
            type="button"
            onClick={() => downloadImage(activePhoto.imageUrl, activePhoto.downloadName)}
            className="px-3 py-2 rounded-lg bg-[#1d4ed8] text-xs font-medium text-white whitespace-nowrap"
          >
            Download
          </button>
        </div>
      </div>
    </div>
  );
}
