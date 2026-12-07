import { BeritaArtikel, FasilitasItem, GaleriItem, JadwalGelombang, PendaftaranPSB, SettingsPesantren, UstadzPengasuh } from '../types';

export const PONDOK_INFO = {
  nama: 'Pondok Pesantren Al-Hidayah Mancak',
  namaPendek: 'Ponpes Al-Hidayah Mancak',
  logoUrl: '/assets/aistudio/logo_ig_4055f735.jpg',
  nspp: '510036040129',
  npsnSmp: '69987654',
  npsnSma: '69987655',
  motto: 'Membentuk Generasi Qur\'ani, Berakhlakul Karimah, Unggul dalam Ilmu & Bahasa',
  mottoArabic: 'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ',
  mottoArabicArti: 'Sebaik-baik kalian adalah orang yang belajar Al-Qur\'an dan mengajarkannya (HR. Bukhari)',
  alamat: 'Jln. Raya Mancak Km. 02, Kp. Cibanteng, Kecamatan Mancak, Kabupaten Serang, Provinsi Banten 42165',
  email: 'smpislamterpadualhidayah12@gmail.com',
  telepon: '089699389990',
  whatsappPanitia: '6289699389990',
  whatsappAdmin: '6289699389990',
  sosmed: {
    facebook: 'https://facebook.com/ponpesalhidayahmancak',
    instagram: 'https://instagram.com/alhidayah_mancak',
    youtube: 'https://youtube.com/@alhidayahmancak',
  },
  koordinat: {
    lat: -6.1784,
    lng: 106.0125,
  },
  statistik: {
    santriMukim: 420,
    alumni: 1250,
    asatidz: 36,
    santriTahfidz30Juz: 48,
    ekstrakurikuler: 14,
  }
};

export const PIMPINAN_PONDOK: UstadzPengasuh = {
  id: 'pengasuh-1',
  nama: 'H. Hidayatullah, S.Pd.I',
  gelar: 'S.Pd.I',
  jabatan: 'Pimpinan & Pengasuh Pondok Pesantren Al-Hidayah Mancak',
  keahlian: 'Pendidikan Islam, Manajemen Pesantren & Pengembangan Karakter Santri',
  latarPendidikan: 'Sarjana Pendidikan Islam (S.Pd.I) & Pesantren Salaf Terkemuka',
  foto: '/assets/aistudio/Canva_-_download_d49e24f9.png',
  pesanSingkat: 'Pondok Pesantren Al-Hidayah Mancak didirikan dengan niat tulus mengabdi kepada umat, membina santriwan dan santriwati berakhlak mulia melalui perpaduan kokoh antara kajian kitab kuning salafiyah, tahfidzul Qur\'an mutqin, serta pendidikan formal SMP IT dan SMA IT Al-Hidayah Mancak yang unggul.'
};

export const DEWAN_ASATIDZ: UstadzPengasuh[] = [
  PIMPINAN_PONDOK,
  {
    id: 'asatidz-2',
    nama: 'Ust. H. Fathurrahman, S.Pd.I., Al-Hafizh',
    gelar: 'Al-Hafizh 30 Juz Mutqin',
    jabatan: 'Kepala Bagian Tahfidz & Kepesantrenan',
    keahlian: 'Tahfidzul Qur\'an, Qira\'ah Sab\'ah & Tajwid Bersanad',
    latarPendidikan: 'PTIQ Jakarta, Sanad Tahfidz Riwayat Hafsh \'an \'Ashim',
    foto: '/src/assets/images/santri_belajar_mengaji_1796670009621.jpg',
    pesanSingkat: 'Menghafal Al-Qur\'an adalah perjalanan menjaga firman Allah di dalam dada, membentuk akhlak mulia dalam setiap hembusan nafas.'
  },
  {
    id: 'asatidz-3',
    nama: 'Ustzh. Dra. Hj. Siti Maryam, M.Pd.',
    gelar: 'M.Pd.',
    jabatan: 'Kepala Sekolah SMP IT Al-Hidayah Mancak',
    keahlian: 'Manajemen Pendidikan Islam & Karakter Siswa',
    latarPendidikan: 'Universitas Sultan Ageng Tirtayasa (UNTIRTA) Serang',
    foto: '/src/assets/images/santriwati_tahfidz_1796670011624.jpg',
    pesanSingkat: 'Pendidikan terpadu mengantarkan ananda menjadi pribadi beriman tangguh, santun kepada orang tua, dan unggul dalam prestasi akademik.'
  },
  {
    id: 'asatidz-4',
    nama: 'Ust. Muhammad Ridwan, S.Ag., M.Ag.',
    gelar: 'M.Ag.',
    jabatan: 'Kepala Sekolah SMA IT Al-Hidayah Mancak',
    keahlian: 'Nahwu Sharaf, Balaghah & Bahasa Arab',
    latarPendidikan: 'UIN Sunan Gunung Djati Bandung & Pesantren Lirboyo',
    foto: '/src/assets/images/ponpes_hero_building_1796670008872.jpg',
    pesanSingkat: 'Penguasaan bahasa Arab dan sains modern membekali santri bersaing di perguruan tinggi favorit dalam maupun luar negeri.'
  }
];

