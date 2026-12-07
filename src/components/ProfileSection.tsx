import React, { useState, useEffect } from 'react';
import { 
  Building2, 
  Compass, 
  FileCheck2, 
  History, 
  Sparkles, 
  Users, 
  CheckCircle2,
  ChevronRight
} from 'lucide-react';
import { DEWAN_ASATIDZ, FASILITAS_DATA, PONDOK_INFO } from '../data/initialData';
import { getStoredSettings } from '../data/psbStore';
import { SettingsPesantren } from '../types';

export const ProfileSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'sejarah' | 'visimisi' | 'asatidz' | 'fasilitas' | 'legalitas'>('sejarah');
  const [selectedFasilitas, setSelectedFasilitas] = useState(FASILITAS_DATA[0]);
  const [settings, setSettings] = useState<SettingsPesantren>(getStoredSettings());

  useEffect(() => {
    const handleUpdate = () => {
      setSettings(getStoredSettings());
    };
    window.addEventListener('alhidayah_settings_updated', handleUpdate);
    return () => window.removeEventListener('alhidayah_settings_updated', handleUpdate);
  }, []);

  return (
    <section className="py-12 sm:py-16 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Official Logo */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="w-16 h-16 rounded-full overflow-hidden mx-auto mb-3 shadow-md border-2 border-emerald-700 p-0.5 bg-white">
            <img src={settings.logoUrl || '/assets/aistudio/logo_ig_4055f735.jpg'} alt="Logo Pesantren" className="w-full h-full object-cover" />
          </div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 tracking-wider uppercase mb-2">
            <Compass className="w-4 h-4 text-emerald-700" />
            <span>Mengenal Lebih Dekat</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 tracking-tight">
            Profil {settings.nama || 'Pondok Pesantren Al-Hidayah Mancak'}
          </h1>
          <p className="mt-3 text-stone-600 text-sm sm:text-base leading-relaxed">
            Penyelenggara Pendidikan Islam Terpadu 24 Jam dengan unit formal <strong>SMP IT Al-Hidayah Mancak</strong> & <strong>SMA IT Al-Hidayah Mancak</strong> serta Program Tahfidzul Qur&apos;an.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-4 mb-10 border-b border-stone-200 no-scrollbar">
          <button
            onClick={() => setActiveTab('sejarah')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer flex items-center gap-2 ${
              activeTab === 'sejarah'
                ? 'bg-emerald-900 text-amber-300 shadow-sm'
                : 'text-stone-600 hover:text-emerald-800 hover:bg-stone-100'
            }`}
          >
            <History className="w-4 h-4" />
            <span>Sejarah & Latar Belakang</span>
          </button>

          <button
            onClick={() => setActiveTab('visimisi')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer flex items-center gap-2 ${
              activeTab === 'visimisi'
                ? 'bg-emerald-900 text-amber-300 shadow-sm'
                : 'text-stone-600 hover:text-emerald-800 hover:bg-stone-100'
            }`}
          >
            <Compass className="w-4 h-4" />
            <span>Visi, Misi & Falsafah</span>
          </button>

          <button
            onClick={() => setActiveTab('asatidz')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer flex items-center gap-2 ${
              activeTab === 'asatidz'
                ? 'bg-emerald-900 text-amber-300 shadow-sm'
                : 'text-stone-600 hover:text-emerald-800 hover:bg-stone-100'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Pimpinan & Dewan Asatidz</span>
          </button>

          <button
            onClick={() => setActiveTab('fasilitas')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer flex items-center gap-2 ${
              activeTab === 'fasilitas'
                ? 'bg-emerald-900 text-amber-300 shadow-sm'
                : 'text-stone-600 hover:text-emerald-800 hover:bg-stone-100'
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>Fasilitas Kampus</span>
          </button>

          <button
            onClick={() => setActiveTab('legalitas')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer flex items-center gap-2 ${
              activeTab === 'legalitas'
                ? 'bg-emerald-900 text-amber-300 shadow-sm'
                : 'text-stone-600 hover:text-emerald-800 hover:bg-stone-100'
            }`}
          >
            <FileCheck2 className="w-4 h-4" />
            <span>Legalitas & Kontak</span>
          </button>
        </div>

        {/* Tab Content: Sejarah */}
        {activeTab === 'sejarah' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4 text-stone-700 leading-relaxed text-sm sm:text-base">
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900">
                Sejarah Perjalanan Pondok Pesantren Al-Hidayah Mancak
              </h2>
              <p>
                Pondok Pesantren Al-Hidayah didirikan di <strong>Jln. Raya Mancak Km. 02, Kampung Cibanteng, Kecamatan Mancak, Kabupaten Serang, Provinsi Banten</strong>. Berawal dari niat tulus mengabdi kepada umat dan membekali generasi muda di wilayah Banten dengan ilmu agama yang kokoh serta pendidikan formal yang bermutu tinggi.
              </p>
              <p>
                Di bawah kepemimpinan <strong>{settings.pimpinanNama || 'H. Hidayatullah, S.Pd.I'}</strong>, pesantren mendirikan unit formal <strong>SMP IT Al-Hidayah Mancak</strong> dan <strong>SMA IT Al-Hidayah Mancak</strong> dengan sistem asrama (boarding school) 24 jam. Kurikulum terintegrasi ini menjamin santri memperoleh ijazah resmi negara sekaligus ijazah sanad kepesantrenan.
              </p>
              <p>
                Kini Al-Hidayah Mancak terus bertumbuh menjadi institusi pendidikan terpercaya di Kabupaten Serang dengan lingkungan asri di perbukitan Mancak, membina santri dari berbagai daerah di Banten, Jakarta, Jawa Barat, dan sekitarnya.
              </p>

              <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200/80 flex items-start gap-3 mt-4">
                <Sparkles className="w-5 h-5 text-emerald-800 shrink-0 mt-0.5" />
                <div className="text-xs text-emerald-900">
                  <strong>Pendidikan Karakter & Adab:</strong> Mengintegrasikan kedalaman ilmu kitab salaf dengan sains teknologi modern, melahirkan santri cerdas, sholeh, dan mandiri.
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden shadow-lg border border-stone-200">
                <img
                  src="/src/assets/images/ponpes_hero_building_1796670008872.jpg"
                  alt="Kompleks Pesantren Al-Hidayah Mancak"
                  className="w-full h-80 sm:h-96 object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="p-4 bg-stone-900 text-white text-xs">
                  <span className="font-semibold block text-amber-300">Kampus Pesantren Boarding School Al-Hidayah Mancak</span>
                  <span className="text-stone-300">{settings.alamat || 'Jln. Raya Mancak Km 02, Kab. Serang - Banten'}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab Content: Visi & Misi */}
        {activeTab === 'visimisi' && (
          <div className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              <div className="bg-stone-50 p-6 sm:p-8 rounded-2xl border border-stone-200 space-y-4">
                <div className="w-10 h-10 rounded-lg bg-emerald-800 text-amber-300 flex items-center justify-center font-bold">
                  V
                </div>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-stone-900">Visi Pesantren</h3>
                <p className="text-stone-700 text-base leading-relaxed font-serif italic">
                  &ldquo;Terwujudnya Lembaga Pendidikan Islam Unggul yang Melahirkan Generasi Berakhlakul Karimah, Hafizh Al-Qur&apos;an, Menguasai Kitab Kuning, serta Berprestasi Akademik Melalui SMP IT dan SMA IT Al-Hidayah Mancak Menuju Kejayaan Umat.&rdquo;
                </p>
              </div>

              <div className="bg-stone-50 p-6 sm:p-8 rounded-2xl border border-stone-200 space-y-4">
                <div className="w-10 h-10 rounded-lg bg-emerald-800 text-amber-300 flex items-center justify-center font-bold">
                  M
                </div>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-stone-900">Misi Pesantren</h3>
                <ul className="space-y-3 text-stone-700 text-sm">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>Menanamkan aqidah salimah berlandaskan Ahlussunnah wal Jama&apos;ah dan keteladanan akhlak mulia.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>Menyelenggarakan pembelajaran SMP IT dan SMA IT berkualitas dengan fasilitas multimedia dan sains modern.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>Membina hafalan Al-Qur&apos;an tartil dan penguasaan kitab kuning klasik secara berkelanjutan.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>Membiasakan pergaulan santri berbahasa Arab dan Inggris di lingkungan asrama.</span>
                  </li>
                </ul>
              </div>

            </div>

            {/* Panca Jiwa */}
            <div className="bg-emerald-950 text-white p-6 sm:p-8 rounded-2xl">
              <h3 className="text-xl font-serif font-bold text-amber-300 mb-6 text-center">
                Panca Jiwa Pondok Pesantren Al-Hidayah Mancak
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {[
                  { num: '01', title: 'Keikhlasan', desc: 'Aktivitas santri dan guru semata-mata mengharap ridha Allah SWT.' },
                  { num: '02', title: 'Kesederhanaan', desc: 'Bersahaja dalam bersikap, berpakaian, dan bersosialisasi.' },
                  { num: '03', title: 'Kemandirian', desc: 'Mampu berdiri di atas kaki sendiri dan terlatih mengurus diri.' },
                  { num: '04', title: 'Ukhuwah', desc: 'Persaudaraan erat laksana satu bangunan yang kokoh.' },
                  { num: '05', title: 'Bebas Terpimpin', desc: 'Kritis dan berwawasan luas di bawah bimbingan syariat.' },
                ].map((jiwa) => (
                  <div key={jiwa.num} className="bg-emerald-900/50 p-4 rounded-xl border border-emerald-800 text-center">
                    <div className="text-amber-400 font-mono text-sm font-bold">{jiwa.num}</div>
                    <div className="font-serif font-bold text-white mt-1 text-base">{jiwa.title}</div>
                    <p className="text-xs text-emerald-200/90 mt-2 leading-relaxed">{jiwa.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab Content: Asatidz */}
        {activeTab === 'asatidz' && (
          <div className="space-y-6">
            <div className="max-w-2xl text-left mb-6">
              <h3 className="text-2xl font-serif font-bold text-stone-900">
                Pimpinan & Dewan Asatidz Ponpes Al-Hidayah
              </h3>
              <p className="text-stone-600 text-sm mt-1">
                Dibimbing oleh pimpinan pondok dan dewan pengajar berdedikasi tinggi dalam mendidik putra-putri Anda.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Leader Card */}
              <div className="bg-stone-50 rounded-2xl overflow-hidden border-2 border-emerald-700 shadow-md">
                <div className="h-64 bg-stone-200 overflow-hidden relative">
                  <img
                    src={settings.pimpinanFoto || '/assets/aistudio/Canva_-_download_d49e24f9.png'}
                    alt={settings.pimpinanNama || 'H. Hidayatullah, S.Pd.I'}
                    className="w-full h-full object-cover object-top"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 right-3 bg-amber-400 text-emerald-950 text-[10px] font-bold px-2.5 py-1 rounded shadow">
                    Pimpinan Pondok
                  </div>
                </div>
                <div className="p-4 space-y-2">
                  <h4 className="font-serif font-bold text-stone-900 text-base leading-snug">
                    {settings.pimpinanNama || 'H. Hidayatullah, S.Pd.I'}
                  </h4>
                  <p className="text-xs text-emerald-800 font-semibold">{settings.pimpinanJabatan || 'Pimpinan Pondok Pesantren Al-Hidayah Mancak'}</p>
                  <p className="text-xs text-stone-500 pt-1 border-t border-stone-200/60">
                    <strong>Pendidikan:</strong> Sarjana Pendidikan Islam (S.Pd.I)
                  </p>
                  <p className="text-xs text-stone-600 italic pt-1 line-clamp-3">
                    &quot;{settings.pimpinanSambutan || 'Membina generasi qurani dan mandiri berbekal iman dan ilmu.'}&quot;
                  </p>
                </div>
              </div>

              {/* Other Teachers */}
              {DEWAN_ASATIDZ.slice(1).map((ustadz) => (
                <div key={ustadz.id} className="bg-stone-50 rounded-2xl overflow-hidden border border-stone-200/80 hover:shadow-md transition-shadow">
                  <div className="h-64 bg-stone-200 overflow-hidden relative">
                    <img
                      src={ustadz.foto}
                      alt={ustadz.nama}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-3 right-3 bg-emerald-900/90 text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded shadow">
                      {ustadz.gelar}
                    </div>
                  </div>
                  <div className="p-4 space-y-2">
                    <h4 className="font-serif font-bold text-stone-900 text-base leading-snug">{ustadz.nama}</h4>
                    <p className="text-xs text-emerald-800 font-medium">{ustadz.jabatan}</p>
                    <p className="text-xs text-stone-500 pt-1 border-t border-stone-200/60">
                      <strong>Pendidikan:</strong> {ustadz.latarPendidikan}
                    </p>
                    <p className="text-xs text-stone-600 italic pt-1">
                      &quot;{ustadz.pesanSingkat}&quot;
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab Content: Fasilitas */}
        {activeTab === 'fasilitas' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            <div className="lg:col-span-5 space-y-2">
              <h3 className="text-xl font-serif font-bold text-stone-900 mb-4">
                Daftar Sarana & Prasarana
              </h3>
              {FASILITAS_DATA.map((fas) => (
                <button
                  key={fas.id}
                  onClick={() => setSelectedFasilitas(fas)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between cursor-pointer ${
                    selectedFasilitas.id === fas.id
                      ? 'bg-emerald-50 border-emerald-700 shadow-xs'
                      : 'bg-stone-50 border-stone-200 hover:bg-stone-100'
                  }`}
                >
                  <div>
                    <span className="block text-sm font-serif font-bold text-stone-900">{fas.nama}</span>
                    <span className="block text-xs text-stone-500 mt-0.5">{fas.kategori} · Kapasitas: {fas.kapasitas}</span>
                  </div>
                  <ChevronRight className={`w-4 h-4 ${selectedFasilitas.id === fas.id ? 'text-emerald-800' : 'text-stone-400'}`} />
                </button>
              ))}
            </div>

            <div className="lg:col-span-7 bg-stone-50 rounded-2xl border border-stone-200 overflow-hidden shadow-sm">
              <div className="h-64 sm:h-80 overflow-hidden relative">
                <img
                  src={selectedFasilitas.gambar}
                  alt={selectedFasilitas.nama}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-xs text-white px-3 py-1 rounded-md text-xs font-medium">
                  {selectedFasilitas.kategori}
                </div>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <h4 className="text-2xl font-serif font-bold text-stone-900">{selectedFasilitas.nama}</h4>
                  <p className="text-xs text-emerald-800 font-semibold mt-1">Daya Tampung: {selectedFasilitas.kapasitas}</p>
                </div>
                <p className="text-stone-700 text-sm leading-relaxed">{selectedFasilitas.deskripsi}</p>
                
                <div className="pt-4 border-t border-stone-200">
                  <span className="text-xs font-semibold text-stone-500 uppercase tracking-wider block mb-2">
                    Keunggulan & Fasilitas Pendukung:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-stone-700">
                    {selectedFasilitas.spesifikasi.map((spec, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* Tab Content: Legalitas */}
        {activeTab === 'legalitas' && (
          <div className="bg-stone-50 p-6 sm:p-8 rounded-2xl border border-stone-200 max-w-4xl mx-auto space-y-6">
            <div className="text-center">
              <FileCheck2 className="w-10 h-10 text-emerald-800 mx-auto mb-2" />
              <h3 className="text-2xl font-serif font-bold text-stone-900">
                Legalitas & Kontak Resmi
              </h3>
              <p className="text-stone-600 text-sm mt-1">
                Pondok Pesantren Al-Hidayah Mancak menyelenggarakan pendidikan formal SMP IT & SMA IT berizin resmi.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-stone-800">
              <div className="p-4 bg-white rounded-xl border border-stone-200">
                <span className="text-xs text-stone-500 block uppercase font-semibold">NSPP Pesantren</span>
                <span className="text-base font-bold font-mono text-emerald-900 mt-1 block">{settings.nspp || PONDOK_INFO.nspp}</span>
                <span className="text-xs text-stone-500 mt-0.5 block">Kementerian Agama RI</span>
              </div>

              <div className="p-4 bg-white rounded-xl border border-stone-200">
                <span className="text-xs text-stone-500 block uppercase font-semibold">Unit Formal</span>
                <span className="text-base font-bold text-emerald-900 mt-1 block">SMP IT & SMA IT Al-Hidayah</span>
                <span className="text-xs text-stone-500 mt-0.5 block">NPSN SMP: {settings.npsnSmp} / SMA: {settings.npsnSma}</span>
              </div>

              <div className="p-4 bg-white rounded-xl border border-stone-200">
                <span className="text-xs text-stone-500 block uppercase font-semibold">Nomor Telepon & WhatsApp Resmi</span>
                <span className="text-base font-bold font-mono text-emerald-900 mt-1 block">{settings.telepon || '089699389990'}</span>
                <span className="text-xs text-stone-500 mt-0.5 block">Layanan Konsultasi Cepat Panitia PSB</span>
              </div>

              <div className="p-4 bg-white rounded-xl border border-stone-200">
                <span className="text-xs text-stone-500 block uppercase font-semibold">Alamat Lokasi Kampus</span>
                <span className="text-xs font-semibold text-stone-800 mt-1 block">{settings.alamat || 'Jln. Raya Mancak Km. 02, Kp. Cibanteng, Serang - Banten'}</span>
                <span className="text-xs text-stone-500 mt-0.5 block">Kecamatan Mancak, Kabupaten Serang</span>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
