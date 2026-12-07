import { 
  collection, 
  deleteDoc, 
  doc, 
  getDoc, 
  getDocs, 
  limit, 
  setDoc, 
  updateDoc 
} from 'firebase/firestore';
import { signInWithPopup, signOut } from 'firebase/auth';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../firebase';
import { BeritaArtikel, GaleriItem, PendaftaranPSB, SettingsPesantren } from '../types';
import { BERITA_DATA, GALERI_DATA, INITIAL_PENDAFTARAN, INITIAL_SETTINGS, PONDOK_INFO } from './initialData';

const KEY_PENDAFTARAN = 'alhidayah_psb_pendaftaran_v2';
const KEY_BERITA = 'alhidayah_berita_v2';
const KEY_GALERI = 'alhidayah_galeri_v2';
const KEY_SETTINGS = 'alhidayah_settings_v3';
const KEY_ADMIN_LOGGED = 'alhidayah_admin_auth';

// -------------------------------------------------------------
// SETTINGS
// -------------------------------------------------------------
export const getStoredSettings = (): SettingsPesantren => {
  try {
    const raw = localStorage.getItem(KEY_SETTINGS);
    if (!raw) {
      localStorage.setItem(KEY_SETTINGS, JSON.stringify(INITIAL_SETTINGS));
      return INITIAL_SETTINGS;
    }
    const parsed = JSON.parse(raw);
    return { ...INITIAL_SETTINGS, ...parsed };
  } catch {
    return INITIAL_SETTINGS;
  }
};

export const saveStoredSettings = async (settings: SettingsPesantren): Promise<void> => {
  try {
    localStorage.setItem(KEY_SETTINGS, JSON.stringify(settings));
    window.dispatchEvent(new Event('alhidayah_settings_updated'));

    // Sync to Firestore
    try {
      await setDoc(doc(db, 'settings', 'general'), settings, { merge: true });
    } catch (err) {
      console.warn('Firestore settings sync skipped or offline:', err);
    }
  } catch (err) {
    console.error('Failed to save settings', err);
  }
};

export const resetStoredSettings = async (): Promise<SettingsPesantren> => {
  try {
    localStorage.setItem(KEY_SETTINGS, JSON.stringify(INITIAL_SETTINGS));
    window.dispatchEvent(new Event('alhidayah_settings_updated'));
    try {
      await setDoc(doc(db, 'settings', 'general'), INITIAL_SETTINGS);
    } catch (err) {
      console.warn('Firestore reset skipped:', err);
    }
    return INITIAL_SETTINGS;
  } catch {
    return INITIAL_SETTINGS;
  }
};