export const JADWAL_GELOMBANG_DATA: JadwalGelombang[] = [
  {
    gelombang: 'Gelombang I',
    nama: 'Jalur Prestasi & Minat Awal (Early Bird)',
    periode: '1 Januari – 31 Maret 2026',
    tesSeleksi: '5 April 2026',
    pengumuman: '8 April 2026',
    daftarUlang: '9 – 16 April 2026',
    status: 'Aktif',
    kuotaTersedia: 42,
    kuotaTotal: 80,
  },
  {
    gelombang: 'Gelombang II',
    nama: 'Jalur Reguler & Penjurusan',
    periode: '1 April – 25 Juni 2026',
    tesSeleksi: '28 Juni 2026',
    pengumuman: '1 Juli 2026',
    daftarUlang: '2 – 10 Juli 2026',
    status: 'Akan Datang',
    kuotaTersedia: 70,
    kuotaTotal: 70,
  }
];

export const BIAYA_DATA = {
  smp: {
    nama: 'SMP IT Al-Hidayah Mancak (Boarding / Asrama)',
    pendaftaran: 250000,
    uangPangkal: 6500000,
    sppBulanan: 1100000,
    seragamKitab: 1450000,
    totalAwal: 9300000,
    keterangan: 'SPP bulanan sudah mencakup asrama, makan 3x sehari bergizi seimbang, laundry seragam, dan pembinaan kepesantrenan 24 jam.'
  },
  sma: {
    nama: 'SMA IT Al-Hidayah Mancak (Boarding / Asrama)',
    pendaftaran: 250000,
    uangPangkal: 6800000,
    sppBulanan: 1200000,
    seragamKitab: 1550000,
    totalAwal: 9800000,
    keterangan: 'Kurikulum SMA IT terpadu peminatan MIPA dan IPS serta intensif pembekalan tembus PTN & beasiswa kuliah.'
  },
  tahfidz: {
    nama: 'Program Takhassus Tahfidzul Qur\'an 30 Juz',
    pendaftaran: 250000,
    uangPangkal: 5500000,
    sppBulanan: 1000000,
    seragamKitab: 1200000,
    totalAwal: 7950000,
    keterangan: 'Tersedia beasiswa penuh & keringanan uang pangkal hingga 50% bagi calon santri yang memiliki hafalan minimal 3 Juz lancar.'
  }
};

export const INITIAL_SETTINGS: SettingsPesantren = {
  nama: PONDOK_INFO.nama,
  namaPendek: PONDOK_INFO.namaPendek,
  logoUrl: PONDOK_INFO.logoUrl,
  pimpinanNama: PIMPINAN_PONDOK.nama,
  pimpinanGelar: PIMPINAN_PONDOK.gelar,
  pimpinanJabatan: PIMPINAN_PONDOK.jabatan,
  pimpinanFoto: PIMPINAN_PONDOK.foto,
  pimpinanSambutan: PIMPINAN_PONDOK.pesanSingkat,
  telepon: PONDOK_INFO.telepon,
  whatsappPanitia: PONDOK_INFO.whatsappPanitia,
  email: PONDOK_INFO.email,
  alamat: PONDOK_INFO.alamat,
  nspp: PONDOK_INFO.nspp,
  npsnSmp: PONDOK_INFO.npsnSmp,
  npsnSma: PONDOK_INFO.npsnSma,
  biayaSmp: BIAYA_DATA.smp,
  biayaSma: BIAYA_DATA.sma,
  biayaTahfidz: BIAYA_DATA.tahfidz,
};

