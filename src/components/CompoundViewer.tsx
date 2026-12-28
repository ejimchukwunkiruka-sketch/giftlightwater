import { useState } from 'react';
import {
  ArrowDownRight,
  Download,
  MapPin,
  Maximize2,
  MessageCircle,
  Phone,
  ShoppingBag,
} from 'lucide-react';
import { COMPOUND_MARKERS, CompoundMarker, GalleryPhoto } from '../data/factoryData';
import {
  buildWhatsAppChatUrl,
  downloadImage,
  FACTORY_LOCATION,
  PHONE_TEL_LINK,
} from '../utils/download';
import { SafeImage } from './SafeImage';

interface CompoundViewerProps {
  overviewPhoto: GalleryPhoto;
  onOpenFullscreen: () => void;
  onJumpToDepartment: (departmentId: string) => void;
  onOrderNow: () => void;
}

export function CompoundViewer({
  overviewPhoto,
  onOpenFullscreen,
  onJumpToDepartment,
  onOrderNow,
}: CompoundViewerProps) {
  const [showMarkers, setShowMarkers] = useState(false);
  const [activeMarker, setActiveMarker] = useState<CompoundMarker>(COMPOUND_MARKERS[0]);

  return (
    <section id="home" className="pt-8 sm:pt-10 pb-14 border-b border-slate-200/90">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-7">
          <div className="max-w-3xl">
            <p className="text-sm text-[#0f4c81] font-medium mb-2">
              Pure Sachet Water &amp; Bottled Water · {FACTORY_LOCATION}
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-950 leading-[1.1]">
              Gift &amp; Light Water Factory
            </h1>
            <p className="mt-3.5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              Order pure sachet water and bottled water in bulk in Abakaliki. Fast supply to
              marketers and shops straight from our clean blue-and-white factory compound.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOrderNow}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg bg-[#0f4c81] hover:bg-[#0c3c66] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              Order Now
            </button>

            <a
              href={buildWhatsAppChatUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
            </a>

            <a
              href={PHONE_TEL_LINK}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-white border border-slate-300 text-slate-800 hover:bg-slate-50 text-sm font-medium transition-colors whitespace-nowrap shrink-0"
            >
              <Phone className="w-4 h-4" />
              Call Us
            </a>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-100 overflow-hidden shadow-sm">
          <div className="relative aspect-[16/9] w-full bg-slate-200">
            <button
              type="button"
              onClick={onOpenFullscreen}
              className="block w-full h-full cursor-zoom-in text-left focus-visible:outline-2 focus-visible:outline-[#1d4ed8]"
              aria-label="Open full compound picture in fullscreen zoom view"
            >
              <SafeImage
                src={overviewPhoto.imageUrl}
                alt={overviewPhoto.title}
                className="w-full h-full object-cover"
              />
            </button>

            {showMarkers &&
              COMPOUND_MARKERS.map((marker) => {
                const isSelected = activeMarker.id === marker.id;
                return (
                  <button
                    key={marker.id}
                    type="button"
                    onClick={() => setActiveMarker(marker)}
                    style={{
                      left: `${marker.xPercent}%`,
                      top: `${marker.yPercent}%`,
                    }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center w-8 h-8 rounded-full font-mono text-xs font-semibold shadow-md transition-transform duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                      isSelected
                        ? 'bg-[#0f4c81] text-white scale-115 ring-4 ring-white/80'
                        : 'bg-white/95 text-[#0f4c81] hover:scale-110 ring-2 ring-[#0f4c81]/40'
                    }`}
                    aria-label={`${marker.label}: click for details`}
                    title={marker.label}
                  >
                    {marker.shortTag}
                  </button>
                );
              })}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs sm:text-sm text-slate-500">
            Click the picture to zoom in clearly on workers, signboards, machines, and vehicles.
          </p>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowMarkers((prev) => !prev)}
              className={`inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg text-sm font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                showMarkers
                  ? 'bg-[#e8f1fa] border-[#0f4c81]/30 text-[#0f4c81]'
                  : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <MapPin className="w-4 h-4" />
              {showMarkers ? 'Hide Labels' : 'Show Department Labels'}
            </button>

            <button
              type="button"
              onClick={onOpenFullscreen}
              className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg text-sm font-medium bg-white border border-slate-300 text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Maximize2 className="w-4 h-4" />
              Zoom Fullscreen
            </button>

            <button
              type="button"
              onClick={() => downloadImage(overviewPhoto.imageUrl, overviewPhoto.downloadName)}
              className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg text-sm font-medium bg-[#0f4c81] text-white hover:bg-[#0c3c66] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Download Picture
            </button>
          </div>
        </div>

        {showMarkers && (
          <div className="mt-5 p-5 rounded-xl bg-[#f4f7fb] border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#0f4c81] mb-1">
                <span className="font-mono">Marker {activeMarker.shortTag}</span>
                <span aria-hidden="true">·</span>
                <span>Selected Compound Area</span>
              </div>
              <h2 className="text-lg font-semibold text-slate-900">{activeMarker.label}</h2>
              <p className="text-sm text-slate-600 mt-1 max-w-2xl">{activeMarker.summary}</p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onJumpToDepartment(activeMarker.targetDepartmentId)}
                className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-lg bg-[#0f4c81] text-white text-sm font-medium hover:bg-[#0c3c66] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                View Department
                <ArrowDownRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="font-mono text-2xl sm:text-3xl font-semibold text-slate-950 tabular-nums">
              08
            </p>
            <p className="text-sm text-slate-600 mt-1">Departments incl. Management</p>
          </div>
          <div>
            <p className="font-mono text-2xl sm:text-3xl font-semibold text-slate-950 tabular-nums">
              03
            </p>
            <p className="text-sm text-slate-600 mt-1">Supply mini-buses loading</p>
          </div>
          <div>
            <p className="font-mono text-2xl sm:text-3xl font-semibold text-slate-950 tabular-nums">
              06
            </p>
            <p className="text-sm text-slate-600 mt-1">Sachet &amp; bottled bulk packs</p>
          </div>
          <div>
            <p className="font-mono text-2xl sm:text-3xl font-semibold text-slate-950 tabular-nums">
              100%
            </p>
            <p className="text-sm text-slate-600 mt-1">Blue uniform, net, apron &amp; gloves</p>
          </div>
        </div>
      </div>
    </section>
  );
}
