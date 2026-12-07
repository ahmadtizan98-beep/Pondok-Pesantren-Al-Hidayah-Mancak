import React, { useState, useEffect } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { getStoredSettings } from '../data/psbStore';
import { SettingsPesantren } from '../types';

export const FloatingWhatsApp: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [settings, setSettings] = useState<SettingsPesantren>(getStoredSettings());

  useEffect(() => {
    const handleUpdate = () => {
      setSettings(getStoredSettings());
    };
    window.addEventListener('alhidayah_settings_updated', handleUpdate);
    return () => window.removeEventListener('alhidayah_settings_updated', handleUpdate);
  }, []);

  const phone = settings.whatsappPanitia || '6289699389990';

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
      
      {/* Consultation Popup Card */}
      {isOpen && (
        <div className="mb-3 w-72 sm:w-80 bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden animate-in fade-in slide-in-from-bottom-4">
          <div className="bg-emerald-900 text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full overflow-hidden border border-amber-300 bg-white p-0.5 shrink-0">
                <img src={settings.logoUrl || '/assets/aistudio/logo_ig_4055f735.jpg'} alt="Logo" className="w-full h-full object-cover" />
              </div>
              <div>
                <h4 className="text-xs font-bold leading-tight">Konsultasi PSB Al-Hidayah</h4>
                <p className="text-[10px] text-emerald-200">Online · Siap Melayani Calon Wali Santri</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-stone-300 hover:text-white p-1 rounded-md cursor-pointer"
              aria-label="Tutup"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 space-y-3 bg-stone-50 text-xs">
            <p className="text-stone-600 text-[11px] leading-relaxed">
              Assalamu&apos;alaikum. Ada yang bisa kami bantu seputar pendaftaran <strong>SMP IT & SMA IT Al-Hidayah Mancak</strong>?
            </p>

            <a
              href={`https://wa.me/${phone}?text=${encodeURIComponent("Assalamu'alaikum Panitia PSB Ponpes Al-Hidayah Mancak, saya calon wali santri ingin bertanya seputar pendaftaran SMP IT / SMA IT.")}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between p-2.5 bg-white hover:bg-emerald-50 rounded-xl border border-stone-200 transition-colors group"
            >
              <div>
                <span className="font-bold text-stone-900 block group-hover:text-emerald-900">
                  Panitia PSB (WhatsApp Resmi)
                </span>
                <span className="text-[10px] text-stone-500 font-mono">089699389990</span>
              </div>
              <Send className="w-3.5 h-3.5 text-emerald-800 group-hover:translate-x-0.5 transition-transform" />
            </a>

            <a
              href={`https://wa.me/${phone}?text=${encodeURIComponent("Assalamu'alaikum, saya ingin konsultasi biaya dan program asrama Ponpes Al-Hidayah Mancak.")}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between p-2.5 bg-white hover:bg-emerald-50 rounded-xl border border-stone-200 transition-colors group"
            >
              <div>
                <span className="font-bold text-stone-900 block group-hover:text-emerald-900">
                  Konsultasi Program & Biaya
                </span>
                <span className="text-[10px] text-stone-500">SMP IT · SMA IT · Tahfidz</span>
              </div>
              <Send className="w-3.5 h-3.5 text-emerald-800 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>
        </div>
      )}

      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-13 h-13 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-xl hover:shadow-emerald-600/40 flex items-center justify-center transition-all cursor-pointer group hover:scale-105"
        title="Konsultasi WhatsApp: 089699389990"
        aria-label="Konsultasi WhatsApp"
      >
        <MessageCircle className="w-6 h-6 fill-white" />
      </button>

    </div>
  );
};