export const INITIAL_PENDAFTARAN: PendaftaranPSB[] = [
  {
    id: 'psb-101',
    noPendaftaran: 'PSB-2026-001',
    tanggalDaftar: '2026-01-12',
    status: 'Lulus Seleksi',
    jenjang: 'SMP IT Al-Hidayah Mancak',
    jalur: 'Prestasi Tahfidz',
    namaLengkap: 'Muhammad Faiz Ramadhan',
    jenisKelamin: 'Laki-laki',
    nisn: '0102938471',
    nik: '3604121508120001',
    tempatLahir: 'Serang',
    tanggalLahir: '2012-08-15',
    asalSekolah: 'SDIT Nurul Fikri Serang',
    namaAyah: 'Drs. H. Hendra Wijaya',
    pekerjaanAyah: 'PNS Pemkab Serang',
    namaIbu: 'Hj. Ratna Sari, S.Pd.',
    pekerjaanIbu: 'Guru',
    noWhatsApp: '089699389990',
    alamatLengkap: 'Jl. Raya Mancak - Anyer Km. 4, Mancak, Kabupaten Serang',
    hafalanQurAn: '4 Juz (Juz 30, 29, 28, 1)',
    catatanKhusus: 'Tertarik aktif di ekstrakurikuler Hadroh dan Pidato Bahasa Arab.'
  },
  {
    id: 'psb-102',
    noPendaftaran: 'PSB-2026-002',
    tanggalDaftar: '2026-01-15',
    status: 'Berkas Lengkap',
    jenjang: 'SMA IT Al-Hidayah Mancak',
    jalur: 'Reguler',
    namaLengkap: 'Aisyah Humaira Putri',
    jenisKelamin: 'Perempuan',
    nisn: '0098761234',
    nik: '3604125810090002',
    tempatLahir: 'Cilegon',
    tanggalLahir: '2009-10-18',
    asalSekolah: 'SMP IT Al-Hidayah Mancak',
    namaAyah: 'Ahmad Syafi\'i',
    pekerjaanAyah: 'Karyawan Swasta Krakatau Steel',
    namaIbu: 'Nurhasanah',
    pekerjaanIbu: 'Wiraswasta',
    noWhatsApp: '085798765432',
    alamatLengkap: 'Komplek Griya Cilegon Blok C2 No. 14, Cilegon, Banten',
    hafalanQurAn: '3 Juz (Juz 30, 29, 28)',
    catatanKhusus: 'Melanjutkan jenjang SMA IT Al-Hidayah Mancak.'
  },
  {
    id: 'psb-103',
    noPendaftaran: 'PSB-2026-003',
    tanggalDaftar: '2026-01-20',
    status: 'Menunggu Verifikasi',
    jenjang: 'Program Tahfidz Takhassus',
    jalur: 'Prestasi Tahfidz',
    namaLengkap: 'Zaidan Al-Farisi',
    jenisKelamin: 'Laki-laki',
    nisn: '0112456789',
    nik: '3604122403130003',
    tempatLahir: 'Pandeglang',
    tanggalLahir: '2013-03-24',
    asalSekolah: 'SD Negeri 1 Mancak',
    namaAyah: 'Tb. Maman Sulaiman',
    pekerjaanAyah: 'Wiraswasta Perkebunan',
    namaIbu: 'Ratu Rohmah',
    pekerjaanIbu: 'Ibu Rumah Tangga',
    noWhatsApp: '087811223344',
    alamatLengkap: 'Kp. Pasir Gadung RT 02/RW 01, Mancak, Serang - Banten',
    hafalanQurAn: '1 Juz (Juz 30)',
    catatanKhusus: 'Rekomendasi dari tokoh masyarakat setempat.'
  },
  {
    id: 'psb-104',
    noPendaftaran: 'PSB-2026-004',
    tanggalDaftar: '2026-01-26',
    status: 'Berkas Lengkap',
    jenjang: 'SMP IT Al-Hidayah Mancak',
    jalur: 'Beasiswa Yatim & Dhuafa',
    namaLengkap: 'Fatimah Azzahra',
    jenisKelamin: 'Perempuan',
    nisn: '0123984711',
    nik: '3604126207120004',
    tempatLahir: 'Serang',
    tanggalLahir: '2012-07-22',
    asalSekolah: 'MI Cibanteng Mancak',
    namaAyah: 'Alm. Ujang Suherman',
    pekerjaanAyah: 'Almarhum',
    namaIbu: 'Enok Sumiati',
    pekerjaanIbu: 'Pedagang Tradisional',
    noWhatsApp: '081399887766',
    alamatLengkap: 'Kp. Cibanteng Kolot RT 05/02, Kec. Mancak, Kab. Serang',
    hafalanQurAn: '2 Juz',
    catatanKhusus: 'Mengajukan beasiswa penuh pendidikan asrama.'
  }
];

