import React, { useState, useEffect } from 'react';
import { Quote, ArrowRight, ShieldCheck } from 'lucide-react';
import { getStoredSettings } from '../data/psbStore';
import { SettingsPesantren } from '../types';

interface LeaderWelcomeProps {
  onReadMore: () => void;
}

export const LeaderWelcome: React.FC<LeaderWelcomeProps> = ({ onReadMore }) => {
  const [settings, setSettings] = useState<SettingsPesantren>(getStoredSettings());

  useEffect(() => {
    const handleUpdate = () => {
      setSettings(getStoredSettings());
    };
    window.addEventListener('alhidayah_settings_updated', handleUpdate);
    return () => window.removeEventListener('alhidayah_settings_updated', handleUpdate);
  }, []);

  return (
    <section className="py-16 sm:py-20 bg-stone-100/70 border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Portrait of H. Hidayatullah, S.Pd.I */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative">
              <div className="w-64 h-80 sm:w-80 sm:h-96 rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-stone-200">
                <img
                  src={settings.pimpinanFoto || '/assets/aistudio/Canva_-_download_d49e24f9.png'}
                  alt={settings.pimpinanNama || 'H. Hidayatullah, S.Pd.I'}
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Decorative Frame Element */}
              <div className="absolute -bottom-4 -right-4 sm:-bottom-5 sm:-right-5 bg-emerald-900 text-amber-300 p-3.5 rounded-xl shadow-lg border border-emerald-700/60 max-w-[220px]">
                <div className="text-[11px] text-emerald-200 uppercase tracking-wider font-semibold">Pimpinan Pesantren</div>
                <div className="text-xs font-serif font-bold text-white mt-0.5">{settings.pimpinanNama || 'H. Hidayatullah, S.Pd.I'}</div>
                <div className="text-[10px] text-amber-200/90 mt-0.5">Ponpes Al-Hidayah Mancak</div>
              </div>
            </div>
          </div>

          {/* Welcome Text and Vision Quote */}
          <div className="lg:col-span-7 space-y-5 text-left">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800 uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              <span>Kalimat Sambutan Pimpinan Pesantren</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-stone-900 tracking-tight leading-snug">
              Menjaga Tradisi Salafiyah, Mengembangkan Pendidikan Formal SMP IT & SMA IT
            </h2>

            <div className="relative bg-white p-6 sm:p-7 rounded-2xl border border-stone-200/80 shadow-sm space-y-4">
              <Quote className="w-8 h-8 text-amber-500/40" />
              
              <p className="text-stone-700 text-base sm:text-lg leading-relaxed font-serif italic">
                &ldquo;{settings.pimpinanSambutan || 'Pondok Pesantren Al-Hidayah Mancak mendidik ananda berakhlak mulia melalui perpaduan kokoh kajian kitab kuning, tahfidzul Qur\'an mutqin, serta pendidikan formal SMP IT dan SMA IT Al-Hidayah Mancak yang modern dan berkarakter islami kuat.'}&rdquo;
              </p>

              <div className="pt-3 border-t border-stone-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-stone-600">
                <div>
                  <span className="font-bold text-stone-900 text-sm block font-serif">
                    {settings.pimpinanNama || 'H. Hidayatullah, S.Pd.I'}
                  </span>
                  <span className="text-stone-500">{settings.pimpinanJabatan || 'Pimpinan Pondok Pesantren Al-Hidayah Mancak'}</span>
                </div>
                <div className="text-emerald-800 font-medium">
                  Kp. Cibanteng · Mancak Serang Banten
                </div>
              </div>
            </div>

            <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
              Kami menyambut dengan tangan terbuka kehadiran Bapak dan Ibu calon wali santri untuk bersilaturahmi ke kampus kami di Jln. Raya Mancak Km. 02. Mari bersama-sama membimbing ananda tercinta meraih keselamatan dunia dan kemuliaan akhirat.
            </p>

            <div>
              <button
                onClick={onReadMore}
                className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-800 hover:text-emerald-950 transition-colors group cursor-pointer"
              >
                <span>Pelajari Sejarah, Visi & Program SMP IT / SMA IT</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