// -------------------------------------------------------------
// PENDAFTARAN (PSB ONLINE)
// -------------------------------------------------------------
export const getStoredPendaftaran = (): PendaftaranPSB[] => {
  try {
    const raw = localStorage.getItem(KEY_PENDAFTARAN);
    if (!raw) {
      localStorage.setItem(KEY_PENDAFTARAN, JSON.stringify(INITIAL_PENDAFTARAN));
      return INITIAL_PENDAFTARAN;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_PENDAFTARAN;
  }
};

export const saveStoredPendaftaran = (data: PendaftaranPSB[]): void => {
  try {
    localStorage.setItem(KEY_PENDAFTARAN, JSON.stringify(data));
    window.dispatchEvent(new Event('alhidayah_pendaftaran_updated'));
  } catch (err) {
    console.error('Failed to save pendaftaran', err);
  }
};

export const addPendaftaran = async (
  data: Omit<PendaftaranPSB, 'id' | 'noPendaftaran' | 'tanggalDaftar' | 'status'>
): Promise<PendaftaranPSB> => {
  const current = getStoredPendaftaran();
  const nextNum = current.length + 1;
  const padNum = String(nextNum).padStart(3, '0');
  const now = new Date();
  const tanggalDaftar = now.toISOString().split('T')[0];
  const newId = 'psb-' + Date.now();

  const newEntry: PendaftaranPSB = {
    ...data,
    id: newId,
    noPendaftaran: `PSB-2026-${padNum}`,
    tanggalDaftar,
    status: 'Menunggu Verifikasi',
  };

  const updated = [newEntry, ...current];
  saveStoredPendaftaran(updated);

  // Save to Firebase Firestore
  try {
    await setDoc(doc(db, 'pendaftaran', newId), newEntry);
    console.log('Pendaftaran berhasil disimpan ke Firestore:', newId);
  } catch (error) {
    console.warn('Firestore pendaftaran write fallback to local storage:', error);
  }

  return newEntry;
};

export const updateStatusPendaftaran = async (id: string, status: PendaftaranPSB['status']): Promise<void> => {
  const current = getStoredPendaftaran();
  const updated = current.map(item => item.id === id ? { ...item, status } : item);
  saveStoredPendaftaran(updated);

  // Update in Firebase Firestore
  try {
    await updateDoc(doc(db, 'pendaftaran', id), { status });
  } catch (error) {
    console.warn('Firestore update status fallback:', error);
  }
};

export const deletePendaftaran = async (id: string): Promise<void> => {
  const current = getStoredPendaftaran();
  const updated = current.filter(item => item.id !== id);
  saveStoredPendaftaran(updated);

  // Delete in Firebase Firestore
  try {
    await deleteDoc(doc(db, 'pendaftaran', id));
  } catch (error) {
    console.warn('Firestore delete fallback:', error);
  }
};

// -------------------------------------------------------------
// BERITA & ARTIKEL
// -------------------------------------------------------------
export const getStoredBerita = (): BeritaArtikel[] => {
  try {
    const raw = localStorage.getItem(KEY_BERITA);
    if (!raw) {
      localStorage.setItem(KEY_BERITA, JSON.stringify(BERITA_DATA));
      return BERITA_DATA;
    }
    return JSON.parse(raw);
  } catch {
    return BERITA_DATA;
  }
};

export const addBerita = async (item: Omit<BeritaArtikel, 'id' | 'dibaca'>): Promise<BeritaArtikel> => {
  const current = getStoredBerita();
  const newId = 'berita-' + Date.now();
  const newItem: BeritaArtikel = {
    ...item,
    id: newId,
    dibaca: 1,
  };
  const updated = [newItem, ...current];
  localStorage.setItem(KEY_BERITA, JSON.stringify(updated));
  window.dispatchEvent(new Event('alhidayah_berita_updated'));

  // Sync to Firestore
  try {
    await setDoc(doc(db, 'berita', newId), newItem);
  } catch (error) {
    console.warn('Firestore berita save fallback:', error);
  }

  return newItem;
};

// -------------------------------------------------------------
// GALERI
// -------------------------------------------------------------
export const getStoredGaleri = (): GaleriItem[] => {
  try {
    const raw = localStorage.getItem(KEY_GALERI);
    if (!raw) {
      localStorage.setItem(KEY_GALERI, JSON.stringify(GALERI_DATA));
      return GALERI_DATA;
    }
    return JSON.parse(raw);
  } catch {
    return GALERI_DATA;
  }
};

export const addGaleri = async (item: Omit<GaleriItem, 'id'>): Promise<GaleriItem> => {
  const current = getStoredGaleri();
  const newId = 'gal-' + Date.now();
  const newItem: GaleriItem = {
    ...item,
    id: newId,
  };
  const updated = [newItem, ...current];
  localStorage.setItem(KEY_GALERI, JSON.stringify(updated));
  window.dispatchEvent(new Event('alhidayah_galeri_updated'));

  // Sync to Firestore
  try {
    await setDoc(doc(db, 'galeri', newId), newItem);
  } catch (error) {
    console.warn('Firestore galeri save fallback:', error);
  }

  return newItem;
};

// -------------------------------------------------------------
// AUTH & ADMIN
// -------------------------------------------------------------
export const isAdminAuthenticated = (): boolean => {
  const isPin = localStorage.getItem(KEY_ADMIN_LOGGED) === 'true';
  const isGoogle = !!auth.currentUser;
  return isPin || isGoogle;
};

export const setAdminAuthenticated = (val: boolean): void => {
  if (val) {
    localStorage.setItem(KEY_ADMIN_LOGGED, 'true');
  } else {
    localStorage.removeItem(KEY_ADMIN_LOGGED);
    signOut(auth).catch(() => {});
  }
};

export const loginWithGoogleAdmin = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    setAdminAuthenticated(true);
    return result.user;
  } catch (err) {
    console.error('Google Sign-in failed', err);
    throw err;
  }
};