export const BERITA_DATA: BeritaArtikel[] = [
  {
    id: 'berita-1',
    judul: 'Pembukaan Pendaftaran Santri Baru (PSB) SMP IT & SMA IT Al-Hidayah Mancak TA 2026/2027',
    slug: 'pembukaan-psb-2026-2027',
    kategori: 'Info Resmi PSB',
    tanggal: '05 Januari 2026',
    penulis: 'Panitia PSB Ponpes Al-Hidayah',
    ringkasan: 'Ponpes Al-Hidayah Mancak membuka pendaftaran santri baru untuk jenjang SMP IT, SMA IT, dan Program Tahfidz Takhassus 30 Juz.',
    isi: `Pondok Pesantren Al-Hidayah Mancak yang berlokasi di Jln. Raya Mancak Km. 02, Kp. Cibanteng, Kecamatan Mancak, Kabupaten Serang secara resmi membuka Penerimaan Santri Baru (PSB) Tahun Ajaran 2026/2027.\n\nPimpinan Pondok, H. Hidayatullah, S.Pd.I, menyampaikan bahwa pesantren terus meningkatkan mutu kurikulum integratif yang memadukan penguasaan kitab kuning, tahfidz Al-Qur'an mutqin, serta pendidikan formal SMP IT dan SMA IT Al-Hidayah Mancak yang modern dan berkarakter islami kuat.\n\nPendaftaran dapat dilakukan melalui portal online resmi ini atau langsung menghubungi panitia di nomor 089699389990.`,
    gambar: '/src/assets/images/ponpes_hero_building_1796670008872.jpg',
    dibaca: 1420
  },
  {
    id: 'berita-2',
    judul: 'Wisuda Tahfidz Al-Qur\'an Juz 30 dan Khotmil Kutub Santri Al-Hidayah Berlangsung Khidmat',
    slug: 'wisuda-tahfidz-khotmil-kutub',
    kategori: 'Kegiatan Pondok',
    tanggal: '18 Desember 2025',
    penulis: 'Bagian Humas & Dokumentasi',
    ringkasan: 'Sebanyak 65 santriwan dan santriwati diwisuda setelah menuntaskan hafalan Al-Qur\'an serta khatam kitab Fathul Qorib dan Jurumiyah.',
    isi: `Suasana haru dan penuh rasa syukur menyelimuti Masjid Jami' Baiturrahman Ponpes Al-Hidayah Mancak dalam gelaran Haflah Wisuda Tahfidz Al-Qur'an dan Khotmil Kutub.\n\nPimpinan Pondok H. Hidayatullah, S.Pd.I bersama para asatidz menyematkan mahkota simbolis kepada para santri berprestasi disaksikan oleh seluruh orang tua wali santri.`,
    gambar: '/src/assets/images/santriwati_tahfidz_1796670011624.jpg',
    dibaca: 890
  },
  {
    id: 'berita-3',
    judul: 'Kajian Rutin Kitab Ta\'limul Muta\'allim: Membangun Pondasi Adab Sebelum Ilmu',
    slug: 'kajian-adab-talimul-mutaallim',
    kategori: 'Kajian Keislaman',
    tanggal: '24 November 2025',
    penulis: 'H. Hidayatullah, S.Pd.I',
    ringkasan: 'Adab adalah mahkota penuntut ilmu. Tanpa adab yang luhur, keluasan ilmu justru dapat memicu kesombongan.',
    isi: `Dalam tradisi pesantren salafiyah, mempelajari adab senantiasa didahulukan sebelum mendalami cabang ilmu lainnya. Imam Malik rahimahullah berpesan kepada muridnya: "Pelajarilah adab sebelum engkau mempelajari ilmu."\n\nMelalui bimbingan rutin Pimpinan Pondok H. Hidayatullah, S.Pd.I dan dewan asatidz, santri Al-Hidayah Mancak dididik senantiasa santun kepada orang tua, memuliakan guru, dan istiqomah dalam ibadah.`,
    gambar: '/src/assets/images/santri_belajar_mengaji_1796670009621.jpg',
    dibaca: 1120
  },
  {
    id: 'berita-4',
    judul: 'Santri SMP IT & SMA IT Al-Hidayah Raih Prestasi Lomba Bahasa Arab & Kaligrafi se-Banten',
    slug: 'santri-juara-pidato-dan-kaligrafi',
    kategori: 'Prestasi Santri',
    tanggal: '10 November 2025',
    penulis: 'Bagian Kesiswaan & Bahasa',
    ringkasan: 'Delegasi Ponpes Al-Hidayah Mancak kembali menorehkan prestasi gemilang pada ajang Pekan Olahraga dan Seni Pesantren.',
    isi: `Alhamdulillah, santri Ponpes Al-Hidayah Mancak jenjang SMP IT dan SMA IT berhasil menjuarai berbagai perlombaan seni kaligrafi dan pidato 3 bahasa tingkat Provinsi Banten.`,
    gambar: '/src/assets/images/santri_belajar_mengaji_1796670009621.jpg',
    dibaca: 760
  }
];

