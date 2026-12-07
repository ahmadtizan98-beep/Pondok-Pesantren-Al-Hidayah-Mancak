import React, { useState } from 'react';
import { BookOpen, Calendar, Eye, Newspaper, Search, User, X, Share2, Sparkles } from 'lucide-react';
import { getStoredBerita } from '../data/psbStore';
import { BeritaArtikel } from '../types';

export const NewsSection: React.FC = () => {
  const [articles, setArticles] = useState<BeritaArtikel[]>(getStoredBerita());
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArticle, setSelectedArticle] = useState<BeritaArtikel | null>(null);

  const categories = ['Semua', 'Kegiatan Pondok', 'Kajian Keislaman', 'Prestasi Santri', 'Info Resmi PSB'];

  const filteredArticles = articles.filter((art) => {
    const matchCat = selectedCategory === 'Semua' || art.kategori === selectedCategory;
    const matchQuery = 
      art.judul.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.ringkasan.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.penulis.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchQuery;
  });

  return (
    <section className="py-12 sm:py-16 bg-stone-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 tracking-wider uppercase mb-2">
            <Newspaper className="w-4 h-4 text-emerald-700" />
            <span>Pusat Publikasi & Literasi</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 tracking-tight">
            Berita Kegiatan & Kajian Keislaman
          </h1>
          <p className="mt-3 text-stone-600 text-sm sm:text-base leading-relaxed">
            Dokumentasi dinamika kegiatan harian santri, khutbah asatidz, prestasi santri, dan pengumuman resmi Pondok Pesantren Al-Hidayah Mancak.
          </p>
        </div>

        {/* Search & Categories Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          
          {/* Category Filter */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-emerald-900 text-amber-300 shadow-xs'
                    : 'bg-white text-stone-700 hover:bg-stone-200/70 border border-stone-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari judul atau topik..."
              className="w-full bg-white border border-stone-300 rounded-xl pl-9 pr-4 py-2 text-xs text-stone-800 focus:outline-emerald-800"
            />
          </div>

        </div>

        {/* Articles Grid */}
        {filteredArticles.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-stone-200 p-8">
            <p className="text-stone-500 text-sm">Tidak ada artikel yang cocok dengan pencarian &quot;{searchQuery}&quot;.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                onClick={() => setSelectedArticle(article)}
                className="bg-white rounded-2xl overflow-hidden border border-stone-200/80 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col group"
              >
                <div className="h-52 bg-stone-200 overflow-hidden relative">
                  <img
                    src={article.gambar}
                    alt={article.judul}
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-emerald-950/80 backdrop-blur-xs text-amber-300 text-[10px] font-semibold px-2.5 py-1 rounded-md">
                    {article.kategori}
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    {/* Unboxed metadata per zero-pill discipline */}
                    <div className="flex items-center gap-2 text-[11px] text-stone-500 mb-2">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-stone-400" />
                        {article.tanggal}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="flex items-center gap-1">
                        <User className="w-3 h-3 text-stone-400" />
                        {article.penulis}
                      </span>
                    </div>

                    <h3 className="font-serif font-bold text-stone-900 text-lg leading-snug group-hover:text-emerald-800 transition-colors">
                      {article.judul}
                    </h3>

                    <p className="text-xs text-stone-600 line-clamp-3 mt-2 leading-relaxed">
                      {article.ringkasan}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs text-emerald-800 font-semibold">
                    <span>Baca Selengkapnya</span>
                    <span className="flex items-center gap-1 text-stone-400 font-normal">
                      <Eye className="w-3 h-3" />
                      {article.dibaca}x dibaca
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

      </div>

      {/* ARTICLE READING MODAL */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
          <div className="relative bg-white w-full max-w-3xl rounded-3xl shadow-2xl border border-stone-200 overflow-hidden my-8 animate-in fade-in zoom-in-95">
            
            <div className="relative h-64 sm:h-80 bg-stone-900">
              <img
                src={selectedArticle.gambar}
                alt={selectedArticle.judul}
                className="w-full h-full object-cover opacity-90"
                referrerPolicy="no-referrer"
              />
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 bg-black/60 hover:bg-black/90 text-white p-2 rounded-full transition-colors cursor-pointer"
                aria-label="Tutup Artikel"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-6 right-6 text-white">
                <span className="bg-amber-400 text-emerald-950 font-bold text-[10px] px-2.5 py-1 rounded uppercase tracking-wider">
                  {selectedArticle.kategori}
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6 max-h-[60vh] overflow-y-auto">
              <div>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 leading-tight">
                  {selectedArticle.judul}
                </h2>

                <div className="flex flex-wrap items-center gap-3 text-xs text-stone-500 mt-3 pt-3 border-t border-stone-200">
                  <span>Ditulis oleh: <strong>{selectedArticle.penulis}</strong></span>
                  <span>·</span>
                  <span>Tanggal: <strong>{selectedArticle.tanggal}</strong></span>
                  <span>·</span>
                  <span>Pondok Pesantren Al-Hidayah Mancak</span>
                </div>
              </div>

              <div className="text-stone-700 text-sm sm:text-base leading-relaxed space-y-4 font-serif">
                {selectedArticle.isi.split('\n\n').map((paragraf, idx) => (
                  <p key={idx} className={idx === 0 ? "first-letter:text-4xl first-letter:font-bold first-letter:float-left first-letter:mr-2 text-stone-800" : ""}>
                    {paragraf}
                  </p>
                ))}
              </div>

              <div className="pt-6 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
                <div className="text-stone-500">
                  Bagikan informasi ini kepada keluarga & masyarakat:
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(`${selectedArticle.judul} - Baca selengkapnya di Website Resmi Ponpes Al-Hidayah Mancak`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white rounded-lg font-semibold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>Bagikan ke WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
