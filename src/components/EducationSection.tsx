import React, { useState } from 'react';
import { 
  GraduationCap, 
  BookOpen, 
  Languages, 
  Scroll, 
  Award, 
  Clock, 
  CheckCircle2 
} from 'lucide-react';

export const EducationSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'formal' | 'pesantren' | 'ekskul' | 'jadwal'>('formal');

  const santriDailySchedule = [
    { time: '03.30 - 04.30', activity: 'Qiyamul Lail, Sholat Tahajjud, Doa & Persiapan Sholat Shubuh' },
    { time: '04.30 - 05.30', activity: 'Sholat Shubuh Berjamaah & Kuliah Tujuh Menit (Kultum) Santri' },
    { time: '05.30 - 06.30', activity: 'Halaqah Tahfidzul Qur\'an Pagi & Ziyadah (Setoran Hafalan Baru)' },
    { time: '06.30 - 07.15', activity: 'Mandi Pagi, Sarapan Sehat Bersama & Persiapan Belajar Formal' },
    { time: '07.15 - 12.00', activity: 'Kegiatan Belajar Mengajar Formal (SMP IT & SMA IT Al-Hidayah Mancak)' },
    { time: '12.00 - 13.00', activity: 'Sholat Dzuhur Berjamaah, Makan Siang & Qailulah (Istirahat Singkat)' },
    { time: '13.00 - 15.00', activity: 'Lanjutan Belajar Formal & Pendalaman Praktik Laboratorium / Bahasa' },
    { time: '15.00 - 16.30', activity: 'Sholat Ashar Berjamaah, Pembacaan Al-Ma\'tsurat & Olahraga Sore' },
    { time: '16.30 - 17.30', activity: 'Mandi Sore, Persiapan Menuju Masjid & Tadarus Al-Qur\'an Mandiri' },
    { time: '17.30 - 19.30', activity: 'Sholat Maghrib Berjamaah, Kajian Kitab Kuning (Kutubut Turats) & Isya' },
    { time: '19.30 - 20.30', activity: 'Makan Malam & Belajar Mandiri Terbimbing (Muwanasah Asatidz)' },
    { time: '20.30 - 21.45', activity: 'Muraja\'ah Hafalan Malam / Latihan Pidato (Muhadharah 3 Bahasa)' },
    { time: '22.00 - 03.30', activity: 'Istirahat Malam di Asrama Masing-masing (Pintu Asrama Ditutup)' },
  ];

  return (
    <section className="py-12 sm:py-16 bg-stone-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 tracking-wider uppercase mb-2">
            <GraduationCap className="w-4 h-4 text-emerald-700" />
            <span>Kurikulum Integratif 24 Jam</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 tracking-tight">
            Program Pendidikan SMP IT & SMA IT Al-Hidayah
          </h1>
          <p className="mt-3 text-stone-600 text-sm sm:text-base leading-relaxed">
            Menyelenggarakan jenjang pendidikan formal SMP IT dan SMA IT berbasis asrama yang terintegrasi dengan kajian kitab kuning salafiyah dan tahfidzul Qur&apos;an.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-4 mb-10 border-b border-stone-200 no-scrollbar">
          <button
            onClick={() => setActiveTab('formal')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer flex items-center gap-2 ${
              activeTab === 'formal'
                ? 'bg-emerald-900 text-amber-300 shadow-sm'
                : 'text-stone-600 hover:text-emerald-800 hover:bg-stone-200/60'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>Pendidikan Formal (SMP IT & SMA IT)</span>
          </button>

          <button
            onClick={() => setActiveTab('pesantren')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer flex items-center gap-2 ${
              activeTab === 'pesantren'
                ? 'bg-emerald-900 text-amber-300 shadow-sm'
                : 'text-stone-600 hover:text-emerald-800 hover:bg-stone-200/60'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Kajian Kitab Kuning & Tahfidz</span>
          </button>

          <button
            onClick={() => setActiveTab('ekskul')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer flex items-center gap-2 ${
              activeTab === 'ekskul'
                ? 'bg-emerald-900 text-amber-300 shadow-sm'
                : 'text-stone-600 hover:text-emerald-800 hover:bg-stone-200/60'
            }`}
          >
            <Award className="w-4 h-4" />
            <span>Ekstrakurikuler Santri</span>
          </button>

          <button
            onClick={() => setActiveTab('jadwal')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer flex items-center gap-2 ${
              activeTab === 'jadwal'
                ? 'bg-emerald-900 text-amber-300 shadow-sm'
                : 'text-stone-600 hover:text-emerald-800 hover:bg-stone-200/60'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>Jadwal Harian Santri 24 Jam</span>
          </button>
        </div>

        {/* Tab 1: Pendidikan Formal */}
        {activeTab === 'formal' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Card SMP IT Al-Hidayah Mancak */}
              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-stone-200 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-800 bg-amber-100 px-3 py-1 rounded-md">
                    Jenjang Sekolah Menengah Pertama
                  </span>
                  <span className="text-xs font-mono text-stone-500">NPSN: 69987654</span>
                </div>
                <h3 className="text-2xl font-serif font-bold text-stone-900">
                  SMP IT Al-Hidayah Mancak
                </h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                  Pendidikan jenjang 3 tahun setara SMP yang mengintegrasikan Kurikulum Nasional dengan muatan kepesantrenan terpadu (Islamic Character Building), tahfidz Qur&apos;an, dan dasar tata bahasa Arab.
                </p>
                <div className="space-y-2 pt-2">
                  <span className="text-xs font-bold text-stone-700 uppercase tracking-wider block">Target Lulusan SMP IT:</span>
                  <ul className="text-xs text-stone-600 space-y-1.5">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                      <span>Hafal minimal 5 Juz Al-Qur&apos;an secara tartil dan mutqin</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                      <span>Menguasai kaidah dasar nahwu sharaf (Jurumiyah) dan percakapan bahasa</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                      <span>Nilai akademik sains & matematika siap bersaing melanjutkan ke SMA IT Al-Hidayah</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                      <span>Terbiasa mandiri, disiplin sholat berjamaah tepat waktu, dan birrul walidain</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Card SMA IT Al-Hidayah Mancak */}
              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-stone-200 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-md">
                    Jenjang Sekolah Menengah Atas
                  </span>
                  <span className="text-xs font-mono text-stone-500">NPSN: 69987655</span>
                </div>
                <h3 className="text-2xl font-serif font-bold text-stone-900">
                  SMA IT Al-Hidayah Mancak
                </h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                  Pendidikan tingkat atas terakreditasi resmi dengan peminatan MIPA dan IPS terpadu serta penguatan ilmu agama Islam mendalam yang berorientasi pada kelulusan ke perguruan tinggi favorit (PTN, PTKIN, dan studi ke Timur Tengah).
                </p>
                <div className="space-y-2 pt-2">
                  <span className="text-xs font-bold text-stone-700 uppercase tracking-wider block">Target Lulusan SMA IT:</span>
                  <ul className="text-xs text-stone-600 space-y-1.5">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                      <span>Hafal minimal 10 - 30 Juz Al-Qur&apos;an bersanad</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                      <span>Mampu membaca dan memahami kitab kuning lanjutan (Fathul Qorib, Tafsir Jalalain)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                      <span>Kecakapan aktif pidato dan debat bahasa Arab dan Inggris</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                      <span>Bimbingan intensif tembus seleksi SNBP/SNBT, kedinasan, dan beasiswa internasional</span>
                    </li>
                  </ul>
                </div>
              </div>

            </div>

            {/* Special Callout */}
            <div className="bg-emerald-950 text-white p-6 sm:p-8 rounded-2xl border border-emerald-800">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-8 space-y-3">
                  <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">Program Takhassus Qur&apos;an</span>
                  <h4 className="text-2xl font-serif font-bold text-white">Program Tahfidzul Qur&apos;an 30 Juz Mutqin</h4>
                  <p className="text-sm text-emerald-100/90 leading-relaxed">
                    Terbuka bagi santri SMP IT & SMA IT Al-Hidayah Mancak yang memiliki komitmen menghafal Al-Qur&apos;an 30 juz dengan bimbingan talaqqi asatidz bersanad dan sistem muraja&apos;ah terukur.
                  </p>
                </div>
                <div className="lg:col-span-4 bg-emerald-900/60 p-4 rounded-xl border border-emerald-700/60 text-xs space-y-2">
                  <div className="font-bold text-amber-300">Keunggulan Takhassus:</div>
                  <div className="text-emerald-100">· Halaqah intensif ba&apos;da shubuh & ashar</div>
                  <div className="text-emerald-100">· Tasmi&apos; berkala di depan wali santri</div>
                  <div className="text-emerald-100">· Ijazah Sanad Tahfidz resmi</div>
                  <div className="text-emerald-100">· Keringanan biaya bagi santri berprestasi</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Kitab Kuning */}
        {activeTab === 'pesantren' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              <div className="bg-white p-6 rounded-2xl border border-stone-200 space-y-3">
                <Scroll className="w-8 h-8 text-emerald-800" />
                <h4 className="text-lg font-serif font-bold text-stone-900">Kajian Kitab Kuning Salafiyah</h4>
                <p className="text-stone-600 text-xs leading-relaxed">
                  Santri mempelajari kaidah gramatika bahasa Arab dan cabang ilmu fiqih, akhlak, serta hadits secara bertahap.
                </p>
                <div className="pt-2 border-t border-stone-100 text-xs space-y-1 text-stone-700">
                  <div className="font-semibold text-stone-900">Kitab yang Diajarkan:</div>
                  <div>· Al-Jurumiyah & Al-Imrithi (Nahwu)</div>
                  <div>· Al-Kailani & Al-Maqshud (Sharaf)</div>
                  <div>· Safinatun Naja & Fathul Qorib (Fiqih)</div>
                  <div>· Ta&apos;limul Muta&apos;allim (Adab Penuntut Ilmu)</div>
                  <div>· Riyadhus Shalihin & Bulughul Maram (Hadits)</div>
                  <div>· Tafsir Jalalain (Tafsir Al-Qur&apos;an)</div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-stone-200 space-y-3">
                <BookOpen className="w-8 h-8 text-amber-700" />
                <h4 className="text-lg font-serif font-bold text-stone-900">Tahfidz & Tahsin Bersanad</h4>
                <p className="text-stone-600 text-xs leading-relaxed">
                  Metode bimbingan talaqqi langsung di hadapan musyrif. Fokus pada makharijul huruf, sifat huruf, dan hukum tajwid mutqin.
                </p>
                <div className="pt-2 border-t border-stone-100 text-xs space-y-1 text-stone-700">
                  <div className="font-semibold text-stone-900">Target & Evaluasi:</div>
                  <div>· Ziyadah hafalan harian</div>
                  <div>· Muraja&apos;ah wajib ba&apos;da shubuh & maghrib</div>
                  <div>· Ujian Tasmi&apos; tiap akhir semester</div>
                  <div>· Wisuda Tahfidz tahunan dengan ijazah resmi</div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-stone-200 space-y-3">
                <Languages className="w-8 h-8 text-emerald-700" />
                <h4 className="text-lg font-serif font-bold text-stone-900">Bi&apos;ah Lughowiyyah (2 Bahasa)</h4>
                <p className="text-stone-600 text-xs leading-relaxed">
                  Penciptaan lingkungan aktif berbahasa Arab dan Inggris dalam pergaulan harian santri di asrama dan sekolah.
                </p>
                <div className="pt-2 border-t border-stone-100 text-xs space-y-1 text-stone-700">
                  <div className="font-semibold text-stone-900">Aktivitas Bahasa:</div>
                  <div>· Pemberian kosakata (mufrodat) pagi</div>
                  <div>· Muhadharah (latihan pidato 3 bahasa)</div>
                  <div>· Pekan Bahasa (Arabic & English Week)</div>
                  <div>· Debat ilmiah dan drama bahasa</div>
                </div>
              </div>

            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="rounded-2xl overflow-hidden border border-stone-200 shadow-xs">
                <img
                  src="/src/assets/images/santri_belajar_mengaji_1796670009621.jpg"
                  alt="Kajian Kitab Kuning Santri Putra"
                  className="w-full h-64 object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="p-4 bg-white text-xs text-stone-600">
                  <strong className="block text-stone-900 font-serif text-sm">Halaqah Kitab Kuning Santri</strong>
                  Menjaga tradisi sorogan dan bandongan warisan ulama nusantara.
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden border border-stone-200 shadow-xs">
                <img
                  src="/src/assets/images/santriwati_tahfidz_1796670011624.jpg"
                  alt="Tahfidz Santriwati Al-Hidayah"
                  className="w-full h-64 object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="p-4 bg-white text-xs text-stone-600">
                  <strong className="block text-stone-900 font-serif text-sm">Talaqqi Tahfidz Santriwati</strong>
                  Menghafal firman Allah dengan bimbingan ustadzah bersanad.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Ekstrakurikuler */}
        {activeTab === 'ekskul' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Muhadharah 3 Bahasa', desc: 'Latihan pidato dan khutbah berkala dalam bahasa Arab, Inggris, dan Indonesia untuk melatih mental kepemimpinan santri.', icon: '🎤' },
              { title: 'Hadroh & Seni Shalawat', desc: 'Seni tabuh rebana klasik melantunkan puji-pujian kepada Rasulullah SAW untuk acara haflah dan hari besar Islam.', icon: '🥁' },
              { title: 'Pencak Silat Tapak Suci', desc: 'Olahraga beladiri fisik dan mental untuk menjaga kebugaran, kedisiplinan, dan perlindungan diri santri.', icon: '🥋' },
              { title: 'Pramuka Gugus Depan', desc: 'Kepanduan berjiwa santri yang melatih kemandirian, tali-temali, dan ketangkasan di alam terbuka.', icon: '⛺' },
              { title: 'Seni Kaligrafi Al-Qur\'an', desc: 'Mendalami kaidah khat naskhi, tsuluts, hingga lukisan kaligrafi kontemporer bernilai estetika tinggi.', icon: '✒️' },
              { title: 'Jurnalistik & IT Santri', desc: 'Pelatihan fotografi dakwah, penulisan buletin, desain grafis, dan pemanfaatan teknologi secara positif.', icon: '💻' },
            ].map((ekskul, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-stone-200 shadow-xs space-y-3">
                <div className="text-3xl">{ekskul.icon}</div>
                <h4 className="text-lg font-serif font-bold text-stone-900">{ekskul.title}</h4>
                <p className="text-stone-600 text-xs leading-relaxed">{ekskul.desc}</p>
              </div>
            ))}
          </div>
        )}

        {/* Tab 4: Jadwal Santri 24 Jam */}
        {activeTab === 'jadwal' && (
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-stone-200 max-w-4xl mx-auto shadow-xs">
            <div className="text-center mb-8">
              <Clock className="w-8 h-8 text-emerald-800 mx-auto mb-2" />
              <h3 className="text-2xl font-serif font-bold text-stone-900">
                Jadwal Rutinitas Santri Mukim (24 Jam)
              </h3>
              <p className="text-stone-600 text-xs sm:text-sm mt-1">
                Disiplin waktu teratur membentuk karakter istiqomah, menghargai waktu, dan kemandirian hidup santri.
              </p>
            </div>

            <div className="divide-y divide-stone-100">
              {santriDailySchedule.map((item, index) => (
                <div key={index} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm">
                  <div className="font-mono font-bold text-emerald-900 shrink-0 w-36 sm:w-44 bg-stone-100 px-2.5 py-1 rounded">
                    {item.time}
                  </div>
                  <div className="text-stone-700 flex-1">
                    {item.activity}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