export const FASILITAS_DATA: FasilitasItem[] = [
  {
    id: 'fas-1',
    nama: 'Masjid Jami\' Baiturrahman',
    kategori: 'Ibadah',
    deskripsi: 'Pusat spiritual dan kegiatan santri, sholat lima waktu berjamaah, tahfidz Al-Qur\'an halaqah ba\'da shubuh, dan kajian umum kitab kuning.',
    kapasitas: '1.000 Jamaah',
    gambar: '/src/assets/images/ponpes_hero_building_1796670008872.jpg',
    spesifikasi: ['Karpet Sajadah Tebal & Sejuk', 'Sound System Digital', 'Tempat Wudhu Luas', 'Perpustakaan Kitab di Serambi']
  },
  {
    id: 'fas-2',
    nama: 'Asrama Putra & Putri Terpisah',
    kategori: 'Hunian Santri',
    deskripsi: 'Gedung asrama bertingkat dengan ventilasi udara segar pegunungan Mancak, ranjang bertingkat kokoh, lemari per santri, dan pengawasan 24 jam oleh musyrif/musyrifah.',
    kapasitas: '600 Ranjang Santri',
    gambar: '/src/assets/images/santriwati_tahfidz_1796670011624.jpg',
    spesifikasi: ['Kamar Mandi Bersih di Setiap Lantai', 'CCTV Keamanan Koridor', 'Layanan Laundry Pesantren', 'Jadwal Piket Kebersihan']
  },
  {
    id: 'fas-3',
    nama: 'Gedung Sekolah SMP IT & SMA IT Al-Hidayah',
    kategori: 'Akademik',
    deskripsi: 'Ruang kelas ber-AC dengan proyektor multimedia, laboratorium sains (Fisika, Kimia, Biologi), dan lab komputer terkoneksi internet sehat.',
    kapasitas: '24 Ruang Kelas Standar Nasional',
    gambar: '/src/assets/images/santri_belajar_mengaji_1796670009621.jpg',
    spesifikasi: ['Laboratorium Komputer & Internet Sehat', 'Laboratorium IPA & Sains', 'Audio Sound Lab Bahasa', 'Papan Smartboard']
  },
  {
    id: 'fas-4',
    nama: 'Perpustakaan Khazanah Islam & Umum',
    kategori: 'Perpustakaan',
    deskripsi: 'Koleksi ribuan judul kitab kuning klasik (Turats), tafsir, hadits, ensiklopedia Islam, buku pelajaran umum, dan literatur sains.',
    kapasitas: '5.000+ Judul Buku & Kitab',
    gambar: '/src/assets/images/santriwati_tahfidz_1796670011624.jpg',
    spesifikasi: ['Area Baca Tenang Ber-AC', 'Katalog Digital', 'Meja Rehal Kajian Kitab', 'Koleksi Karya Tulis Santri']
  },
  {
    id: 'fas-5',
    nama: 'Sarana Olahraga Terpadu',
    kategori: 'Olahraga',
    deskripsi: 'Lapangan serbaguna untuk futsal santri, voli, bulutangkis, arena latihan silat Tapak Suci, dan area panahan (archery sunnah).',
    kapasitas: 'Outdoor Sport Center',
    gambar: '/src/assets/images/ponpes_hero_building_1796670008872.jpg',
    spesifikasi: ['Lapangan Futsal Cor Halus', 'Lapangan Bola Voli', 'Target Panahan Standar', 'Matras Silat & Beladiri']
  },
  {
    id: 'fas-6',
    nama: 'Pos Kesehatan Pesantren (Poskestren) & Dapur Gizi Halal',
    kategori: 'Layanan Santri',
    deskripsi: 'Pelayanan kesehatan awal dengan tenaga medis mitra Puskesmas Mancak, serta dapur umum bersih dengan menu seimbang dan halal.',
    kapasitas: 'Layanan 24 Jam',
    gambar: '/src/assets/images/ponpes_hero_building_1796670008872.jpg',
    spesifikasi: ['Ruang Rawat Sementara Santri Sakit', 'Stok Obat Standar Lengkap', 'Menu Gizi Higienis 3x Sehari', 'Pemeriksaan Kesehatan Rutin']
  }
];

