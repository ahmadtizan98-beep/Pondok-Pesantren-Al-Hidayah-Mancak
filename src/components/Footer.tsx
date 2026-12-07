import React, { useState, useEffect } from 'react';
import { ShieldCheck, MapPin, Phone, Mail } from 'lucide-react';
import { PONDOK_INFO } from '../data/initialData';
import { getStoredSettings } from '../data/psbStore';
import { SettingsPesantren } from '../types';

interface FooterProps {
  onNavigate: (tab: string) => void;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenAdmin }) => {
  const [settings, setSettings] = useState<SettingsPesantren>(getStoredSettings());

  useEffect(() => {
    const handleUpdate = () => {
      setSettings(getStoredSettings());
    };
    window.addEventListener('alhidayah_settings_updated', handleUpdate);
    return () => window.removeEventListener('alhidayah_settings_updated', handleUpdate);
  }, []);

  return (
    <footer className="bg-emerald-950 text-stone-300 border-t border-emerald-900/80 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          
          {/* Col 1: Identity & Motto */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-amber-300 bg-white p-0.5 shrink-0 shadow-sm">
                <img src={settings.logoUrl || '/assets/aistudio/logo_ig_4055f735.jpg'} alt="Logo Resmi" className="w-full h-full object-cover" />
              </div>
              <div>
                <span className="block text-base font-serif font-bold text-white leading-tight">
                  {settings.nama || PONDOK_INFO.nama}
                </span>
                <span className="block text-xs text-amber-400 font-sans tracking-wide">
                  SMP IT & SMA IT Al-Hidayah · Mancak Serang Banten
                </span>
              </div>
            </div>

            <p className="text-xs text-emerald-200/90 leading-relaxed font-sans max-w-sm">
              Lembaga pendidikan Islam terpadu 24 jam dengan unit formal SMP IT & SMA IT Al-Hidayah Mancak, memadukan kajian kitab kuning salafiyah dan tahfidzul Qur&apos;an mutqin.
            </p>

            <div className="pt-2 text-xs text-stone-400 space-y-1 font-mono">
              <div>NSPP Kemenag: <span className="text-emerald-300">{settings.nspp || PONDOK_INFO.nspp}</span></div>
              <div>NPSN SMP IT: <span className="text-emerald-300">{settings.npsnSmp}</span> · NPSN SMA IT: <span className="text-emerald-300">{settings.npsnSma}</span></div>
              <div>Pimpinan: <span className="text-white font-semibold">{settings.pimpinanNama || 'H. Hidayatullah, S.Pd.I'}</span></div>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-amber-300 uppercase tracking-wider font-sans">
              Struktur Menu
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigate('beranda')} className="hover:text-white transition-colors cursor-pointer">
                  Beranda Utama
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('profil')} className="hover:text-white transition-colors cursor-pointer">
                  Profil & Pimpinan
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('program')} className="hover:text-white transition-colors cursor-pointer">
                  SMP IT & SMA IT
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('psb')} className="hover:text-white transition-colors cursor-pointer">
                  PSB Online 2026
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('berita')} className="hover:text-white transition-colors cursor-pointer">
                  Berita & Kajian
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('galeri')} className="hover:text-white transition-colors cursor-pointer">
                  Galeri Foto & Video
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Program Unggulan */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-amber-300 uppercase tracking-wider font-sans">
              Jenjang Pendidikan
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li className="text-white font-medium">SMP IT Al-Hidayah</li>
              <li className="text-white font-medium">SMA IT Al-Hidayah</li>
              <li>Tahfidzul Qur&apos;an 30 Juz</li>
              <li>Kajian Kitab Kuning</li>
              <li>Bi&apos;ah Lughowiyyah</li>
              <li>Boarding School 24 Jam</li>
            </ul>
          </div>

          {/* Col 4: Alamat & Kontak */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-amber-300 uppercase tracking-wider font-sans">
              Kontak Sekretariat
            </h4>
            <div className="text-xs space-y-2 text-stone-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{settings.alamat || PONDOK_INFO.alamat}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="font-mono font-bold text-amber-300">{settings.telepon || '089699389990'}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="font-mono">{settings.email || PONDOK_INFO.email}</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={onOpenAdmin}
                className="inline-flex items-center gap-1.5 text-xs text-emerald-300 hover:text-white bg-emerald-900/80 px-3 py-1.5 rounded-lg border border-emerald-800 transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                <span>Portal Admin & Pengaturan</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright */}
        <div className="pt-8 border-t border-emerald-900/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          <div>
            &copy; 2026 {settings.nama || PONDOK_INFO.nama}. Seluruh hak cipta dilindungi undang-undang.
          </div>
          <div className="flex items-center gap-1 text-[11px] text-stone-500">
            <span>Website Resmi & Sistem Informasi PSB Online · Serang - Banten</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
