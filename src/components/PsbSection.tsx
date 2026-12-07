import React, { useState, useEffect } from 'react';
import { 
  Calculator, 
  Calendar, 
  CheckCircle2, 
  FileCheck, 
  HelpCircle, 
  Printer, 
  Search, 
  Send, 
  Sparkles, 
  UserCheck, 
  UserPlus, 
  X
} from 'lucide-react';
import { JADWAL_GELOMBANG_DATA, PONDOK_INFO } from '../data/initialData';
import { addPendaftaran, generateWhatsAppPSBUrl, getStoredPendaftaran, getStoredSettings } from '../data/psbStore';
import { JenjangPendidikan, PendaftaranPSB, SettingsPesantren } from '../types';

export const PsbSection: React.FC = () => {
  const [subTab, setSubTab] = useState<'formulir' | 'alur' | 'biaya' | 'jadwal' | 'cekStatus'>('formulir');
  const [settings, setSettings] = useState<SettingsPesantren>(getStoredSettings());

  useEffect(() => {
    const handleUpdate = () => {
      setSettings(getStoredSettings());
    };
    window.addEventListener('alhidayah_settings_updated', handleUpdate);
    return () => window.removeEventListener('alhidayah_settings_updated', handleUpdate);
  }, []);

  // Form State
  const [formData, setFormData] = useState({
    jenjang: 'SMP IT Al-Hidayah Mancak' as JenjangPendidikan,
    jalur: 'Reguler' as 'Reguler' | 'Prestasi Tahfidz' | 'Beasiswa Yatim & Dhuafa',
    namaLengkap: '',
    jenisKelamin: 'Laki-laki' as 'Laki-laki' | 'Perempuan',
    nisn: '',
    nik: '',
    tempatLahir: '',
    tanggalLahir: '',
    asalSekolah: '',
    hafalanQurAn: 'Belum ada hafalan khusus',
    namaAyah: '',
    pekerjaanAyah: '',
    namaIbu: '',
    pekerjaanIbu: '',
    noWhatsApp: '',
    alamatLengkap: '',
    catatanKhusus: '',
  });

  const [formError, setFormError] = useState<string | null>(null);
  const [successRegistration, setSuccessRegistration] = useState<PendaftaranPSB | null>(null);

  // Status Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResult, setSearchResult] = useState<PendaftaranPSB | null | 'NOT_FOUND'>(null);

  // Biaya Calculator State
  const [selectedBiayaJenjang, setSelectedBiayaJenjang] = useState<'smp' | 'sma' | 'tahfidz'>('smp');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    // Validation
    if (!formData.namaLengkap.trim()) {
      setFormError('Silakan masukkan nama lengkap calon santri.');
      return;
    }
    if (!formData.nisn.trim()) {
      setFormError('Silakan masukkan nomor NISN calon santri.');
      return;
    }
    if (!formData.namaAyah.trim() && !formData.namaIbu.trim()) {
      setFormError('Silakan isi nama orang tua (Ayah atau Ibu).');
      return;
    }
    if (!formData.noWhatsApp.trim() || formData.noWhatsApp.length < 9) {
      setFormError('Silakan masukkan nomor WhatsApp aktif yang dapat dihubungi panitia.');
      return;
    }
    if (!formData.alamatLengkap.trim()) {
      setFormError('Silakan lengkapi alamat tempat tinggal calon santri.');
      return;
    }

    // Save to store and Firestore
    const registered = await addPendaftaran({
      jenjang: formData.jenjang,
      jalur: formData.jalur,
      namaLengkap: formData.namaLengkap,
      jenisKelamin: formData.jenisKelamin,
      nisn: formData.nisn,
      nik: formData.nik || '-',
      tempatLahir: formData.tempatLahir || 'Serang',
      tanggalLahir: formData.tanggalLahir || '2012-01-01',
      asalSekolah: formData.asalSekolah || 'Sekolah Dasar',
      hafalanQurAn: formData.hafalanQurAn,
      namaAyah: formData.namaAyah || '-',
      pekerjaanAyah: formData.pekerjaanAyah || '-',
      namaIbu: formData.namaIbu || '-',
      pekerjaanIbu: formData.pekerjaanIbu || '-',
      noWhatsApp: formData.noWhatsApp,
      alamatLengkap: formData.alamatLengkap,
      catatanKhusus: formData.catatanKhusus,
    });

    setSuccessRegistration(registered);
  };

  const handleSearchStatus = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    const all = getStoredPendaftaran();
    const cleanQ = searchQuery.trim().toLowerCase();
    const found = all.find(
      (item) =>
        item.noPendaftaran.toLowerCase() === cleanQ ||
        item.nisn.toLowerCase() === cleanQ ||
        item.namaLengkap.toLowerCase().includes(cleanQ)
    );

    if (found) {
      setSearchResult(found);
    } else {
      setSearchResult('NOT_FOUND');
    }
  };

  const handlePrintCard = () => {
    window.print();
  };

  const formatRupiah = (val: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val);
  };

  return (
    <section className="py-12 sm:py-16 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="w-16 h-16 rounded-full overflow-hidden mx-auto mb-3 shadow-md border-2 border-emerald-700 p-0.5 bg-white">
            <img src={settings.logoUrl || '/assets/aistudio/logo_ig_4055f735.jpg'} alt="Logo Al-Hidayah" className="w-full h-full object-cover" />
          </div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 tracking-wider uppercase mb-2">
            <UserCheck className="w-4 h-4 text-emerald-700" />
            <span>Penerimaan Santri Baru Online TA 2026/2027</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 tracking-tight">
            PSB {settings.nama || 'Pondok Pesantren Al-Hidayah Mancak'}
          </h1>
          <p className="mt-3 text-stone-600 text-sm sm:text-base leading-relaxed">
            Pendaftaran Santri Baru Jenjang <strong>SMP IT Al-Hidayah Mancak</strong>, <strong>SMA IT Al-Hidayah Mancak</strong>, & <strong>Program Tahfidz Takhassus</strong> Putra & Putri.
          </p>
          <p className="text-xs text-emerald-800 font-semibold mt-1">
            WhatsApp Panitia PSB: {settings.telepon || '089699389990'}
          </p>
        </div>

        {/* Sub-Tabs */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-4 mb-10 border-b border-stone-200 no-scrollbar">
          <button
            onClick={() => setSubTab('formulir')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer flex items-center gap-2 ${
              subTab === 'formulir'
                ? 'bg-emerald-900 text-amber-300 shadow-sm'
                : 'text-stone-600 hover:text-emerald-800 hover:bg-stone-100'
            }`}
          >
            <UserPlus className="w-4 h-4" />
            <span>Formulir Pendaftaran</span>
          </button>

          <button
            onClick={() => setSubTab('alur')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer flex items-center gap-2 ${
              subTab === 'alur'
                ? 'bg-emerald-900 text-amber-300 shadow-sm'
                : 'text-stone-600 hover:text-emerald-800 hover:bg-stone-100'
            }`}
          >
            <FileCheck className="w-4 h-4" />
            <span>Alur & Syarat Berkas</span>
          </button>

          <button
            onClick={() => setSubTab('biaya')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer flex items-center gap-2 ${
              subTab === 'biaya'
                ? 'bg-emerald-900 text-amber-300 shadow-sm'
                : 'text-stone-600 hover:text-emerald-800 hover:bg-stone-100'
            }`}
          >
            <Calculator className="w-4 h-4" />
            <span>Rincian & Simulasi Biaya</span>
          </button>

          <button
            onClick={() => setSubTab('jadwal')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer flex items-center gap-2 ${
              subTab === 'jadwal'
                ? 'bg-emerald-900 text-amber-300 shadow-sm'
                : 'text-stone-600 hover:text-emerald-800 hover:bg-stone-100'
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>Jadwal Gelombang</span>
          </button>

          <button
            onClick={() => setSubTab('cekStatus')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer flex items-center gap-2 ${
              subTab === 'cekStatus'
                ? 'bg-emerald-900 text-amber-300 shadow-sm'
                : 'text-stone-600 hover:text-emerald-800 hover:bg-stone-100'
            }`}
          >
            <Search className="w-4 h-4" />
            <span>Cek Status Pendaftar</span>
          </button>
        </div>

        {/* Tab 1: Formulir Pendaftaran */}
        {subTab === 'formulir' && (
          <div className="max-w-4xl mx-auto">
            
            {/* Active Gelombang Alert Banner */}
            <div className="mb-8 p-4 bg-emerald-50 rounded-2xl border border-emerald-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-emerald-800 text-amber-300 flex items-center justify-center font-bold">
                  !
                </div>
                <div>
                  <span className="font-bold text-emerald-900 block">Gelombang I TA 2026/2027 Sedang Dibuka</span>
                  <span className="text-emerald-700">Dapatkan kemudahan administrasi & penempatan asrama representatif.</span>
                </div>
              </div>
              <div className="shrink-0 text-emerald-800 font-mono font-bold bg-white px-3 py-1.5 rounded-lg border border-emerald-300">
                Hubungi WA: {settings.telepon || '089699389990'}
              </div>
            </div>

            {/* Registration Form Card */}
            <div className="bg-stone-50 p-6 sm:p-10 rounded-3xl border border-stone-200/90 shadow-xs">
              <form onSubmit={handleFormSubmit} className="space-y-8">
                
                {/* 1. Pilihan Program */}
                <div>
                  <div className="flex items-center gap-2 border-b border-stone-200 pb-2 mb-4">
                    <span className="w-6 h-6 rounded-full bg-emerald-900 text-amber-300 text-xs font-bold flex items-center justify-center">1</span>
                    <h3 className="text-lg font-serif font-bold text-stone-900">Pilihan Jenjang & Jalur Pendidikan</h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                        Pilihan Jenjang Pendidikan <span className="text-red-500">*</span>
                      </label>
                      <select
                        name="jenjang"
                        value={formData.jenjang}
                        onChange={handleInputChange}
                        className="w-full bg-white border border-stone-300 rounded-lg px-3.5 py-2.5 text-sm text-stone-800 focus:outline-emerald-800"
                      >
                        <option value="SMP IT Al-Hidayah Mancak">SMP IT Al-Hidayah Mancak (Boarding)</option>
                        <option value="SMA IT Al-Hidayah Mancak">SMA IT Al-Hidayah Mancak (Boarding)</option>
                        <option value="Program Tahfidz Takhassus">Program Tahfidz Takhassus 30 Juz</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                        Jalur Masuk <span className="text-red-500">*</span>
                      </label>
                      <select
                        name="jalur"
                        value={formData.jalur}
                        onChange={handleInputChange}
                        className="w-full bg-white border border-stone-300 rounded-lg px-3.5 py-2.5 text-sm text-stone-800 focus:outline-emerald-800"
                      >
                        <option value="Reguler">Jalur Reguler (Tes Standar Akademik & Qur&apos;an)</option>
                        <option value="Prestasi Tahfidz">Jalur Prestasi Tahfidz (Minimal 3 Juz / MTQ)</option>
                        <option value="Beasiswa Yatim & Dhuafa">Jalur Beasiswa Yatim & Dhuafa</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* 2. Data Calon Santri */}
                <div>
                  <div className="flex items-center gap-2 border-b border-stone-200 pb-2 mb-4">
                    <span className="w-6 h-6 rounded-full bg-emerald-900 text-amber-300 text-xs font-bold flex items-center justify-center">2</span>
                    <h3 className="text-lg font-serif font-bold text-stone-900">Biodata Calon Santri</h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                        Nama Lengkap Calon Santri <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="namaLengkap"
                        value={formData.namaLengkap}
                        onChange={handleInputChange}
                        placeholder="Contoh: Muhammad Faiz Ramadhan"
                        className="w-full bg-white border border-stone-300 rounded-lg px-3.5 py-2.5 text-sm text-stone-800 focus:outline-emerald-800"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                        Jenis Kelamin <span className="text-red-500">*</span>
                      </label>
                      <div className="flex gap-4 pt-1">
                        <label className="flex items-center gap-2 text-sm text-stone-700 cursor-pointer">
                          <input
                            type="radio"
                            name="jenisKelamin"
                            value="Laki-laki"
                            checked={formData.jenisKelamin === 'Laki-laki'}
                            onChange={handleInputChange}
                            className="text-emerald-800 focus:ring-emerald-800"
                          />
                          <span>Santriwan (Laki-laki)</span>
                        </label>
                        <label className="flex items-center gap-2 text-sm text-stone-700 cursor-pointer">
                          <input
                            type="radio"
                            name="jenisKelamin"
                            value="Perempuan"
                            checked={formData.jenisKelamin === 'Perempuan'}
                            onChange={handleInputChange}
                            className="text-emerald-800 focus:ring-emerald-800"
                          />
                          <span>Santriwati (Perempuan)</span>
                        </label>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                        NISN (Nomor Induk Siswa Nasional) <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="nisn"
                        value={formData.nisn}
                        onChange={handleInputChange}
                        placeholder="10 digit nomor NISN"
                        className="w-full bg-white border border-stone-300 rounded-lg px-3.5 py-2.5 text-sm text-stone-800 focus:outline-emerald-800"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                        NIK Calon Santri (Sesuai KK)
                      </label>
                      <input
                        type="text"
                        name="nik"
                        value={formData.nik}
                        onChange={handleInputChange}
                        placeholder="16 digit NIK"
                        className="w-full bg-white border border-stone-300 rounded-lg px-3.5 py-2.5 text-sm text-stone-800 focus:outline-emerald-800"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                        Asal Sekolah Sebelumnya
                      </label>
                      <input
                        type="text"
                        name="asalSekolah"
                        value={formData.asalSekolah}
                        onChange={handleInputChange}
                        placeholder="Contoh: SDIT / MI / SMP Asal"
                        className="w-full bg-white border border-stone-300 rounded-lg px-3.5 py-2.5 text-sm text-stone-800 focus:outline-emerald-800"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                        Tempat Lahir
                      </label>
                      <input
                        type="text"
                        name="tempatLahir"
                        value={formData.tempatLahir}
                        onChange={handleInputChange}
                        placeholder="Contoh: Serang / Cilegon / Pandeglang"
                        className="w-full bg-white border border-stone-300 rounded-lg px-3.5 py-2.5 text-sm text-stone-800 focus:outline-emerald-800"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                        Tanggal Lahir
                      </label>
                      <input
                        type="date"
                        name="tanggalLahir"
                        value={formData.tanggalLahir}
                        onChange={handleInputChange}
                        className="w-full bg-white border border-stone-300 rounded-lg px-3.5 py-2.5 text-sm text-stone-800 focus:outline-emerald-800"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                        Riwayat Hafalan Al-Qur&apos;an (Jika ada)
                      </label>
                      <input
                        type="text"
                        name="hafalanQurAn"
                        value={formData.hafalanQurAn}
                        onChange={handleInputChange}
                        placeholder="Contoh: Juz 30 mutqin, atau 3 Juz (Juz 30, 29, 28)"
                        className="w-full bg-white border border-stone-300 rounded-lg px-3.5 py-2.5 text-sm text-stone-800 focus:outline-emerald-800"
                      />
                    </div>
                  </div>
                </div>

                {/* 3. Data Orang Tua / Wali */}
                <div>
                  <div className="flex items-center gap-2 border-b border-stone-200 pb-2 mb-4">
                    <span className="w-6 h-6 rounded-full bg-emerald-900 text-amber-300 text-xs font-bold flex items-center justify-center">3</span>
                    <h3 className="text-lg font-serif font-bold text-stone-900">Data Orang Tua / Wali Santri</h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                        Nama Ayah / Wali <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="namaAyah"
                        value={formData.namaAyah}
                        onChange={handleInputChange}
                        placeholder="Nama lengkap ayah"
                        className="w-full bg-white border border-stone-300 rounded-lg px-3.5 py-2.5 text-sm text-stone-800 focus:outline-emerald-800"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                        Pekerjaan Ayah
                      </label>
                      <input
                        type="text"
                        name="pekerjaanAyah"
                        value={formData.pekerjaanAyah}
                        onChange={handleInputChange}
                        placeholder="PNS / Wiraswasta / Karyawan"
                        className="w-full bg-white border border-stone-300 rounded-lg px-3.5 py-2.5 text-sm text-stone-800 focus:outline-emerald-800"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                        Nama Ibu Kandung <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="namaIbu"
                        value={formData.namaIbu}
                        onChange={handleInputChange}
                        placeholder="Nama lengkap ibu"
                        className="w-full bg-white border border-stone-300 rounded-lg px-3.5 py-2.5 text-sm text-stone-800 focus:outline-emerald-800"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                        Pekerjaan Ibu
                      </label>
                      <input
                        type="text"
                        name="pekerjaanIbu"
                        value={formData.pekerjaanIbu}
                        onChange={handleInputChange}
                        placeholder="Ibu Rumah Tangga / Guru / dll"
                        className="w-full bg-white border border-stone-300 rounded-lg px-3.5 py-2.5 text-sm text-stone-800 focus:outline-emerald-800"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                        Nomor WhatsApp Aktif Wali Santri <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        name="noWhatsApp"
                        value={formData.noWhatsApp}
                        onChange={handleInputChange}
                        placeholder="Contoh: 089699389990 (Pastikan aktif menerima pesan)"
                        className="w-full bg-white border border-stone-300 rounded-lg px-3.5 py-2.5 text-sm text-stone-800 focus:outline-emerald-800"
                        required
                      />
                      <span className="text-[11px] text-stone-500 mt-1 block">
                        Bukti pendaftaran dan jadwal seleksi akan dikirimkan juga melalui nomor ini.
                      </span>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                        Alamat Lengkap Domisili <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        name="alamatLengkap"
                        value={formData.alamatLengkap}
                        onChange={handleInputChange}
                        rows={2}
                        placeholder="Jalan / Kampung, RT/RW, Desa, Kecamatan, Kabupaten/Kota, Provinsi"
                        className="w-full bg-white border border-stone-300 rounded-lg px-3.5 py-2.5 text-sm text-stone-800 focus:outline-emerald-800"
                        required
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                        Catatan Tambahan / Harapan Khusus Orang Tua
                      </label>
                      <input
                        type="text"
                        name="catatanKhusus"
                        value={formData.catatanKhusus}
                        onChange={handleInputChange}
                        placeholder="Contoh: Harapan penempatan tahfidz intensif"
                        className="w-full bg-white border border-stone-300 rounded-lg px-3.5 py-2.5 text-sm text-stone-800 focus:outline-emerald-800"
                      />
                    </div>
                  </div>
                </div>

                {/* Error Banner */}
                {formError && (
                  <div className="p-3.5 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700">
                    {formError}
                  </div>
                )}

                {/* Submit Action */}
                <div className="pt-4 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-xs text-stone-500 text-center sm:text-left">
                    Data tersimpan secara otomatis dan dapat dicetak sebagai bukti pendaftaran resmi.
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-3.5 bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-sm rounded-xl shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                  >
                    <Send className="w-4 h-4 text-amber-300" />
                    <span>Kirim Pendaftaran Online</span>
                  </button>
                </div>

              </form>
            </div>

          </div>
        )}

        {/* Tab 2: Alur & Syarat Pendaftaran */}
        {subTab === 'alur' && (
          <div className="space-y-12 max-w-5xl mx-auto">
            <div>
              <h3 className="text-2xl font-serif font-bold text-stone-900 text-center mb-8">
                5 Langkah Pendaftaran Santri Baru SMP IT & SMA IT Al-Hidayah
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                {[
                  { step: '01', title: 'Isi Formulir', desc: 'Isi formulir online di website ini dengan data calon santri & wali yang benar.' },
                  { step: '02', title: 'Simpan Bukti', desc: 'Dapatkan Nomor Pendaftaran resmi, unduh kartu bukti, dan konfirmasi ke WA panitia.' },
                  { step: '03', title: 'Tes Seleksi', desc: 'Tes membaca Al-Qur\'an, tes kemampuan akademik, & wawancara wali santri.' },
                  { step: '04', title: 'Pengumuman', desc: 'Hasil seleksi diumumkan via website dan dikirimkan via WhatsApp resmi.' },
                  { step: '05', title: 'Daftar Ulang', desc: 'Melengkapi berkas fisik, serah terima perlengkapan asrama, dan masuk pondok.' },
                ].map((item) => (
                  <div key={item.step} className="bg-stone-50 p-5 rounded-2xl border border-stone-200 text-center space-y-2">
                    <span className="w-10 h-10 rounded-full bg-emerald-900 text-amber-300 font-mono font-bold text-sm flex items-center justify-center mx-auto shadow-sm">
                      {item.step}
                    </span>
                    <h4 className="font-serif font-bold text-stone-900 text-base">{item.title}</h4>
                    <p className="text-xs text-stone-600 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-stone-50 p-6 sm:p-8 rounded-2xl border border-stone-200">
              <h4 className="text-xl font-serif font-bold text-stone-900 mb-4 flex items-center gap-2">
                <FileCheck className="w-5 h-5 text-emerald-800" />
                <span>Kelengkapan Berkas Administrasi (Diserahkan saat Tes Seleksi / Daftar Ulang)</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm text-stone-700">
                <div className="p-3.5 bg-white rounded-xl border border-stone-200 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>Fotokopi Akta Kelahiran Calon Santri (3 Lembar)</span>
                </div>
                <div className="p-3.5 bg-white rounded-xl border border-stone-200 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>Fotokopi Kartu Keluarga (KK) & KTP Kedua Orang Tua / Wali (3 Lembar)</span>
                </div>
                <div className="p-3.5 bg-white rounded-xl border border-stone-200 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>Fotokopi Ijazah / SKL SD/MI (untuk SMP IT) atau SMP/MTs (untuk SMA IT)</span>
                </div>
                <div className="p-3.5 bg-white rounded-xl border border-stone-200 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>Pas Foto Berwarna Terbaru Ukuran 3x4 & 4x6 (Masing-masing 4 Lembar)</span>
                </div>
                <div className="p-3.5 bg-white rounded-xl border border-stone-200 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>Surat Keterangan Sehat dari Dokter / Puskesmas</span>
                </div>
                <div className="p-3.5 bg-white rounded-xl border border-stone-200 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>Fotokopi Piagam Prestasi / Syahadah Tahfidz (Bagi Jalur Prestasi)</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Rincian Biaya */}
        {subTab === 'biaya' && (
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center max-w-2xl mx-auto">
              <h3 className="text-2xl font-serif font-bold text-stone-900">
                Transparansi Biaya Pendidikan & Asrama
              </h3>
              <p className="text-stone-600 text-sm mt-1">
                Biaya transparan mencakup fasilitas asrama, konsumsi 3x sehari, seragam lengkap, dan kurikulum formal & diniyah.
              </p>
            </div>

            <div className="flex justify-center gap-2 p-1 bg-stone-100 rounded-xl max-w-md mx-auto">
              <button
                onClick={() => setSelectedBiayaJenjang('smp')}
                className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  selectedBiayaJenjang === 'smp' ? 'bg-white text-emerald-950 shadow-xs' : 'text-stone-600'
                }`}
              >
                SMP IT Al-Hidayah
              </button>
              <button
                onClick={() => setSelectedBiayaJenjang('sma')}
                className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  selectedBiayaJenjang === 'sma' ? 'bg-white text-emerald-950 shadow-xs' : 'text-stone-600'
                }`}
              >
                SMA IT Al-Hidayah
              </button>
              <button
                onClick={() => setSelectedBiayaJenjang('tahfidz')}
                className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  selectedBiayaJenjang === 'tahfidz' ? 'bg-white text-emerald-950 shadow-xs' : 'text-stone-600'
                }`}
              >
                Tahfidz Takhassus
              </button>
            </div>

            {(() => {
              const current = 
                selectedBiayaJenjang === 'smp' 
                  ? settings.biayaSmp 
                  : selectedBiayaJenjang === 'sma' 
                  ? settings.biayaSma 
                  : settings.biayaTahfidz;

              return (
                <div className="bg-stone-50 rounded-2xl border border-stone-200 overflow-hidden shadow-xs">
                  <div className="p-6 bg-emerald-950 text-white">
                    <span className="text-xs uppercase tracking-wider text-amber-300 font-semibold block">Rincian Komponen Biaya</span>
                    <h4 className="text-2xl font-serif font-bold text-white mt-1">{current.nama}</h4>
                    <p className="text-xs text-emerald-200 mt-1">{current.keterangan}</p>
                  </div>

                  <div className="p-6 divide-y divide-stone-200 text-sm text-stone-800">
                    <div className="py-3 flex justify-between items-center">
                      <span>Biaya Formulir Pendaftaran & Seleksi Masuk</span>
                      <span className="font-mono font-bold text-stone-900">{formatRupiah(current.pendaftaran)}</span>
                    </div>
                    <div className="py-3 flex justify-between items-center">
                      <div>
                        <span className="block font-medium">Uang Pangkal / Infaq Sarana Pondok</span>
                        <span className="text-xs text-stone-500">Dibayarkan sekali selama 3 tahun</span>
                      </div>
                      <span className="font-mono font-bold text-stone-900">{formatRupiah(current.uangPangkal)}</span>
                    </div>
                    <div className="py-3 flex justify-between items-center">
                      <div>
                        <span className="block font-medium">Paket Seragam, Jas Pesantren, Batik & Buku</span>
                        <span className="text-xs text-stone-500">Paket seragam lengkap dan kitab awal</span>
                      </div>
                      <span className="font-mono font-bold text-stone-900">{formatRupiah(current.seragamKitab)}</span>
                    </div>
                    <div className="py-3 flex justify-between items-center">
                      <div>
                        <span className="block font-medium">SPP & Biaya Hidup Bulanan Pertama</span>
                        <span className="text-xs text-stone-500">Asrama, makan 3x sehari bergizi, dan pembinaan 24 jam</span>
                      </div>
                      <span className="font-mono font-bold text-stone-900">{formatRupiah(current.sppBulanan)}</span>
                    </div>

                    <div className="py-4 flex justify-between items-center text-base font-bold bg-amber-50/60 -mx-6 px-6 border-t border-amber-200">
                      <span className="text-stone-900 font-serif">Total Biaya Awal Masuk</span>
                      <span className="font-mono text-emerald-900 text-lg sm:text-xl">
                        {formatRupiah(current.totalAwal)}
                      </span>
                    </div>
                  </div>

                  <div className="p-4 bg-stone-100 text-xs text-stone-600 flex items-start gap-2 border-t border-stone-200">
                    <HelpCircle className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>
                      Uang pangkal dapat diangsur. Keringanan tersedia untuk pendaftar berprestasi tahfidz dan keluarga yang berhak menerima beasiswa.
                    </span>
                  </div>
                </div>
              );
            })()}

          </div>
        )}

        {/* Tab 4: Jadwal Gelombang */}
        {subTab === 'jadwal' && (
          <div className="max-w-4xl mx-auto space-y-6">
            <h3 className="text-2xl font-serif font-bold text-stone-900 text-center mb-6">
              Jadwal Gelombang Penerimaan Santri Baru TA 2026/2027
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {JADWAL_GELOMBANG_DATA.map((jdw) => (
                <div 
                  key={jdw.gelombang}
                  className={`p-6 sm:p-7 rounded-2xl border transition-all ${
                    jdw.status === 'Aktif'
                      ? 'bg-white border-emerald-700 shadow-md ring-1 ring-emerald-600/30'
                      : 'bg-stone-50 border-stone-200 opacity-90'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-emerald-900 uppercase tracking-wider">{jdw.gelombang}</span>
                    <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
                      jdw.status === 'Aktif' ? 'bg-emerald-100 text-emerald-800' : 'bg-stone-200 text-stone-700'
                    }`}>
                      {jdw.status}
                    </span>
                  </div>

                  <h4 className="text-xl font-serif font-bold text-stone-900">{jdw.nama}</h4>

                  <div className="mt-4 space-y-2.5 text-xs text-stone-700">
                    <div className="flex justify-between py-1 border-b border-stone-200">
                      <span className="text-stone-500">Masa Pendaftaran:</span>
                      <span className="font-semibold">{jdw.periode}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-stone-200">
                      <span className="text-stone-500">Pelaksanaan Tes Seleksi:</span>
                      <span className="font-semibold">{jdw.tesSeleksi}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-stone-200">
                      <span className="text-stone-500">Pengumuman Kelulusan:</span>
                      <span className="font-semibold">{jdw.pengumuman}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-stone-200">
                      <span className="text-stone-500">Masa Daftar Ulang:</span>
                      <span className="font-semibold">{jdw.daftarUlang}</span>
                    </div>
                    <div className="flex justify-between py-1">
                      <span className="text-stone-500">Kuota:</span>
                      <span className="font-bold text-emerald-800 font-mono">{jdw.kuotaTersedia} dari {jdw.kuotaTotal} Kursi</span>
                    </div>
                  </div>

                  {jdw.status === 'Aktif' && (
                    <button
                      onClick={() => setSubTab('formulir')}
                      className="w-full mt-6 py-2.5 text-xs font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg shadow-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <UserPlus className="w-3.5 h-3.5" />
                      <span>Daftar di {jdw.gelombang} Sekarang</span>
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 5: Cek Status Pendaftaran */}
        {subTab === 'cekStatus' && (
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="text-center">
              <Search className="w-8 h-8 text-emerald-800 mx-auto mb-2" />
              <h3 className="text-2xl font-serif font-bold text-stone-900">
                Cek Status Kelulusan & Verifikasi Berkas
              </h3>
              <p className="text-stone-600 text-xs sm:text-sm mt-1">
                Masukkan Nomor Pendaftaran (misal: <code className="bg-stone-200 px-1 py-0.5 rounded text-stone-800 font-mono">PSB-2026-001</code>) atau Nomor NISN calon santri.
              </p>
            </div>

            <form onSubmit={handleSearchStatus} className="flex gap-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Masukkan Nomor Pendaftaran atau NISN..."
                className="flex-1 bg-stone-50 border border-stone-300 rounded-xl px-4 py-3 text-sm focus:outline-emerald-800"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-xs sm:text-sm rounded-xl transition-colors flex items-center gap-2 cursor-pointer shrink-0"
              >
                <Search className="w-4 h-4" />
                <span>Cari Status</span>
              </button>
            </form>

            {searchResult === 'NOT_FOUND' && (
              <div className="p-6 bg-amber-50 border border-amber-200 rounded-2xl text-center space-y-2">
                <p className="text-sm font-semibold text-amber-900">Data pendaftaran tidak ditemukan.</p>
                <p className="text-xs text-amber-700">
                  Pastikan Nomor Pendaftaran atau NISN yang Anda masukkan sudah benar, atau hubungi Panitia di {settings.telepon || '089699389990'}.
                </p>
              </div>
            )}

            {searchResult && searchResult !== 'NOT_FOUND' && (
              <div className="bg-stone-50 p-6 rounded-2xl border border-stone-200 space-y-4">
                <div className="flex items-center justify-between border-b border-stone-200 pb-3">
                  <div>
                    <span className="text-xs text-stone-500 font-mono block">No. Registrasi: {searchResult.noPendaftaran}</span>
                    <h4 className="text-lg font-serif font-bold text-stone-900">{searchResult.namaLengkap}</h4>
                  </div>
                  <span className={`text-xs px-3 py-1 rounded-full font-bold ${
                    searchResult.status === 'Lulus Seleksi'
                      ? 'bg-emerald-100 text-emerald-800'
                      : searchResult.status === 'Berkas Lengkap'
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}>
                    {searchResult.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs text-stone-700">
                  <div>
                    <span className="text-stone-500 block">Jenjang Pendidikan:</span>
                    <span className="font-semibold">{searchResult.jenjang}</span>
                  </div>
                  <div>
                    <span className="text-stone-500 block">Jalur:</span>
                    <span className="font-semibold">{searchResult.jalur}</span>
                  </div>
                  <div>
                    <span className="text-stone-500 block">Asal Sekolah:</span>
                    <span className="font-semibold">{searchResult.asalSekolah}</span>
                  </div>
                  <div>
                    <span className="text-stone-500 block">Tanggal Daftar:</span>
                    <span className="font-semibold">{searchResult.tanggalDaftar}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-stone-200 flex flex-wrap gap-2">
                  <a
                    href={generateWhatsAppPSBUrl(searchResult)}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 py-2 text-center text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Hubungi Panitia PSB (WhatsApp)</span>
                  </a>
                  <button
                    onClick={() => setSuccessRegistration(searchResult)}
                    className="px-4 py-2 text-xs font-medium text-stone-700 bg-white border border-stone-300 rounded-lg hover:bg-stone-100 transition-colors"
                  >
                    Tampilkan Kartu Bukti
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

      </div>

      {/* MODAL KARTU BUKTI PENDAFTARAN RESMI WITH OFFICIAL LOGO */}
      {successRegistration && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
          <div className="relative bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-stone-200 overflow-hidden my-8 animate-in fade-in zoom-in-95">
            
            <div className="no-print bg-emerald-950 text-white px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-amber-400" />
                <span className="text-sm font-semibold">Pendaftaran Online Berhasil Tercatat</span>
              </div>
              <button
                onClick={() => setSuccessRegistration(null)}
                className="text-stone-300 hover:text-white p-1 rounded-md"
                aria-label="Tutup"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Printable Area / Kartu Bukti PSB with Official Logo */}
            <div id="kartu-psb-print" className="p-6 sm:p-8 space-y-6 bg-white">
              
              <div className="border-b-2 border-emerald-950 pb-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-emerald-800 p-0.5 shrink-0 bg-white shadow-sm">
                    <img 
                      src={settings.logoUrl || '/assets/aistudio/logo_ig_4055f735.jpg'} 
                      alt="Logo Resmi" 
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <div>
                    <h2 className="text-lg sm:text-xl font-serif font-bold text-emerald-950 leading-tight">
                      {settings.nama || PONDOK_INFO.nama}
                    </h2>
                    <p className="text-[11px] text-stone-600 font-semibold">
                      SMP IT & SMA IT Al-Hidayah Mancak
                    </p>
                    <p className="text-[10px] text-stone-500">
                      {settings.alamat || PONDOK_INFO.alamat}
                    </p>
                    <p className="text-[10px] text-stone-500 font-mono">
                      NSPP: {settings.nspp || PONDOK_INFO.nspp} · Telp/WA: {settings.telepon || '089699389990'}
                    </p>
                  </div>
                </div>
                <div className="text-right hidden sm:block">
                  <span className="text-[10px] uppercase font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded border border-emerald-200 block">
                    KARTU BUKTI PSB 2026
                  </span>
                </div>
              </div>

              {/* Title & Registration Code */}
              <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
                <div>
                  <span className="text-xs text-stone-500 font-medium">Nomor Registrasi Santri Baru:</span>
                  <div className="text-2xl font-mono font-bold text-emerald-950 tracking-wider">
                    {successRegistration.noPendaftaran}
                  </div>
                </div>
                <div className="text-xs text-stone-600">
                  <div><strong>Tgl. Daftar:</strong> {successRegistration.tanggalDaftar}</div>
                  <div><strong>Status:</strong> <span className="text-emerald-800 font-bold">{successRegistration.status}</span></div>
                </div>
              </div>

              {/* Santri & Parent Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-stone-800">
                <div className="space-y-2">
                  <span className="font-bold text-stone-900 uppercase tracking-wider block border-b border-stone-200 pb-1">
                    Data Calon Santri
                  </span>
                  <div><span className="text-stone-500">Nama Lengkap:</span> <strong>{successRegistration.namaLengkap}</strong></div>
                  <div><span className="text-stone-500">Jenis Kelamin:</span> {successRegistration.jenisKelamin}</div>
                  <div><span className="text-stone-500">NISN:</span> <span className="font-mono">{successRegistration.nisn}</span></div>
                  <div><span className="text-stone-500">Jenjang Dituju:</span> <strong className="text-emerald-900">{successRegistration.jenjang}</strong></div>
                  <div><span className="text-stone-500">Jalur:</span> {successRegistration.jalur}</div>
                  <div><span className="text-stone-500">Asal Sekolah:</span> {successRegistration.asalSekolah}</div>
                  <div><span className="text-stone-500">Hafalan:</span> {successRegistration.hafalanQurAn}</div>
                </div>

                <div className="space-y-2">
                  <span className="font-bold text-stone-900 uppercase tracking-wider block border-b border-stone-200 pb-1">
                    Data Orang Tua / Wali
                  </span>
                  <div><span className="text-stone-500">Nama Ayah:</span> {successRegistration.namaAyah} ({successRegistration.pekerjaanAyah})</div>
                  <div><span className="text-stone-500">Nama Ibu:</span> {successRegistration.namaIbu} ({successRegistration.pekerjaanIbu})</div>
                  <div><span className="text-stone-500">WhatsApp:</span> <span className="font-mono">{successRegistration.noWhatsApp}</span></div>
                  <div><span className="text-stone-500">Alamat:</span> {successRegistration.alamatLengkap}</div>
                </div>
              </div>

              {/* Instructions */}
              <div className="p-4 bg-emerald-50/70 rounded-xl border border-emerald-200 text-[11px] text-emerald-950 space-y-1">
                <div className="font-bold flex items-center gap-1.5 text-emerald-900">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Petunjuk Selanjutnya:</span>
                </div>
                <ol className="list-decimal list-inside space-y-0.5 text-stone-700 pl-1">
                  <li>Klik tombol hijau di bawah untuk konfirmasi ke WhatsApp Panitia ({settings.telepon || '089699389990'}).</li>
                  <li>Cetak atau simpan kartu ini sebagai bukti saat hadir tes wawancara dan seleksi Al-Qur&apos;an.</li>
                  <li>Jadwal tes seleksi akan diinformasikan kembali melalui pesan resmi WhatsApp Panitia.</li>
                </ol>
              </div>

              {/* Signatures */}
              <div className="pt-4 flex justify-between text-[11px] text-stone-700">
                <div className="text-center w-40">
                  <p>Calon Wali Santri,</p>
                  <div className="h-16" />
                  <p className="font-bold border-t border-stone-400 pt-1">
                    ({successRegistration.namaAyah || successRegistration.namaIbu})
                  </p>
                </div>
                <div className="text-center w-48">
                  <p>Pimpinan Pondok Pesantren,</p>
                  <div className="h-16" />
                  <p className="font-bold border-t border-stone-400 pt-1">
                    {settings.pimpinanNama || 'H. Hidayatullah, S.Pd.I'}
                  </p>
                </div>
              </div>

            </div>

            {/* Bottom Actions */}
            <div className="no-print p-6 bg-stone-50 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-3">
              <button
                onClick={handlePrintCard}
                className="w-full sm:w-auto px-5 py-2.5 text-xs font-semibold text-stone-700 bg-white hover:bg-stone-100 rounded-xl border border-stone-300 transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Printer className="w-4 h-4 text-emerald-800" />
                <span>Cetak / Simpan PDF</span>
              </button>

              <a
                href={generateWhatsAppPSBUrl(successRegistration)}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-6 py-2.5 text-xs font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-xl shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer text-center"
              >
                <Send className="w-4 h-4 text-amber-300" />
                <span>Konfirmasi ke WA Panitia ({settings.telepon || '089699389990'})</span>
              </a>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
