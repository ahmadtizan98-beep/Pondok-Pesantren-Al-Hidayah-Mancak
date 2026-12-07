import React, { useState, useEffect } from 'react';
import { Menu, X, UserCheck, ShieldCheck } from 'lucide-react';
import { getStoredSettings } from '../data/psbStore';
import { SettingsPesantren } from '../types';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenAdmin: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, onOpenAdmin }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [settings, setSettings] = useState<SettingsPesantren>(getStoredSettings());

  useEffect(() => {
    const handleUpdate = () => {
      setSettings(getStoredSettings());
    };
    window.addEventListener('alhidayah_settings_updated', handleUpdate);
    return () => window.removeEventListener('alhidayah_settings_updated', handleUpdate);
  }, []);

  const navItems = [
    { id: 'beranda', label: 'Beranda' },
    { id: 'profil', label: 'Profil' },
    { id: 'program', label: 'Program Pendidikan' },
    { id: 'psb', label: 'PSB Online' },
    { id: 'berita', label: 'Berita & Kajian' },
    { id: 'galeri', label: 'Galeri & Video' },
    { id: 'kontak', label: 'Kontak & Lokasi' },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-6 h-20">
          
          {/* Zone 1: Official Logo & Brand Wordmark */}
          <div className="flex items-center gap-3 shrink-0">
            <button 
              onClick={() => handleNavClick('beranda')}
              className="text-left group flex items-center gap-3 cursor-pointer"
            >
              <div className="w-12 h-12 rounded-full overflow-hidden shadow-sm border-2 border-emerald-700 bg-white p-0.5 shrink-0 group-hover:scale-105 transition-transform">
                <img 
                  src={settings.logoUrl || '/assets/aistudio/logo_ig_4055f735.jpg'} 
                  alt="Logo Pondok Pesantren Al-Hidayah Mancak" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <span className="block text-base sm:text-lg font-serif font-bold tracking-tight text-emerald-950 whitespace-nowrap">
                  {settings.namaPendek || 'Ponpes Al-Hidayah Mancak'}
                </span>
                <span className="block text-[11px] text-stone-500 font-sans tracking-wide">
                  SMP IT & SMA IT Al-Hidayah · Mancak Serang
                </span>
              </div>
            </button>
          </div>

          {/* Zone 2: Navigation Links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-5 text-sm font-medium text-stone-700">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`transition-colors whitespace-nowrap cursor-pointer py-1 relative ${
                  activeTab === item.id 
                    ? 'text-emerald-800 font-semibold' 
                    : 'text-stone-600 hover:text-emerald-700'
                }`}
              >
                {item.label}
                {activeTab === item.id && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-emerald-700 rounded-full" />
                )}
              </button>
            ))}
          </nav>

          {/* Zone 3: Primary Action & Quick Tools */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <button
              onClick={() => handleNavClick('psb')}
              className="px-4 py-2.5 text-xs font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg shadow-sm transition-colors whitespace-nowrap flex items-center gap-2 cursor-pointer"
            >
              <UserCheck className="w-4 h-4 text-amber-300" />
              <span>Daftar PSB 2026</span>
            </button>

            <button
              onClick={onOpenAdmin}
              title="Panel Pengurus / Admin PSB & Pengaturan"
              className="px-2.5 py-2 text-xs font-medium text-stone-500 hover:text-emerald-800 hover:bg-emerald-50 rounded-lg border border-stone-200 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              <span className="hidden xl:inline">Portal Admin</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => handleNavClick('psb')}
              className="px-3 py-1.5 text-xs font-semibold text-white bg-emerald-800 rounded-md whitespace-nowrap"
            >
              PSB 2026
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-stone-600 hover:text-emerald-800 hover:bg-stone-100 cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-stone-200 bg-white px-4 pt-3 pb-6 shadow-xl animate-in slide-in-from-top-2">
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  activeTab === item.id 
                    ? 'bg-emerald-50 text-emerald-800 font-semibold' 
                    : 'text-stone-700 hover:bg-stone-50'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-3 mt-2 border-t border-stone-100 flex flex-col gap-2">
              <button
                onClick={() => {
                  onOpenAdmin();
                  setMobileMenuOpen(false);
                }}
                className="w-full text-center px-4 py-2.5 text-xs font-medium text-stone-700 bg-stone-100 hover:bg-stone-200 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                <span>Panel Pengurus & Pengaturan Website</span>
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
