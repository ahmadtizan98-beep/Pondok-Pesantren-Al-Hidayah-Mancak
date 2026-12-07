import React, { useState, useEffect } from 'react';
import { Clock, MapPin, Sparkles } from 'lucide-react';
import { JADWAL_SHOLAT_DEFAULT, MAHFUZHAT_LIST } from '../data/initialData';

export const PrayerTimesBar: React.FC = () => {
  const [mahfuzhatIndex, setMahfuzhatIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setMahfuzhatIndex((prev) => (prev + 1) % MAHFUZHAT_LIST.length);
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  const activeMahfuzhat = MAHFUZHAT_LIST[mahfuzhatIndex];

  return (
    <div className="bg-emerald-950 text-emerald-100 text-xs border-b border-emerald-900/60 py-2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          
          {/* Location & Current Prayer Schedule */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-emerald-200/90">
            <div className="flex items-center gap-1.5 font-medium text-emerald-100">
              <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Mancak, Serang - Banten</span>
            </div>
            
            <span className="hidden sm:inline text-emerald-800" aria-hidden="true">|</span>

            <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto py-0.5 no-scrollbar">
              <span className="text-[11px] uppercase tracking-wider text-emerald-400 font-semibold flex items-center gap-1">
                <Clock className="w-3 h-3 text-emerald-400" />
                Jadwal Sholat:
              </span>
              {JADWAL_SHOLAT_DEFAULT.map((item) => (
                <span key={item.nama} className="whitespace-nowrap text-emerald-100">
                  <span className="text-emerald-300 font-medium">{item.nama}</span>{' '}
                  <span className="font-mono text-white font-semibold">{item.waktu}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Mahfuzhat / Islamic Wisdom Quote */}
          <div className="hidden lg:flex items-center gap-2 text-right">
            <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
            <span className="font-arabic text-amber-200 text-sm font-bold" dir="rtl">
              {activeMahfuzhat.arab}
            </span>
            <span className="text-emerald-300 text-[11px] italic">
              — &quot;{activeMahfuzhat.arti}&quot;
            </span>
          </div>

        </div>
      </div>
    </div>
  );
};
