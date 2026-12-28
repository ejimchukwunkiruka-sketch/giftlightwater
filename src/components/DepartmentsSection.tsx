import { useState } from 'react';
import { Download, Maximize2 } from 'lucide-react';
import {
  DEPARTMENTS,
  DepartmentItem,
  FACTORY_PHOTOS,
} from '../data/factoryData';
import { downloadImage } from '../utils/download';
import { SafeImage } from './SafeImage';

interface DepartmentsSectionProps {
  onOpenPhoto: (photoId: string) => void;
  highlightedDeptId: string | null;
}

type DeptFilter = 'all' | DepartmentItem['category'];

const FILTER_OPTIONS: { id: DeptFilter; label: string }[] = [
  { id: 'all', label: 'All Areas' },
  { id: 'front-office', label: 'Front Office' },
  { id: 'production', label: 'Production' },
  { id: 'distribution', label: 'Store & Dispatch' },
  { id: 'utilities', label: 'Management & QC' },
];

export function DepartmentsSection({
  onOpenPhoto,
  highlightedDeptId,
}: DepartmentsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<DeptFilter>('all');

  const filteredDepartments =
    activeFilter === 'all'
      ? DEPARTMENTS
      : DEPARTMENTS.filter((dept) => dept.category === activeFilter);

  const handleDownloadForPhoto = (photoId: string) => {
    const photo = FACTORY_PHOTOS.find((item) => item.id === photoId);
    if (photo) {
      downloadImage(photo.imageUrl, photo.downloadName);
    }
  };

  return (
    <section id="departments" className="py-16 bg-white border-b border-slate-200/90">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm text-[#0f4c81] font-medium mb-2">Inside the Compound</p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-950">
              Departments &amp; Production Workflow
            </h2>
            <p className="mt-2.5 text-base text-slate-600 leading-relaxed">
              Explore close-up views of every team at work, from the open gate and cashier window
              through each step of the bottled and sachet water production lines.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-1 p-1 bg-[#f4f7fb] border border-slate-200 rounded-lg self-start lg:self-auto"
            role="tablist"
            aria-label="Filter factory departments"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#0f4c81] shadow-sm'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredDepartments.map((dept) => {
            const isHighlighted = highlightedDeptId === dept.id;
            return (
              <article
                key={dept.id}
                id={dept.id}
                className={`rounded-xl border bg-white overflow-hidden transition-colors scroll-mt-24 flex flex-col ${
                  isHighlighted ? 'border-[#1d4ed8] ring-2 ring-[#1d4ed8]/20' : 'border-slate-200'
                }`}
              >
                <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden group">
                  <button
                    type="button"
                    onClick={() => onOpenPhoto(dept.photoId)}
                    className="block w-full h-full cursor-zoom-in text-left"
                    aria-label={`Open fullscreen photo for ${dept.title}`}
                  >
                    <SafeImage
                      src={dept.imageUrl}
                      alt={dept.title}
                      className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                    />
                  </button>

                  <div className="absolute right-3 bottom-3 flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onOpenPhoto(dept.photoId)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950/75 hover:bg-slate-950 text-white text-xs font-medium backdrop-blur-xs transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      Zoom
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownloadForPhoto(dept.photoId)}
                      className="inline-flex items-center justify-center p-1.5 rounded-lg bg-slate-950/75 hover:bg-slate-950 text-white backdrop-blur-xs transition-colors cursor-pointer"
                      aria-label={`Download ${dept.title} picture`}
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-1.5">
                    <span className="font-mono font-medium text-[#0f4c81]">{dept.number}</span>
                    <span aria-hidden="true">·</span>
                    <span>{dept.categoryLabel}</span>
                  </div>

                  <h3 className="text-xl font-semibold text-slate-950">{dept.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mt-2">{dept.description}</p>

                  <ol className="mt-4 pt-4 border-t border-slate-100 space-y-2.5 flex-1">
                    {dept.steps.map((step, index) => (
                      <li key={step} className="flex items-start gap-3 text-sm text-slate-700">
                        <span className="font-mono text-xs font-medium text-[#0f4c81] tabular-nums mt-0.5 shrink-0">
                          {index + 1}.
                        </span>
                        <span className="leading-snug">{step}</span>
                      </li>
                    ))}
                  </ol>

                  {dept.hygieneNote && (
                    <p className="mt-4 pt-3 border-t border-slate-100 text-xs font-medium text-[#0f4c81]">
                      {dept.hygieneNote}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
