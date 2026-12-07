import React, { useState } from 'react';
import { Camera, Play, Video, X, Maximize2, Sparkles } from 'lucide-react';
import { getStoredGaleri } from '../data/psbStore';
import { GaleriItem } from '../types';

export const GallerySection: React.FC = () => {
  const [items] = useState<GaleriItem[]>(getStoredGaleri());
  const [activeCategory, setActiveCategory] = useState<string>('Semua');
  const [activeItem, setActiveItem] = useState<GaleriItem | null>(null);

  const categories = ['Semua', 'Kegiatan Belajar', 'Ibadah & Tahfidz', 'Fasilitas Pondok', 'Video Profil'];

  const filteredItems = items.filter((item) => {
    if (activeCategory === 'Semua') return true;
    if (activeCategory === 'Video Profil') return item.tipe === 'video';
    return item.kategori === activeCategory;
  });

  return (
    <section className="py-12 sm:py-16 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 tracking-wider uppercase mb-2">
            <Camera className="w-4 h-4 text-emerald-700" />
            <span>Dokumentasi Kehidupan Santri</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 tracking-tight">
            Galeri Foto & Video Profil Pesantren
          </h1>
          <p className="mt-3 text-stone-600 text-sm sm:text-base leading-relaxed">
            Menyaksikan langsung suasana belajar mengajar, kedamaian ibadah, dan keasrian kampus Pondok Pesantren Al-Hidayah Mancak di kaki perbukitan Serang, Banten.
          </p>
        </div>

        {/* Categories Bar */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-4 mb-8 border-b border-stone-200 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                activeCategory === cat
                  ? 'bg-emerald-900 text-amber-300 shadow-xs'
                  : 'text-stone-600 hover:text-emerald-800 hover:bg-stone-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveItem(item)}
              className="group relative rounded-2xl overflow-hidden bg-stone-100 border border-stone-200/80 shadow-xs hover:shadow-lg transition-all cursor-pointer"
            >
              <div className="h-64 overflow-hidden relative">
                {item.tipe === 'video' ? (
                  <div className="w-full h-full bg-emerald-950 flex flex-col items-center justify-center text-white relative">
                    <div className="w-16 h-16 rounded-full bg-amber-400 text-emerald-950 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="w-8 h-8 fill-current ml-1" />
                    </div>
                    <span className="text-xs font-semibold mt-3 text-amber-200">Putar Video Profil</span>
                  </div>
                ) : (
                  <img
                    src={item.url}
                    alt={item.judul}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-xs text-white text-[10px] font-semibold px-2 py-0.5 rounded">
                  {item.kategori}
                </div>

                <div className="absolute top-3 right-3 text-white/80 group-hover:text-white">
                  <Maximize2 className="w-4 h-4" />
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h4 className="font-serif font-bold text-base leading-snug text-white group-hover:text-amber-300 transition-colors">
                    {item.judul}
                  </h4>
                  <p className="text-xs text-stone-300 line-clamp-1 mt-1">
                    {item.caption}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* LIGHTBOX MODAL */}
      {activeItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="relative bg-stone-900 w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl border border-stone-800 animate-in fade-in zoom-in-95">
            <button
              onClick={() => setActiveItem(null)}
              className="absolute top-4 right-4 z-10 bg-black/60 hover:bg-black text-white p-2 rounded-full cursor-pointer"
              aria-label="Tutup"
            >
              <X className="w-5 h-5" />
            </button>

            {activeItem.tipe === 'video' ? (
              <div className="aspect-video w-full bg-black">
                <iframe
                  src={activeItem.url}
                  title={activeItem.judul}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="max-h-[70vh] flex items-center justify-center bg-black">
                <img
                  src={activeItem.url}
                  alt={activeItem.judul}
                  className="max-h-[70vh] w-auto max-w-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
            )}

            <div className="p-6 bg-stone-900 text-white space-y-1">
              <span className="text-[11px] text-amber-400 font-semibold uppercase tracking-wider block">
                {activeItem.kategori} · {activeItem.tanggal}
              </span>
              <h3 className="text-lg sm:text-xl font-serif font-bold text-white">
                {activeItem.judul}
              </h3>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed pt-1">
                {activeItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