export const GALERI_DATA: GaleriItem[] = [
  {
    id: 'gal-1',
    judul: 'Kompleks Pesantren Boarding School Al-Hidayah Mancak',
    kategori: 'Fasilitas Pondok',
    tipe: 'foto',
    url: '/src/assets/images/ponpes_hero_building_1796670008872.jpg',
    caption: 'Keasrian kompleks pesantren dengan pepohonan hijau dan latar perbukitan Mancak di Km 02.',
    tanggal: '10 Januari 2026'
  },
  {
    id: 'gal-2',
    judul: 'Kajian Halaqah Kitab Kuning Santri Putra',
    kategori: 'Kegiatan Belajar',
    tipe: 'foto',
    url: '/src/assets/images/santri_belajar_mengaji_1796670009621.jpg',
    caption: 'Santri khusyuk mendengarkan uraian asatidz sembari memberi makna gandul pada kitab klasik.',
    tanggal: '02 Februari 2026'
  },
  {
    id: 'gal-3',
    judul: 'Mudarosah & Muraja\'ah Hafalan Al-Qur\'an Santriwati',
    kategori: 'Ibadah & Tahfidz',
    tipe: 'foto',
    url: '/src/assets/images/santriwati_tahfidz_1796670011624.jpg',
    caption: 'Kegiatan tasmi\' berkala santriwati tahfidz memperkuat hafalan ayat-ayat suci Al-Qur\'an.',
    tanggal: '15 Januari 2026'
  },
  {
    id: 'gal-4',
    judul: 'Pimpinan Pesantren: H. Hidayatullah, S.Pd.I',
    kategori: 'Kegiatan Belajar',
    tipe: 'foto',
    url: '/assets/aistudio/Canva_-_download_d49e24f9.png',
    caption: 'Bimbingan kebapakan dari pimpinan pondok membekali adab, kemandirian, dan keteguhan iman bagi seluruh santri.',
    tanggal: '28 Januari 2026'
  },
  {
    id: 'gal-5',
    judul: 'Video Profil Resmi Pondok Pesantren Al-Hidayah Mancak',
    kategori: 'Video Profil',
    tipe: 'video',
    url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    caption: 'Selayang pandang kehidupan santri, visi dakwah, dan fasilitas terpadu Pondok Pesantren Al-Hidayah Mancak Serang Banten.',
    tanggal: '01 Januari 2026'
  }
];

export const JADWAL_SHOLAT_DEFAULT = [
  { nama: 'Subuh', waktu: '04:38' },
  { nama: 'Terbit', waktu: '05:54' },
  { nama: 'Dzuhur', waktu: '12:08' },
  { nama: 'Ashar', waktu: '15:20' },
  { nama: 'Maghrib', waktu: '18:15' },
  { nama: 'Isya', waktu: '19:26' },
];

export const MAHFUZHAT_LIST = [
  { arab: 'مَنْ جَدَّ وَجَدَ', latin: 'Man jadda wajada', arti: 'Barangsiapa bersungguh-sungguh, maka ia akan berhasil.' },
  { arab: 'مَنْ صَبَرَ ظَفِرَ', latin: 'Man shobaro zhafiro', arti: 'Barangsiapa bersabar, maka ia akan beruntung.' },
  { arab: 'طَلَبُ الْعِلْمِ فَرِيْضَةٌ عَلَى كُلِّ مُسْلِمٍ', latin: 'Tholabul \'ilmi fariidhotun \'alaa kulli muslim', arti: 'Menuntut ilmu itu wajib bagi setiap muslim.' },
  { arab: 'الْأَدَبُ فَوْقَ الْعِلْمِ', latin: 'Al-adabu fawqal \'ilmi', arti: 'Adab itu lebih tinggi kedudukannya daripada ilmu semata.' },
];
