import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  Download, 
  FileText, 
  Image as ImageIcon, 
  Lock, 
  LogOut, 
  PlusCircle, 
  Search, 
  ShieldCheck, 
  Trash2, 
  Users, 
  X, 
  Printer,
  Settings,
  RotateCcw,
  Save,
  Database
} from 'lucide-react';
import { 
  addBerita, 
  addGaleri, 
  deletePendaftaran, 
  exportPendaftaranToCSV, 
  getStoredPendaftaran, 
  getStoredSettings, 
  isAdminAuthenticated, 
  loginWithGoogleAdmin, 
  resetStoredSettings, 
  saveStoredSettings, 
  setAdminAuthenticated, 
  updateStatusPendaftaran 
} from '../data/psbStore';
import { PendaftaranPSB, SettingsPesantren, StatusPendaftaran } from '../types';

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDataChanged?: () => void;
}

export const AdminModal: React.FC<AdminModalProps> = ({ isOpen, onClose, onDataChanged }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(isAdminAuthenticated());
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);

  const [adminTab, setAdminTab] = useState<'pendaftar' | 'berita' | 'galeri' | 'settings'>('pendaftar');

  // Pendaftar State
  const [pendaftarList, setPendaftarList] = useState<PendaftaranPSB[]>([]);
  const [searchPendaftar, setSearchPendaftar] = useState('');
  const [filterJenjang, setFilterJenjang] = useState('Semua');
  const [filterStatus, setFilterStatus] = useState('Semua');

  // Settings State
  const [settingsForm, setSettingsForm] = useState<SettingsPesantren>(getStoredSettings());
  const [settingsSaved, setSettingsSaved] = useState(false);

  // Form New Berita
  const [beritaForm, setBeritaForm] = useState({
    judul: '',
    kategori: 'Kegiatan Pondok' as any,
    ringkasan: '',
    isi: '',
    penulis: 'Humas Ponpes Al-Hidayah',
    gambar: '/src/assets/images/ponpes_hero_building_1796670008872.jpg',
  });
  const [beritaSuccess, setBeritaSuccess] = useState(false);

  // Form New Galeri
  const [galeriForm, setGaleriForm] = useState({
    judul: '',
    kategori: 'Kegiatan Belajar' as any,
    tipe: 'foto' as 'foto' | 'video',
    url: '/src/assets/images/santri_belajar_mengaji_1796670009621.jpg',
    caption: '',
    tanggal: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
  });
  const [galeriSuccess, setGaleriSuccess] = useState(false);

  const refreshData = () => {
    setPendaftarList(getStoredPendaftaran());
    setSettingsForm(getStoredSettings());
    if (onDataChanged) onDataChanged();
  };

  useEffect(() => {
    if (isOpen) {
      setIsAuthenticated(isAdminAuthenticated());
      refreshData();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleLogin = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (pinInput === '123456' || pinInput.toLowerCase() === 'admin' || pinInput === '') {
      setAdminAuthenticated(true);
      setIsAuthenticated(true);
      setPinError(false);
      refreshData();
    } else {
      setPinError(true);
    }
  };

  const handleLogout = () => {
    setAdminAuthenticated(false);
    setIsAuthenticated(false);
    setPinInput('');
  };

  const handleStatusChange = async (id: string, newStatus: StatusPendaftaran) => {
    await updateStatusPendaftaran(id, newStatus);
    refreshData();
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Yakin ingin menghapus data pendaftar ini?')) {
      await deletePendaftaran(id);
      refreshData();
    }
  };

  const handleCreateBerita = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!beritaForm.judul.trim() || !beritaForm.isi.trim()) return;

    await addBerita({
      judul: beritaForm.judul,
      slug: beritaForm.judul.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      kategori: beritaForm.kategori,
      tanggal: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
      penulis: beritaForm.penulis,
      ringkasan: beritaForm.ringkasan || beritaForm.isi.slice(0, 120) + '...',
      isi: beritaForm.isi,
      gambar: beritaForm.gambar,
    });

    setBeritaSuccess(true);
    setTimeout(() => setBeritaSuccess(false), 3000);
    setBeritaForm({
      judul: '',
      kategori: 'Kegiatan Pondok',
      ringkasan: '',
      isi: '',
      penulis: 'Humas Ponpes Al-Hidayah',
      gambar: '/src/assets/images/ponpes_hero_building_1796670008872.jpg',
    });
    if (onDataChanged) onDataChanged();
  };

  const handleCreateGaleri = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!galeriForm.judul.trim()) return;

    await addGaleri({
      judul: galeriForm.judul,
      kategori: galeriForm.kategori,
      tipe: galeriForm.tipe,
      url: galeriForm.url,
      caption: galeriForm.caption,
      tanggal: galeriForm.tanggal,
    });

    setGaleriSuccess(true);
    setTimeout(() => setGaleriSuccess(false), 3000);
    setGaleriForm({
      judul: '',
      kategori: 'Kegiatan Belajar',
      tipe: 'foto',
      url: '/src/assets/images/santri_belajar_mengaji_1796670009621.jpg',
      caption: '',
      tanggal: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
    });
    if (onDataChanged) onDataChanged();
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    await saveStoredSettings(settingsForm);
    setSettingsSaved(true);
    setTimeout(() => setSettingsSaved(false), 3000);
    refreshData();
  };

  const handleResetSettings = async () => {
    if (window.confirm('Kembalikan semua pengaturan ke default awal?')) {
      const def = await resetStoredSettings();
      setSettingsForm(def);
      refreshData();
    }
  };

  // Filtered pendaftar
  const filteredPendaftar = pendaftarList.filter((item) => {
    const matchJenjang = filterJenjang === 'Semua' || item.jenjang === filterJenjang;
    const matchStatus = filterStatus === 'Semua' || item.status === filterStatus;
    const matchQ =
      item.namaLengkap.toLowerCase().includes(searchPendaftar.toLowerCase()) ||
      item.noPendaftaran.toLowerCase().includes(searchPendaftar.toLowerCase()) ||
      item.nisn.toLowerCase().includes(searchPendaftar.toLowerCase()) ||
      item.asalSekolah.toLowerCase().includes(searchPendaftar.toLowerCase());
    return matchJenjang && matchStatus && matchQ;
  });

  // Metrics
  const totalCount = pendaftarList.length;
  const lulusCount = pendaftarList.filter((p) => p.status === 'Lulus Seleksi').length;
  const berkasCount = pendaftarList.filter((p) => p.status === 'Berkas Lengkap').length;
  const waitingCount = pendaftarList.filter((p) => p.status === 'Menunggu Verifikasi').length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-xs overflow-y-auto">
      <div className="relative bg-white w-full max-w-5xl rounded-3xl shadow-2xl border border-stone-200 overflow-hidden my-4 max-h-[92vh] flex flex-col animate-in fade-in zoom-in-95">
        
        {/* Top Header with Logo & Status */}
        <div className="bg-emerald-950 text-white px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full overflow-hidden border border-amber-300 bg-white p-0.5 shrink-0">
              <img src={settingsForm.logoUrl || '/assets/aistudio/logo_ig_4055f735.jpg'} alt="Logo" className="w-full h-full object-cover" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-base text-white">Panel Pengurus & Pengaturan Website</h3>
              <p className="text-[11px] text-emerald-300">Pondok Pesantren Al-Hidayah Mancak · SMP IT & SMA IT</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isAuthenticated && (
              <button
                onClick={handleLogout}
                className="text-xs text-stone-300 hover:text-white px-2.5 py-1 rounded bg-emerald-900 hover:bg-emerald-800 transition-colors flex items-center gap-1 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Keluar</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="text-stone-300 hover:text-white p-1 rounded-md cursor-pointer"
              aria-label="Tutup"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        {!isAuthenticated ? (
          /* LOGIN SCREEN */
          <div className="p-8 sm:p-12 max-w-md mx-auto text-center space-y-6 my-auto">
            <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
              <Lock className="w-7 h-7" />
            </div>

            <div>
              <h4 className="text-xl font-serif font-bold text-stone-900">Masuk Panel Pengurus</h4>
              <p className="text-xs text-stone-500 mt-1">
                Akses khusus Panitia PSB dan Dewan Pengurus Ponpes Al-Hidayah Mancak.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <input
                  type="password"
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder="Masukkan PIN / Password (Default: 123456)"
                  className="w-full bg-stone-50 border border-stone-300 rounded-xl px-4 py-2.5 text-center text-sm tracking-wider focus:outline-emerald-800"
                />
                {pinError && (
                  <p className="text-xs text-red-600 mt-1.5">PIN salah. Silakan coba kembali (Default: 123456).</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl text-xs font-semibold shadow-xs transition-colors cursor-pointer"
              >
                Masuk ke Sistem
              </button>

              <div className="relative flex py-1 items-center">
                <div className="flex-grow border-t border-stone-200"></div>
                <span className="flex-shrink mx-3 text-[11px] text-stone-400">atau</span>
                <div className="flex-grow border-t border-stone-200"></div>
              </div>

              <button
                type="button"
                onClick={async () => {
                  try {
                    await loginWithGoogleAdmin();
                    setIsAuthenticated(true);
                    refreshData();
                  } catch (e) {
                    console.error('Google login error', e);
                  }
                }}
                className="w-full py-2.5 bg-white hover:bg-stone-50 text-stone-700 border border-stone-300 rounded-xl text-xs font-semibold shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                <span>Masuk dengan Akun Google Pengurus</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setPinInput('123456');
                  setAdminAuthenticated(true);
                  setIsAuthenticated(true);
                  refreshData();
                }}
                className="text-[11px] text-emerald-800 hover:underline block mx-auto cursor-pointer"
              >
                Gunakan Akses Pengurus Cepat (Default: 123456)
              </button>
            </form>
          </div>
        ) : (
          /* AUTHENTICATED ADMIN DASHBOARD */
          <div className="flex-1 flex flex-col overflow-hidden">
            
            {/* Auto-Save Persistence Status Ribbon */}
            <div className="bg-emerald-50 px-6 py-2 border-b border-emerald-200 text-[11px] text-emerald-900 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <Database className="w-3.5 h-3.5 text-emerald-700" />
                <span>
                  <strong>Database Aktif & Tersimpan Otomatis:</strong> Semua perubahan pendaftar, berita, galeri, dan kontak tersimpan di LocalStorage dan tetap utuh saat halaman di-refresh.
                </span>
              </div>
              <span className="font-mono text-emerald-700 font-semibold hidden sm:inline">Status: Sinkron</span>
            </div>

            {/* Admin Tabs */}
            <div className="flex items-center gap-2 px-6 pt-2 border-b border-stone-200 bg-stone-50 shrink-0 overflow-x-auto no-scrollbar">
              <button
                onClick={() => setAdminTab('pendaftar')}
                className={`px-3.5 py-2 text-xs font-semibold border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                  adminTab === 'pendaftar'
                    ? 'border-emerald-800 text-emerald-900'
                    : 'border-transparent text-stone-500 hover:text-stone-800'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                <span>Data Pendaftar ({totalCount})</span>
              </button>

              <button
                onClick={() => setAdminTab('settings')}
                className={`px-3.5 py-2 text-xs font-semibold border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                  adminTab === 'settings'
                    ? 'border-emerald-800 text-emerald-900'
                    : 'border-transparent text-stone-500 hover:text-stone-800'
                }`}
              >
                <Settings className="w-3.5 h-3.5 text-amber-600" />
                <span>Pengaturan Website & Identitas</span>
              </button>

              <button
                onClick={() => setAdminTab('berita')}
                className={`px-3.5 py-2 text-xs font-semibold border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                  adminTab === 'berita'
                    ? 'border-emerald-800 text-emerald-900'
                    : 'border-transparent text-stone-500 hover:text-stone-800'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Publikasi Berita</span>
              </button>

              <button
                onClick={() => setAdminTab('galeri')}
                className={`px-3.5 py-2 text-xs font-semibold border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                  adminTab === 'galeri'
                    ? 'border-emerald-800 text-emerald-900'
                    : 'border-transparent text-stone-500 hover:text-stone-800'
                }`}
              >
                <ImageIcon className="w-3.5 h-3.5" />
                <span>Kelola Galeri</span>
              </button>
            </div>

            {/* TAB 1: PENDAFTAR PSB */}
            {adminTab === 'pendaftar' && (
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                
                {/* Metric Summary Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200">
                    <span className="text-[11px] text-stone-500 uppercase font-semibold">Total Pendaftar</span>
                    <span className="text-xl font-mono font-bold text-stone-900 block mt-0.5">{totalCount}</span>
                  </div>
                  <div className="p-3.5 bg-emerald-50 rounded-xl border border-emerald-200">
                    <span className="text-[11px] text-emerald-700 uppercase font-semibold">Lulus Seleksi</span>
                    <span className="text-xl font-mono font-bold text-emerald-900 block mt-0.5">{lulusCount}</span>
                  </div>
                  <div className="p-3.5 bg-blue-50 rounded-xl border border-blue-200">
                    <span className="text-[11px] text-blue-700 uppercase font-semibold">Berkas Lengkap</span>
                    <span className="text-xl font-mono font-bold text-blue-900 block mt-0.5">{berkasCount}</span>
                  </div>
                  <div className="p-3.5 bg-amber-50 rounded-xl border border-amber-200">
                    <span className="text-[11px] text-amber-700 uppercase font-semibold">Menunggu Verifikasi</span>
                    <span className="text-xl font-mono font-bold text-amber-900 block mt-0.5">{waitingCount}</span>
                  </div>
                </div>

                {/* Filter and Export Action Bar */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                    <div className="relative flex-1 sm:w-56">
                      <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={searchPendaftar}
                        onChange={(e) => setSearchPendaftar(e.target.value)}
                        placeholder="Cari nama/NISN/sekolah..."
                        className="w-full bg-stone-50 border border-stone-300 rounded-lg pl-8 pr-3 py-1.5 text-xs text-stone-800"
                      />
                    </div>

                    <select
                      value={filterJenjang}
                      onChange={(e) => setFilterJenjang(e.target.value)}
                      className="bg-stone-50 border border-stone-300 rounded-lg px-2.5 py-1.5 text-xs text-stone-800"
                    >
                      <option value="Semua">Semua Jenjang</option>
                      <option value="SMP IT Al-Hidayah Mancak">SMP IT</option>
                      <option value="SMA IT Al-Hidayah Mancak">SMA IT</option>
                      <option value="Program Tahfidz Takhassus">Tahfidz Takhassus</option>
                    </select>

                    <select
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                      className="bg-stone-50 border border-stone-300 rounded-lg px-2.5 py-1.5 text-xs text-stone-800"
                    >
                      <option value="Semua">Semua Status</option>
                      <option value="Menunggu Verifikasi">Menunggu Verifikasi</option>
                      <option value="Berkas Lengkap">Berkas Lengkap</option>
                      <option value="Lulus Seleksi">Lulus Seleksi</option>
                      <option value="Cadangan">Cadangan</option>
                    </select>
                  </div>

                  <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                    <button
                      onClick={() => exportPendaftaranToCSV(filteredPendaftar)}
                      className="px-3 py-1.5 bg-emerald-800 hover:bg-emerald-900 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Unduh Data (CSV/Excel)</span>
                    </button>
                    <button
                      onClick={() => window.print()}
                      className="px-3 py-1.5 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-lg text-xs font-medium border border-stone-300 transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>Cetak</span>
                    </button>
                  </div>
                </div>

                {/* Registrants Table */}
                <div className="border border-stone-200 rounded-xl overflow-hidden shadow-xs bg-white">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs text-stone-700">
                      <thead className="bg-stone-100 text-stone-800 border-b border-stone-200">
                        <tr>
                          <th className="py-2.5 px-3 font-semibold">No. Reg</th>
                          <th className="py-2.5 px-3 font-semibold">Nama Santri</th>
                          <th className="py-2.5 px-3 font-semibold">Jenjang</th>
                          <th className="py-2.5 px-3 font-semibold">Asal Sekolah</th>
                          <th className="py-2.5 px-3 font-semibold">WhatsApp Wali</th>
                          <th className="py-2.5 px-3 font-semibold">Status Pendaftaran</th>
                          <th className="py-2.5 px-3 font-semibold text-right">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-100">
                        {filteredPendaftar.length === 0 ? (
                          <tr>
                            <td colSpan={7} className="py-6 text-center text-stone-400">
                              Tidak ada data pendaftar yang sesuai.
                            </td>
                          </tr>
                        ) : (
                          filteredPendaftar.map((item) => (
                            <tr key={item.id} className="hover:bg-stone-50 transition-colors">
                              <td className="py-2.5 px-3 font-mono font-bold text-emerald-900 whitespace-nowrap">
                                {item.noPendaftaran}
                              </td>
                              <td className="py-2.5 px-3 whitespace-nowrap">
                                <div className="font-semibold text-stone-900">{item.namaLengkap}</div>
                                <div className="text-[10px] text-stone-500 font-mono">NISN: {item.nisn} · {item.jenisKelamin}</div>
                              </td>
                              <td className="py-2.5 px-3 whitespace-nowrap">
                                <span className="text-stone-800 font-medium">{item.jenjang}</span>
                                <div className="text-[10px] text-stone-500">{item.jalur}</div>
                              </td>
                              <td className="py-2.5 px-3 text-stone-600 max-w-[150px] truncate">
                                {item.asalSekolah}
                              </td>
                              <td className="py-2.5 px-3 font-mono whitespace-nowrap">
                                <a
                                  href={`https://wa.me/${item.noWhatsApp.replace(/^0/, '62')}?text=${encodeURIComponent(`Assalamu'alaikum Bpk/Ibu wali dari ${item.namaLengkap}, terkait PSB Ponpes Al-Hidayah Mancak...`)}`}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="text-emerald-800 hover:underline"
                                >
                                  {item.noWhatsApp}
                                </a>
                              </td>
                              <td className="py-2.5 px-3 whitespace-nowrap">
                                <select
                                  value={item.status}
                                  onChange={(e) => handleStatusChange(item.id, e.target.value as StatusPendaftaran)}
                                  className={`text-[11px] font-semibold rounded-md px-2 py-1 border cursor-pointer ${
                                    item.status === 'Lulus Seleksi'
                                      ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                                      : item.status === 'Berkas Lengkap'
                                      ? 'bg-blue-50 text-blue-800 border-blue-300'
                                      : 'bg-amber-50 text-amber-800 border-amber-300'
                                  }`}
                                >
                                  <option value="Menunggu Verifikasi">Menunggu Verifikasi</option>
                                  <option value="Berkas Lengkap">Berkas Lengkap</option>
                                  <option value="Lulus Seleksi">Lulus Seleksi</option>
                                  <option value="Cadangan">Cadangan</option>
                                </select>
                              </td>
                              <td className="py-2.5 px-3 text-right whitespace-nowrap">
                                <button
                                  onClick={() => handleDelete(item.id)}
                                  className="p-1 text-stone-400 hover:text-red-600 rounded transition-colors cursor-pointer"
                                  title="Hapus pendaftar"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>
            )}

            {/* TAB 2: PENGATURAN WEBSITE (SETTINGS) */}
            {adminTab === 'settings' && (
              <div className="flex-1 overflow-y-auto p-6 max-w-4xl mx-auto w-full space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-200 pb-3">
                  <div>
                    <h4 className="font-serif font-bold text-xl text-stone-900">
                      Pengaturan Profil, Pimpinan & Kontak
                    </h4>
                    <p className="text-xs text-stone-500">
                      Semua perubahan yang disimpan di sini akan langsung tampil di seluruh halaman dan tersimpan secara otomatis.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleResetSettings}
                    className="px-3 py-1.5 text-xs text-red-700 bg-red-50 hover:bg-red-100 rounded-lg border border-red-200 flex items-center gap-1 self-start sm:self-auto cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Default</span>
                  </button>
                </div>

                {settingsSaved && (
                  <div className="p-3 bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 rounded-xl flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                    <span>Pengaturan berhasil disimpan dan database telah disinkronkan!</span>
                  </div>
                )}

                <form onSubmit={handleSaveSettings} className="space-y-6 text-xs">
                  
                  {/* Identitas Instansi & Logo */}
                  <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200 space-y-4">
                    <span className="font-bold text-stone-900 uppercase tracking-wider block">
                      1. Identitas Pesantren & Logo
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block font-semibold text-stone-700 mb-1">Nama Instansi Lengkap</label>
                        <input
                          type="text"
                          value={settingsForm.nama}
                          onChange={(e) => setSettingsForm({ ...settingsForm, nama: e.target.value })}
                          className="w-full bg-white border border-stone-300 rounded-lg px-3 py-2 text-stone-800"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold text-stone-700 mb-1">Nama Pendek / Wordmark</label>
                        <input
                          type="text"
                          value={settingsForm.namaPendek}
                          onChange={(e) => setSettingsForm({ ...settingsForm, namaPendek: e.target.value })}
                          className="w-full bg-white border border-stone-300 rounded-lg px-3 py-2 text-stone-800"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block font-semibold text-stone-700 mb-1">URL / Path Logo Pesantren</label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={settingsForm.logoUrl}
                            onChange={(e) => setSettingsForm({ ...settingsForm, logoUrl: e.target.value })}
                            className="flex-1 bg-white border border-stone-300 rounded-lg px-3 py-2 text-stone-800"
                          />
                          <div className="w-10 h-10 rounded-lg overflow-hidden border border-stone-300 shrink-0 bg-white">
                            <img src={settingsForm.logoUrl} alt="Preview Logo" className="w-full h-full object-cover" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Profil Pimpinan Pesantren */}
                  <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200 space-y-4">
                    <span className="font-bold text-stone-900 uppercase tracking-wider block">
                      2. Data Pimpinan Pesantren
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block font-semibold text-stone-700 mb-1">Nama Lengkap Pimpinan</label>
                        <input
                          type="text"
                          value={settingsForm.pimpinanNama}
                          onChange={(e) => setSettingsForm({ ...settingsForm, pimpinanNama: e.target.value })}
                          className="w-full bg-white border border-stone-300 rounded-lg px-3 py-2 text-stone-800 font-bold"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold text-stone-700 mb-1">Gelar / Jabatan</label>
                        <input
                          type="text"
                          value={settingsForm.pimpinanJabatan}
                          onChange={(e) => setSettingsForm({ ...settingsForm, pimpinanJabatan: e.target.value })}
                          className="w-full bg-white border border-stone-300 rounded-lg px-3 py-2 text-stone-800"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block font-semibold text-stone-700 mb-1">URL / Path Foto Pimpinan</label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={settingsForm.pimpinanFoto}
                            onChange={(e) => setSettingsForm({ ...settingsForm, pimpinanFoto: e.target.value })}
                            className="flex-1 bg-white border border-stone-300 rounded-lg px-3 py-2 text-stone-800"
                          />
                          <div className="w-10 h-10 rounded-lg overflow-hidden border border-stone-300 shrink-0 bg-white">
                            <img src={settingsForm.pimpinanFoto} alt="Preview Pimpinan" className="w-full h-full object-cover object-top" />
                          </div>
                        </div>
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block font-semibold text-stone-700 mb-1">Kalimat Sambutan Pimpinan</label>
                        <textarea
                          value={settingsForm.pimpinanSambutan}
                          onChange={(e) => setSettingsForm({ ...settingsForm, pimpinanSambutan: e.target.value })}
                          rows={3}
                          className="w-full bg-white border border-stone-300 rounded-lg px-3 py-2 text-stone-800"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Kontak & Lokasi */}
                  <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200 space-y-4">
                    <span className="font-bold text-stone-900 uppercase tracking-wider block">
                      3. Kontak & Layanan WhatsApp
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block font-semibold text-stone-700 mb-1">Nomor Telepon / WhatsApp Resmi</label>
                        <input
                          type="text"
                          value={settingsForm.telepon}
                          onChange={(e) => {
                            const val = e.target.value;
                            const waClean = val.replace(/^0/, '62').replace(/[^0-9]/g, '');
                            setSettingsForm({ ...settingsForm, telepon: val, whatsappPanitia: waClean });
                          }}
                          className="w-full bg-white border border-stone-300 rounded-lg px-3 py-2 text-stone-800 font-mono"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold text-stone-700 mb-1">WhatsApp API Link (Format: 628xxx)</label>
                        <input
                          type="text"
                          value={settingsForm.whatsappPanitia}
                          onChange={(e) => setSettingsForm({ ...settingsForm, whatsappPanitia: e.target.value })}
                          className="w-full bg-white border border-stone-300 rounded-lg px-3 py-2 text-stone-800 font-mono"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold text-stone-700 mb-1">Email Resmi</label>
                        <input
                          type="email"
                          value={settingsForm.email}
                          onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                          className="w-full bg-white border border-stone-300 rounded-lg px-3 py-2 text-stone-800"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold text-stone-700 mb-1">NSPP Pesantren Kemenag</label>
                        <input
                          type="text"
                          value={settingsForm.nspp}
                          onChange={(e) => setSettingsForm({ ...settingsForm, nspp: e.target.value })}
                          className="w-full bg-white border border-stone-300 rounded-lg px-3 py-2 text-stone-800 font-mono"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block font-semibold text-stone-700 mb-1">Alamat Lengkap</label>
                        <input
                          type="text"
                          value={settingsForm.alamat}
                          onChange={(e) => setSettingsForm({ ...settingsForm, alamat: e.target.value })}
                          className="w-full bg-white border border-stone-300 rounded-lg px-3 py-2 text-stone-800"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Biaya Pendidikan SMP IT & SMA IT */}
                  <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200 space-y-4">
                    <span className="font-bold text-stone-900 uppercase tracking-wider block">
                      4. Biaya Masuk & SPP Bulanan
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* SMP IT */}
                      <div className="bg-white p-3 rounded-xl border border-stone-200 space-y-2">
                        <div className="font-bold text-emerald-900">SMP IT Al-Hidayah</div>
                        <div>
                          <label className="text-stone-500">Uang Pangkal (Rp):</label>
                          <input
                            type="number"
                            value={settingsForm.biayaSmp.uangPangkal}
                            onChange={(e) => {
                              const val = Number(e.target.value);
                              setSettingsForm({
                                ...settingsForm,
                                biayaSmp: {
                                  ...settingsForm.biayaSmp,
                                  uangPangkal: val,
                                  totalAwal: val + settingsForm.biayaSmp.pendaftaran + settingsForm.biayaSmp.sppBulanan + settingsForm.biayaSmp.seragamKitab
                                }
                              });
                            }}
                            className="w-full bg-stone-50 border border-stone-300 rounded px-2 py-1 font-mono"
                          />
                        </div>
                        <div>
                          <label className="text-stone-500">SPP Bulanan (Rp):</label>
                          <input
                            type="number"
                            value={settingsForm.biayaSmp.sppBulanan}
                            onChange={(e) => {
                              const val = Number(e.target.value);
                              setSettingsForm({
                                ...settingsForm,
                                biayaSmp: {
                                  ...settingsForm.biayaSmp,
                                  sppBulanan: val,
                                  totalAwal: settingsForm.biayaSmp.uangPangkal + settingsForm.biayaSmp.pendaftaran + val + settingsForm.biayaSmp.seragamKitab
                                }
                              });
                            }}
                            className="w-full bg-stone-50 border border-stone-300 rounded px-2 py-1 font-mono"
                          />
                        </div>
                      </div>

                      {/* SMA IT */}
                      <div className="bg-white p-3 rounded-xl border border-stone-200 space-y-2">
                        <div className="font-bold text-emerald-900">SMA IT Al-Hidayah</div>
                        <div>
                          <label className="text-stone-500">Uang Pangkal (Rp):</label>
                          <input
                            type="number"
                            value={settingsForm.biayaSma.uangPangkal}
                            onChange={(e) => {
                              const val = Number(e.target.value);
                              setSettingsForm({
                                ...settingsForm,
                                biayaSma: {
                                  ...settingsForm.biayaSma,
                                  uangPangkal: val,
                                  totalAwal: val + settingsForm.biayaSma.pendaftaran + settingsForm.biayaSma.sppBulanan + settingsForm.biayaSma.seragamKitab
                                }
                              });
                            }}
                            className="w-full bg-stone-50 border border-stone-300 rounded px-2 py-1 font-mono"
                          />
                        </div>
                        <div>
                          <label className="text-stone-500">SPP Bulanan (Rp):</label>
                          <input
                            type="number"
                            value={settingsForm.biayaSma.sppBulanan}
                            onChange={(e) => {
                              const val = Number(e.target.value);
                              setSettingsForm({
                                ...settingsForm,
                                biayaSma: {
                                  ...settingsForm.biayaSma,
                                  sppBulanan: val,
                                  totalAwal: settingsForm.biayaSma.uangPangkal + settingsForm.biayaSma.pendaftaran + val + settingsForm.biayaSma.seragamKitab
                                }
                              });
                            }}
                            className="w-full bg-stone-50 border border-stone-300 rounded px-2 py-1 font-mono"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-emerald-800 hover:bg-emerald-900 text-white font-semibold rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-md transition-colors"
                  >
                    <Save className="w-4 h-4 text-amber-300" />
                    <span>Simpan Seluruh Pengaturan Website</span>
                  </button>
                </form>
              </div>
            )}

            {/* TAB 3: PUBLIKASI BERITA */}
            {adminTab === 'berita' && (
              <div className="flex-1 overflow-y-auto p-6 max-w-2xl mx-auto w-full space-y-4">
                <div>
                  <h4 className="font-serif font-bold text-lg text-stone-900">Publikasi Berita / Artikel Baru</h4>
                  <p className="text-xs text-stone-500">Artikel yang Anda unggah akan langsung tampil di halaman Berita & Kajian.</p>
                </div>

                {beritaSuccess && (
                  <div className="p-3 bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 rounded-lg flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                    <span>Berita baru berhasil dipublikasikan!</span>
                  </div>
                )}

                <form onSubmit={handleCreateBerita} className="space-y-3 text-xs">
                  <div>
                    <label className="block font-semibold text-stone-700 mb-1">Judul Berita</label>
                    <input
                      type="text"
                      value={beritaForm.judul}
                      onChange={(e) => setBeritaForm({ ...beritaForm, judul: e.target.value })}
                      placeholder="Contoh: Santri Al-Hidayah Juarai Lomba Qira'at..."
                      className="w-full bg-stone-50 border border-stone-300 rounded-lg px-3 py-2 text-stone-800"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold text-stone-700 mb-1">Kategori</label>
                      <select
                        value={beritaForm.kategori}
                        onChange={(e) => setBeritaForm({ ...beritaForm, kategori: e.target.value as any })}
                        className="w-full bg-stone-50 border border-stone-300 rounded-lg px-3 py-2 text-stone-800"
                      >
                        <option value="Kegiatan Pondok">Kegiatan Pondok</option>
                        <option value="Kajian Keislaman">Kajian Keislaman</option>
                        <option value="Prestasi Santri">Prestasi Santri</option>
                        <option value="Info Resmi PSB">Info Resmi PSB</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-semibold text-stone-700 mb-1">Penulis</label>
                      <input
                        type="text"
                        value={beritaForm.penulis}
                        onChange={(e) => setBeritaForm({ ...beritaForm, penulis: e.target.value })}
                        className="w-full bg-stone-50 border border-stone-300 rounded-lg px-3 py-2 text-stone-800"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold text-stone-700 mb-1">Ringkasan Singkat (1-2 Kalimat)</label>
                    <input
                      type="text"
                      value={beritaForm.ringkasan}
                      onChange={(e) => setBeritaForm({ ...beritaForm, ringkasan: e.target.value })}
                      placeholder="Ringkasan yang tampil pada kartu artikel..."
                      className="w-full bg-stone-50 border border-stone-300 rounded-lg px-3 py-2 text-stone-800"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-stone-700 mb-1">Isi Lengkap Berita</label>
                    <textarea
                      value={beritaForm.isi}
                      onChange={(e) => setBeritaForm({ ...beritaForm, isi: e.target.value })}
                      rows={5}
                      placeholder="Tuliskan berita lengkap di sini..."
                      className="w-full bg-stone-50 border border-stone-300 rounded-lg px-3 py-2 text-stone-800"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white rounded-lg font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <PlusCircle className="w-4 h-4" />
                    <span>Terbitkan Berita</span>
                  </button>
                </form>
              </div>
            )}

            {/* TAB 4: KELOLA GALERI */}
            {adminTab === 'galeri' && (
              <div className="flex-1 overflow-y-auto p-6 max-w-2xl mx-auto w-full space-y-4">
                <div>
                  <h4 className="font-serif font-bold text-lg text-stone-900">Unggah Galeri Foto & Video</h4>
                  <p className="text-xs text-stone-500">Tambahkan dokumentasi foto atau link video YouTube profil pesantren.</p>
                </div>

                {galeriSuccess && (
                  <div className="p-3 bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 rounded-lg flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                    <span>Item galeri berhasil ditambahkan!</span>
                  </div>
                )}

                <form onSubmit={handleCreateGaleri} className="space-y-3 text-xs">
                  <div>
                    <label className="block font-semibold text-stone-700 mb-1">Judul Foto / Video</label>
                    <input
                      type="text"
                      value={galeriForm.judul}
                      onChange={(e) => setGaleriForm({ ...galeriForm, judul: e.target.value })}
                      placeholder="Contoh: Suasana Ujian Akhir Semester Santri..."
                      className="w-full bg-stone-50 border border-stone-300 rounded-lg px-3 py-2 text-stone-800"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold text-stone-700 mb-1">Kategori</label>
                      <select
                        value={galeriForm.kategori}
                        onChange={(e) => setGaleriForm({ ...galeriForm, kategori: e.target.value as any })}
                        className="w-full bg-stone-50 border border-stone-300 rounded-lg px-3 py-2 text-stone-800"
                      >
                        <option value="Kegiatan Belajar">Kegiatan Belajar</option>
                        <option value="Ibadah & Tahfidz">Ibadah & Tahfidz</option>
                        <option value="Fasilitas Pondok">Fasilitas Pondok</option>
                        <option value="Ekstrakurikuler">Ekstrakurikuler</option>
                        <option value="Video Profil">Video Profil</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-semibold text-stone-700 mb-1">Tipe Media</label>
                      <select
                        value={galeriForm.tipe}
                        onChange={(e) => setGaleriForm({ ...galeriForm, tipe: e.target.value as any })}
                        className="w-full bg-stone-50 border border-stone-300 rounded-lg px-3 py-2 text-stone-800"
                      >
                        <option value="foto">Foto Dokumentasi</option>
                        <option value="video">Video Embed (YouTube)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold text-stone-700 mb-1">Keterangan / Caption Singkat</label>
                    <input
                      type="text"
                      value={galeriForm.caption}
                      onChange={(e) => setGaleriForm({ ...galeriForm, caption: e.target.value })}
                      placeholder="Deskripsi singkat momen kegiatan..."
                      className="w-full bg-stone-50 border border-stone-300 rounded-lg px-3 py-2 text-stone-800"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white rounded-lg font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <PlusCircle className="w-4 h-4" />
                    <span>Tambahkan ke Galeri</span>
                  </button>
                </form>
              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
};
