export type JenjangPendidikan = 
  | 'SMP IT Al-Hidayah Mancak'
  | 'SMA IT Al-Hidayah Mancak'
  | 'Program Tahfidz Takhassus';

export type StatusPendaftaran = 
  | 'Menunggu Verifikasi'
  | 'Berkas Lengkap'
  | 'Lulus Seleksi'
  | 'Cadangan';

export interface PendaftaranPSB {
  id: string;
  noPendaftaran: string;
  tanggalDaftar: string;
  status: StatusPendaftaran;
  jenjang: JenjangPendidikan;
  jalur: 'Reguler' | 'Prestasi Tahfidz' | 'Beasiswa Yatim & Dhuafa';
  namaLengkap: string;
  jenisKelamin: 'Laki-laki' | 'Perempuan';
  nisn: string;
  nik: string;
  tempatLahir: string;
  tanggalLahir: string;
  asalSekolah: string;
  namaAyah: string;
  pekerjaanAyah: string;
  namaIbu: string;
  pekerjaanIbu: string;
  noWhatsApp: string;
  alamatLengkap: string;
  catatanKhusus?: string;
  hafalanQurAn: string;
}

export interface BeritaArtikel {
  id: string;
  judul: string;
  slug: string;
  kategori: 'Kegiatan Pondok' | 'Kajian Keislaman' | 'Prestasi Santri' | 'Info Resmi PSB';
  tanggal: string;
  penulis: string;
  ringkasan: string;
  isi: string;
  gambar: string;
  dibaca: number;
}

export interface GaleriItem {
  id: string;
  judul: string;
  kategori: 'Kegiatan Belajar' | 'Ibadah & Tahfidz' | 'Fasilitas Pondok' | 'Ekstrakurikuler' | 'Video Profil';
  tipe: 'foto' | 'video';
  url: string;
  caption: string;
  tanggal: string;
}

export interface UstadzPengasuh {
  id: string;
  nama: string;
  gelar: string;
  jabatan: string;
  keahlian: string;
  latarPendidikan: string;
  foto: string;
  pesanSingkat: string;
}

export interface FasilitasItem {
  id: string;
  nama: string;
  kategori: string;
  deskripsi: string;
  kapasitas: string;
  gambar: string;
  spesifikasi: string[];
}

export interface JadwalGelombang {
  gelombang: string;
  nama: string;
  periode: string;
  tesSeleksi: string;
  pengumuman: string;
  daftarUlang: string;
  status: 'Aktif' | 'Akan Datang' | 'Ditutup';
  kuotaTersedia: number;
  kuotaTotal: number;
}

export interface SettingsPesantren {
  nama: string;
  namaPendek: string;
  logoUrl: string;
  pimpinanNama: string;
  pimpinanGelar: string;
  pimpinanJabatan: string;
  pimpinanFoto: string;
  pimpinanSambutan: string;
  telepon: string;
  whatsappPanitia: string;
  email: string;
  alamat: string;
  nspp: string;
  npsnSmp: string;
  npsnSma: string;
  biayaSmp: {
    nama: string;
    pendaftaran: number;
    uangPangkal: number;
    sppBulanan: number;
    seragamKitab: number;
    totalAwal: number;
    keterangan: string;
  };
  biayaSma: {
    nama: string;
    pendaftaran: number;
    uangPangkal: number;
    sppBulanan: number;
    seragamKitab: number;
    totalAwal: number;
    keterangan: string;
  };
  biayaTahfidz: {
    nama: string;
    pendaftaran: number;
    uangPangkal: number;
    sppBulanan: number;
    seragamKitab: number;
    totalAwal: number;
    keterangan: string;
  };
}
