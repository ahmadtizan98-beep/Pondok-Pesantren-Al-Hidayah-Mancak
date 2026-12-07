import React, { useState, useEffect } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Award, Sparkles } from 'lucide-react';
import { getStoredSettings } from '../data/psbStore';
import { PONDOK_INFO } from '../data/initialData';
import { SettingsPesantren } from '../types';

interface HeroSectionProps {
  onNavigateToPsb: () => void;
  onNavigateToProfil: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigateToPsb, onNavigateToProfil }) => {
  const [settings, setSettings] = useState<SettingsPesantren>(getStoredSettings());

  useEffect(() => {
    const handleUpdate = () => {
      setSettings(getStoredSettings());
    };
    window.addEventListener('alhidayah_settings_updated', handleUpdate);
    return () => window.removeEventListener('alhidayah_settings_updated', handleUpdate);
  }, []);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-emerald-950 via-emerald-900 to-emerald-950 text-white">
      {/* Background Subtle Pattern */}
      <div 
        className="absolute inset-0 opacity-10 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 lg:pt-16 lg:pb-24">
        
        {/* Top Kicker with Islamic Basmalah & Official Logo */}
        <div className="text-center mb-6">
          <p className="font-arabic text-amber-300 text-2xl sm:text-3xl tracking-wide font-normal mb-3" dir="rtl">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>
          <div className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-wider text-emerald-200 uppercase bg-emerald-800/80 px-4 py-1.5 rounded-full border border-emerald-700/60 shadow-inner">
            <div className="w-5 h-5 rounded-full overflow-hidden border border-amber-300">
              <img src={settings.logoUrl || '/assets/aistudio/logo_ig_4055f735.jpg'} alt="Logo" className="w-full h-full object-cover" />
            </div>
            <span>Penerimaan Santri Baru (PSB) SMP IT & SMA IT Al-Hidayah TA 2026/2027</span>
          </div>
        </div>

        {/* 2-Column Split: Headline & Visual Anchor */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Column 1: Copy & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight leading-[1.18] text-balance">
              Membentuk Generasi <span className="text-amber-300 italic">Qur&apos;ani</span>, Berakhlak Mulia, & Unggul Sains Teknologi
            </h1>

            <p className="text-base sm:text-lg text-emerald-100/90 leading-relaxed font-sans max-w-2xl mx-auto lg:mx-0">
              Pondok Pesantren Al-Hidayah Mancak memadukan kedalaman kajian Kitab Kuning salafiyah, tahfidz Al-Qur&apos;an mutqin, dengan pendidikan formal <strong className="text-amber-300 font-semibold">SMP IT Al-Hidayah</strong> dan <strong className="text-amber-300 font-semibold">SMA IT Al-Hidayah Mancak</strong> serta penguasaan bahasa di Jln. Raya Mancak Km. 02, Kabupaten Serang - Banten.
            </p>

            {/* Trust points */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs text-emerald-200">
              <div className="flex items-center justify-center lg:justify-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>SMP IT & SMA IT Terpadu</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Tahfidz & Kitab Kuning</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Hubungi: {settings.telepon || '089699389990'}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-4">
              <button
                onClick={onNavigateToPsb}
                className="w-full sm:w-auto px-7 py-3.5 text-sm font-semibold text-emerald-950 bg-amber-400 hover:bg-amber-300 rounded-xl shadow-lg hover:shadow-amber-400/20 transition-all flex items-center justify-center gap-2.5 cursor-pointer whitespace-nowrap"
              >
                <span>Daftar PSB Online 2026</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onNavigateToProfil}
                className="w-full sm:w-auto px-6 py-3.5 text-sm font-medium text-emerald-100 hover:text-white bg-emerald-800/80 hover:bg-emerald-800 rounded-xl border border-emerald-700/80 transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <BookOpen className="w-4 h-4 text-emerald-300" />
                <span>Profil & Jenjang Pendidikan</span>
              </button>
            </div>

          </div>

          {/* Column 2: Visual Anchor Campus Photo with Logo Emblem */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-emerald-700/50 group bg-emerald-900/40">
              <img
                src="/src/assets/images/ponpes_hero_building_1796670008872.jpg"
                alt="Kampus Pondok Pesantren Al-Hidayah Mancak Serang Banten"
                className="w-full h-[360px] sm:h-[420px] object-cover group-hover:scale-102 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />
              
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <div className="flex items-center gap-2 text-xs font-semibold text-amber-300 mb-1">
                  <Award className="w-4 h-4" />
                  <span>Kampus Pesantren Boarding School</span>
                </div>
                <p className="text-sm font-serif font-semibold">
                  {settings.nama || 'Pondok Pesantren Al-Hidayah Mancak'}
                </p>
                <p className="text-xs text-stone-300 mt-0.5">
                  {settings.alamat || 'Jln. Raya Mancak Km 02, Mancak, Kab. Serang, Banten'}
                </p>
              </div>
            </div>

            {/* Official Logo Floating Badge */}
            <div className="absolute -top-4 -right-2 bg-white text-emerald-950 p-2 sm:p-2.5 rounded-2xl shadow-xl border-2 border-amber-400 flex items-center gap-3">
              <div className="w-11 h-11 rounded-full overflow-hidden border border-emerald-800 shrink-0 bg-white">
                <img 
                  src={settings.logoUrl || '/assets/aistudio/logo_ig_4055f735.jpg'} 
                  alt="Logo Al Hidayah" 
                  className="w-full h-full object-cover" 
                />
              </div>
              <div className="text-left pr-2">
                <span className="block text-[10px] text-stone-500 uppercase tracking-wider font-semibold">Jenjang Resmi</span>
                <span className="block text-xs font-bold text-emerald-900">SMP IT & SMA IT</span>
              </div>
            </div>
          </div>

        </div>

        {/* Stats Strip */}
        <div className="mt-14 pt-8 border-t border-emerald-800/80 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          <div className="p-4 rounded-xl bg-emerald-900/40 border border-emerald-800/50">
            <div className="font-mono text-2xl sm:text-3xl font-bold text-amber-400 tabular-nums">
              {PONDOK_INFO.statistik.santriMukim}+
            </div>
            <div className="text-xs text-emerald-200 mt-1 font-medium">Santri Mukim Aktif</div>
            <div className="text-[11px] text-emerald-400/80">SMP IT & SMA IT</div>
          </div>

          <div className="p-4 rounded-xl bg-emerald-900/40 border border-emerald-800/50">
            <div className="font-mono text-2xl sm:text-3xl font-bold text-amber-400 tabular-nums">
              {PONDOK_INFO.statistik.alumni}+
            </div>
            <div className="text-xs text-emerald-200 mt-1 font-medium">Alumni Berprestasi</div>
            <div className="text-[11px] text-emerald-400/80">PTN, Kedinasan & Timur Tengah</div>
          </div>

          <div className="p-4 rounded-xl bg-emerald-900/40 border border-emerald-800/50">
            <div className="font-mono text-2xl sm:text-3xl font-bold text-amber-400 tabular-nums">
              {PONDOK_INFO.statistik.asatidz}
            </div>
            <div className="text-xs text-emerald-200 mt-1 font-medium">Dewan Asatidz & Guru</div>
            <div className="text-[11px] text-emerald-400/80">Bimbingan Pimpinan Pondok</div>
          </div>

          <div className="p-4 rounded-xl bg-emerald-900/40 border border-emerald-800/50">
            <div className="font-mono text-2xl sm:text-3xl font-bold text-amber-400 tabular-nums">
              {PONDOK_INFO.statistik.santriTahfidz30Juz}
            </div>
            <div className="text-xs text-emerald-200 mt-1 font-medium">Hafizh 30 Juz Mutqin</div>
            <div className="text-[11px] text-emerald-400/80">Program Takhassus Qur&apos;an</div>
          </div>
        </div>

      </div>
    </section>
  );
};
