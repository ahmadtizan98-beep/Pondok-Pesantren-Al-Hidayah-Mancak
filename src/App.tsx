/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ArrowRight, 
  Award, 
  BookOpen, 
  Calendar, 
  CheckCircle2, 
  FileText, 
  GraduationCap, 
  Languages, 
  Scroll, 
  Sparkles, 
  UserCheck, 
  Users 
} from 'lucide-react';
import { AdminModal } from './components/AdminModal';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { LeaderWelcome } from './components/LeaderWelcome';
import { Navbar } from './components/Navbar';
import { NewsSection } from './components/NewsSection';
import { PrayerTimesBar } from './components/PrayerTimesBar';
import { ProfileSection } from './components/ProfileSection';
import { PsbSection } from './components/PsbSection';
import { BERITA_DATA, PONDOK_INFO } from './data/initialData';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('beranda');
  const [adminOpen, setAdminOpen] = useState<boolean>(false);

  const navigateTo = (tab: string) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 flex flex-col font-sans">
      
      {/* 1. Real-time Islamic Operational Bar */}
      <PrayerTimesBar />

      {/* 2. Top Bar Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenAdmin={() => setAdminOpen(true)}
      />

      {/* 3. Main Views Content */}
      <main className="flex-1">
        {activeTab === 'beranda' && (
          <div>
            {/* Hero Section */}
            <HeroSection
              onNavigateToPsb={() => navigateTo('psb')}
              onNavigateToProfil={() => navigateTo('profil')}
            />

            {/* Sambutan Pimpinan Pengasuh */}
            <LeaderWelcome onReadMore={() => navigateTo('profil')} />

            {/* Ringkasan Program Unggulan Section */}
            <section className="py-16 sm:py-20 bg-white border-b border-stone-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="text-center max-w-3xl mx-auto mb-12">
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 tracking-wider uppercase mb-2">
                    <Sparkles className="w-4 h-4 text-emerald-700" />
                    <span>Keunggulan Pendidikan Pesantren</span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 tracking-tight">
                    Mengapa Memilih Pondok Pesantren Al-Hidayah?
                  </h2>
                  <p className="mt-3 text-stone-600 text-sm sm:text-base leading-relaxed">
                    Sistem pendidikan terpadu 24 jam yang menyeimbangkan kecerdasan intelektual, kematangan spiritual, dan akhlakul karimah.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  
                  {/* Card 1: Tahfidz */}
                  <div className="bg-stone-50 p-6 rounded-2xl border border-stone-200 space-y-3 group hover:border-emerald-700 transition-colors">
                    <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-900 flex items-center justify-center">
                      <BookOpen className="w-6 h-6 text-emerald-800" />
                    </div>
                    <h3 className="text-lg font-serif font-bold text-stone-900">Tahfidzul Qur&apos;an Mutqin</h3>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      Program intensif hafalan 30 Juz dengan sanad bersambung, bimbingan talaqqi asatidz hafizh, dan evaluasi berkala tasmi&apos; 1 kali duduk.
                    </p>
                    <div className="pt-2 text-xs font-semibold text-emerald-800 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      <span>Target Mutqin Bersanad</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  {/* Card 2: Kitab Kuning */}
                  <div className="bg-stone-50 p-6 rounded-2xl border border-stone-200 space-y-3 group hover:border-emerald-700 transition-colors">
                    <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center">
                      <Scroll className="w-6 h-6 text-amber-800" />
                    </div>
                    <h3 className="text-lg font-serif font-bold text-stone-900">Kajian Kitab Kuning Salaf</h3>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      Mengakar kuat pada tradisi turats: gramatika bahasa Arab (Nahwu-Sharaf), Fiqih madzhab Syafi&apos;i, Hadits, dan adab penuntut ilmu.
                    </p>
                    <div className="pt-2 text-xs font-semibold text-emerald-800 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      <span>Metode Sorogan & Bandongan</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  {/* Card 3: Bilingual */}
                  <div className="bg-stone-50 p-6 rounded-2xl border border-stone-200 space-y-3 group hover:border-emerald-700 transition-colors">
                    <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-900 flex items-center justify-center">
                      <Languages className="w-6 h-6 text-emerald-800" />
                    </div>
                    <h3 className="text-lg font-serif font-bold text-stone-900">Bi&apos;ah Lughowiyyah Aktif</h3>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      Lingkungan asrama berbahasa Arab dan Inggris harian, latihan pidato (Muhadharah 3 Bahasa), dan pembekalan studi luar negeri.
                    </p>
                    <div className="pt-2 text-xs font-semibold text-emerald-800 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      <span>Bahasa Arab & Inggris</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  {/* Card 4: Formal */}
                  <div className="bg-stone-50 p-6 rounded-2xl border border-stone-200 space-y-3 group hover:border-emerald-700 transition-colors">
                    <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-900 flex items-center justify-center">
                      <GraduationCap className="w-6 h-6 text-blue-800" />
                    </div>
                    <h3 className="text-lg font-serif font-bold text-stone-900">SMP IT & SMA IT Terpadu</h3>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      Kurikulum Kemendikbudristek resmi terakreditasi, fasilitas multimedia, laboratorium sains/komputer, dan pembekalan tembus PTN.
                    </p>
                    <div className="pt-2 text-xs font-semibold text-emerald-800 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      <span>Ijazah Formal SMP IT & SMA IT</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>

                </div>

                {/* Callout Action Banner for PSB */}
                <div className="mt-14 bg-gradient-to-r from-emerald-950 via-emerald-900 to-emerald-950 text-white rounded-3xl p-8 sm:p-10 shadow-xl border border-emerald-800">
                  <div className="flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left">
                    <div className="space-y-2">
                      <span className="text-xs uppercase tracking-wider font-semibold text-amber-300">
                        Penerimaan Santri Baru Online 2026/2027
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                        Daftarkan Putra-Putri Anda Sekarang
                      </h3>
                      <p className="text-sm text-emerald-200 max-w-xl">
                        Kuota Gelombang I terbatas 80 santri. Dapatkan kemudahan administrasi dan penempatan asrama representatif.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
                      <button
                        onClick={() => navigateTo('psb')}
                        className="px-6 py-3.5 text-xs sm:text-sm font-semibold text-emerald-950 bg-amber-400 hover:bg-amber-300 rounded-xl shadow-md transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Isi Formulir Online
                      </button>
                      <button
                        onClick={() => navigateTo('program')}
                        className="px-5 py-3.5 text-xs sm:text-sm font-medium text-emerald-100 hover:text-white bg-emerald-800/80 rounded-xl border border-emerald-700 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Lihat Program Pendidikan
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            </section>

            {/* Cuplikan Berita Terbaru Section */}
            <section className="py-16 bg-stone-100/60 border-b border-stone-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 tracking-wider uppercase mb-1">
                      <FileText className="w-4 h-4 text-emerald-700" />
                      <span>Kabar Terkini</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 tracking-tight">
                      Berita & Pengumuman Pesantren
                    </h2>
                  </div>

                  <button
                    onClick={() => navigateTo('berita')}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 hover:text-emerald-950 transition-colors cursor-pointer"
                  >
                    <span>Lihat Semua Artikel</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {BERITA_DATA.slice(0, 3).map((berita) => (
                    <div
                      key={berita.id}
                      onClick={() => navigateTo('berita')}
                      className="bg-white rounded-2xl overflow-hidden border border-stone-200 shadow-xs hover:shadow-md transition-all cursor-pointer group flex flex-col"
                    >
                      <div className="h-44 bg-stone-200 overflow-hidden relative">
                        <img
                          src={berita.gambar}
                          alt={berita.judul}
                          className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-2.5 left-2.5 bg-emerald-950/80 text-amber-300 text-[10px] font-semibold px-2 py-0.5 rounded">
                          {berita.kategori}
                        </div>
                      </div>
                      <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                        <div>
                          <div className="text-[11px] text-stone-500 flex items-center gap-1 mb-1">
                            <Calendar className="w-3 h-3 text-stone-400" />
                            <span>{berita.tanggal}</span>
                          </div>
                          <h3 className="font-serif font-bold text-stone-900 text-base leading-snug group-hover:text-emerald-800 transition-colors">
                            {berita.judul}
                          </h3>
                          <p className="text-xs text-stone-600 line-clamp-2 mt-1">
                            {berita.ringkasan}
                          </p>
                        </div>
                        <span className="text-xs font-semibold text-emerald-800 pt-2 block">
                          Baca Lengkap &rarr;
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            </section>

          </div>
        )}

        {/* Dedicated Section Pages */}
        {activeTab === 'profil' && <ProfileSection />}
        {activeTab === 'program' && <EducationSection />}
        {activeTab === 'psb' && <PsbSection />}
        {activeTab === 'berita' && <NewsSection />}
        {activeTab === 'galeri' && <GallerySection />}
        {activeTab === 'kontak' && <ContactSection />}
      </main>

      {/* 4. Global Floating WhatsApp Button */}
      <FloatingWhatsApp />

      {/* 5. Footer */}
      <Footer
        onNavigate={navigateTo}
        onOpenAdmin={() => setAdminOpen(true)}
      />

      {/* 6. Admin CMS Modal */}
      <AdminModal
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
      />

    </div>
  );
}