// -------------------------------------------------------------
// WHATSAPP GENERATOR
// -------------------------------------------------------------
export const generateWhatsAppPSBUrl = (entry: PendaftaranPSB): string => {
  const settings = getStoredSettings();
  const targetPhone = settings.whatsappPanitia || PONDOK_INFO.whatsappPanitia;

  const message = `*KONFIRMASI PENDAFTARAN SANTRI BARU (PSB ONLINE)*
*${settings.nama}*
Tahun Ajaran 2026/2027

Assalamu'alaikum Wr. Wb. Panitia PSB, saya ingin mengonfirmasi pendaftaran dengan data berikut:

*No. Pendaftaran:* ${entry.noPendaftaran}
*Jenjang:* ${entry.jenjang}
*Jalur:* ${entry.jalur}
*Nama Santri:* ${entry.namaLengkap} (${entry.jenisKelamin})
*NISN:* ${entry.nisn}
*Asal Sekolah:* ${entry.asalSekolah}
*Hafalan Qur'an:* ${entry.hafalanQurAn || 'Belum ada'}

*Data Orang Tua:*
*Nama Ayah/Wali:* ${entry.namaAyah} (${entry.pekerjaanAyah})
*Nama Ibu:* ${entry.namaIbu} (${entry.pekerjaanIbu})
*No. WhatsApp:* ${entry.noWhatsApp}
*Alamat:* ${entry.alamatLengkap}

Mohon arahan jadwal tes seleksi dan kelengkapan berkas selanjutnya. Terima kasih.
Wassalamu'alaikum Wr. Wb.`;

  return `https://wa.me/${targetPhone}?text=${encodeURIComponent(message)}`;
};

// -------------------------------------------------------------
// EXPORT TO CSV
// -------------------------------------------------------------
export const exportPendaftaranToCSV = (data: PendaftaranPSB[]): void => {
  const headers = [
    'No Pendaftaran',
    'Tanggal Daftar',
    'Status',
    'Jenjang',
    'Jalur',
    'Nama Lengkap',
    'Jenis Kelamin',
    'NISN',
    'NIK',
    'Tempat Lahir',
    'Tanggal Lahir',
    'Asal Sekolah',
    'Hafalan Qur\'an',
    'Nama Ayah',
    'Pekerjaan Ayah',
    'Nama Ibu',
    'Pekerjaan Ibu',
    'No WhatsApp',
    'Alamat Lengkap',
    'Catatan Khusus'
  ];

  const rows = data.map(item => [
    `"${item.noPendaftaran}"`,
    `"${item.tanggalDaftar}"`,
    `"${item.status}"`,
    `"${item.jenjang}"`,
    `"${item.jalur}"`,
    `"${item.namaLengkap.replace(/"/g, '""')}"`,
    `"${item.jenisKelamin}"`,
    `"${item.nisn}"`,
    `"${item.nik}"`,
    `"${item.tempatLahir.replace(/"/g, '""')}"`,
    `"${item.tanggalLahir}"`,
    `"${item.asalSekolah.replace(/"/g, '""')}"`,
    `"${item.hafalanQurAn.replace(/"/g, '""')}"`,
    `"${item.namaAyah.replace(/"/g, '""')}"`,
    `"${item.pekerjaanAyah.replace(/"/g, '""')}"`,
    `"${item.namaIbu.replace(/"/g, '""')}"`,
    `"${item.pekerjaanIbu.replace(/"/g, '""')}"`,
    `"${item.noWhatsApp}"`,
    `"${item.alamatLengkap.replace(/"/g, '""')}"`,
    `"${(item.catatanKhusus || '').replace(/"/g, '""')}"`
  ]);

  const csvContent = '\uFEFF' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.setAttribute('href', url);
  a.setAttribute('download', `Data_PSB_Ponpes_AlHidayah_Mancak_${new Date().toISOString().split('T')[0]}.csv`);
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
};
