import { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2, Images } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/clinicData';
import { ClinicImage } from './ClinicImage';

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [showAllPhotos, setShowAllPhotos] = useState(false);

  const displayedItems = showAllPhotos
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.primary);

  const selectedPhoto: GalleryItem | null =
    selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  return (
    <section id="gallery" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#0E9A8B] mb-2">
              Inside Our Clinic
            </p>
            <h2 className="font-heading font-bold text-[#0A2A43] text-2xl sm:text-4xl tracking-tight [text-wrap:balance]">
              See Elim Dental Clinic in Ongata Rongai
            </h2>
            <p className="mt-3 text-slate-600 text-base leading-relaxed">
              Real photos from our clinic at Macjo Arcade, 3rd Floor, Room 9D along
              Magadi Road — reception, waiting lounge, treatment chair, and building
              entrance.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowAllPhotos((prev) => !prev)}
            className="inline-flex items-center gap-2 self-start sm:self-auto px-4 py-2.5 rounded-xl border border-slate-200 bg-[#F0F7FA] hover:bg-[#E2F1F7] text-[#0A2A43] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Images className="w-4 h-4 text-[#0E9A8B]" aria-hidden="true" />
            <span>
              {showAllPhotos
                ? 'Show Core 6 Photos'
                : `View All ${GALLERY_ITEMS.length} Clinic Photos`}
            </span>
          </button>
        </div>

        {/* Clinic Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {displayedItems.map((item) => {
            const fullIndex = GALLERY_ITEMS.findIndex((g) => g.id === item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedIndex(fullIndex)}
                className="group text-left rounded-2xl overflow-hidden bg-white border border-slate-200/90 shadow-[0_6px_22px_rgba(10,42,67,0.04)] hover:border-[#0E9A8B]/60 transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E9A8B]"
              >
                <div className="relative aspect-4/3 overflow-hidden bg-[#F0F7FA]">
                  <ClinicImage
                    src={item.src}
                    alt={item.alt}
                    title={item.title}
                    className={`w-full h-full ${item.cropClass} transition-transform duration-300 group-hover:brightness-105`}
                  />
                  <div className="absolute top-3 right-3 w-9 h-9 rounded-xl bg-white/90 text-[#0A2A43] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-150 shadow-xs">
                    <Maximize2 className="w-4 h-4" aria-hidden="true" />
                  </div>
                </div>
                <div className="p-4 sm:p-5">
                  <h3 className="font-heading font-semibold text-base text-[#0A2A43]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">{item.caption}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Accessible Lightbox Modal with clean cropped photo aspect */}
      {selectedPhoto && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title}
          className="fixed inset-0 z-50 bg-[#0A2A43]/90 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100">
              <div>
                <h3 className="font-heading font-semibold text-base text-[#0A2A43]">
                  {selectedPhoto.title}
                </h3>
                <p className="text-xs text-slate-500">{selectedPhoto.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                className="w-9 h-9 rounded-xl border border-slate-200 text-[#0A2A43] hover:bg-slate-50 flex items-center justify-center cursor-pointer"
                aria-label="Close gallery preview"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-[#0A2A43] aspect-4/3 max-h-[75vh] overflow-hidden flex items-center justify-center">
              <ClinicImage
                src={selectedPhoto.src}
                alt={selectedPhoto.alt}
                title={selectedPhoto.title}
                className={`w-full h-full ${selectedPhoto.cropClass}`}
              />

              <button
                type="button"
                onClick={() =>
                  setSelectedIndex(
                    (selectedIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                  )
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 hover:bg-white text-[#0A2A43] flex items-center justify-center shadow-md cursor-pointer"
                aria-label="Previous photo"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((selectedIndex + 1) % GALLERY_ITEMS.length)
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 hover:bg-white text-[#0A2A43] flex items-center justify-center shadow-md cursor-pointer"
                aria-label="Next photo"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
