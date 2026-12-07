import React, { useState, useEffect } from 'react';
import { Mail, MapPin, Phone, Send, CheckCircle2, MessageCircle, Clock } from 'lucide-react';
import { PONDOK_INFO } from '../data/initialData';
import { getStoredSettings } from '../data/psbStore';
import { SettingsPesantren } from '../types';

export const ContactSection: React.FC = () => {
  const [settings, setSettings] = useState<SettingsPesantren>(getStoredSettings());

  useEffect(() => {
    const handleUpdate = () => {
      setSettings(getStoredSettings());
    };
    window.addEventListener('alhidayah_settings_updated', handleUpdate);
    return () => window.removeEventListener('alhidayah_settings_updated', handleUpdate);
  }, []);

  const [inquiry, setInquiry] = useState({
    nama: '',
    noWa: '',
    keperluan: 'Informasi Pendaftaran PSB SMP IT / SMA IT',
    pesan: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiry.nama.trim() || !inquiry.noWa.trim()) return;
    setSubmitted(true);
  };

  const handleForwardToWhatsApp = () => {
    const text = `Assalamu'alaikum Warahmatullahi Wabarakatuh, Sekretariat Ponpes Al-Hidayah Mancak.
Nama: ${inquiry.nama}
No. HP/WA: ${inquiry.noWa}
Keperluan: ${inquiry.keperluan}
Pesan/Pertanyaan: ${inquiry.pesan}

Mohon informasi dan arahannya. Terima kasih.`;
    window.open(`https://wa.me/${settings.whatsappPanitia || '6289699389990'}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section className="py-12 sm:py-16 bg-stone-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header with Official Logo */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="w-16 h-16 rounded-full overflow-hidden mx-auto mb-3 shadow-md border-2 border-emerald-700 p-0.5 bg-white">
            <img src={settings.logoUrl || '/assets/aistudio/logo_ig_4055f735.jpg'} alt="Logo Pesantren" className="w-full h-full object-cover" />
          </div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 tracking-wider uppercase mb-2">
            <MapPin className="w-4 h-4 text-emerald-700" />
            <span>Kunjungi Kampus Kami</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 tracking-tight">
            Kontak & Lokasi Pesantren
          </h1>
          <p className="mt-3 text-stone-600 text-sm sm:text-base leading-relaxed">
            Sekretariat Pondok Pesantren Al-Hidayah Mancak senantiasa siap melayani konsultasi dan silaturahmi calon wali santri SMP IT & SMA IT.
          </p>
        </div>

        {/* 2-Column Split: Info & Maps + Inquiry Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Column 1 */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-stone-200 shadow-xs space-y-5">
              <h3 className="text-xl font-serif font-bold text-stone-900">
                Sekretariat & Panitia PSB
              </h3>

              <div className="space-y-4 text-sm text-stone-700">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-emerald-800 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block text-stone-900">Alamat Lengkap:</span>
                    <span>{settings.alamat || PONDOK_INFO.alamat}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-emerald-800 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block text-stone-900">Nomor Telepon & WhatsApp Resmi:</span>
                    <span className="font-mono font-bold text-emerald-900 text-base">{settings.telepon || '089699389990'}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-emerald-800 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block text-stone-900">Email Resmi:</span>
                    <span className="font-mono">{settings.email || PONDOK_INFO.email}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-emerald-800 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block text-stone-900">Jam Layanan Kunjungan & Tamu:</span>
                    <span>Setiap Hari (Senin - Ahad): Pukul 08.00 - 16.30 WIB</span>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp Callouts */}
              <div className="pt-4 border-t border-stone-100 space-y-2.5">
                <span className="text-xs font-semibold text-stone-500 uppercase tracking-wider block">
                  Layanan Konsultasi Cepat WhatsApp:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={`https://wa.me/${settings.whatsappPanitia || '6289699389990'}?text=${encodeURIComponent("Assalamu'alaikum Panitia PSB Ponpes Al-Hidayah Mancak, saya ingin bertanya seputar pendaftaran santri baru SMP IT / SMA IT.")}`}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 bg-emerald-50 hover:bg-emerald-100 rounded-xl border border-emerald-200 transition-colors flex items-center gap-2.5"
                  >
                    <MessageCircle className="w-5 h-5 text-emerald-800 shrink-0" />
                    <div className="text-left text-xs">
                      <span className="font-bold text-emerald-950 block">Panitia PSB: 089699389990</span>
                      <span className="text-emerald-700">Chat WhatsApp Langsung</span>
                    </div>
                  </a>

                  <a
                    href={`https://wa.me/${settings.whatsappPanitia || '6289699389990'}?text=${encodeURIComponent("Assalamu'alaikum Sekretariat Ponpes Al-Hidayah Mancak, saya ingin konsultasi program pesantren.")}`}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 bg-emerald-50 hover:bg-emerald-100 rounded-xl border border-emerald-200 transition-colors flex items-center gap-2.5"
                  >
                    <MessageCircle className="w-5 h-5 text-emerald-800 shrink-0" />
                    <div className="text-left text-xs">
                      <span className="font-bold text-emerald-950 block">Sekretariat Pondok</span>
                      <span className="text-emerald-700">Chat WhatsApp Langsung</span>
                    </div>
                  </a>
                </div>
              </div>

            </div>

            {/* Google Maps Embed */}
            <div className="bg-white p-3 rounded-2xl border border-stone-200 shadow-xs overflow-hidden">
              <div className="aspect-video w-full rounded-xl overflow-hidden bg-stone-100">
                <iframe
                  title="Peta Lokasi Ponpes Al-Hidayah Mancak Serang"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31737.585721868466!2d106.0025!3d-6.1784!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e418f7d98305c47%3A0x6b4ef8d167f27110!2sMancak%2C%20Serang%20Regency%2C%20Banten!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid"
                  className="w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <p className="text-[11px] text-stone-500 text-center mt-2">
                Jln. Raya Mancak Km. 02, Kp. Cibanteng, Kecamatan Mancak, Kabupaten Serang - Banten.
              </p>
            </div>

          </div>

          {/* Column 2: Inquiry Form */}
          <div className="lg:col-span-5">
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-stone-200 shadow-xs space-y-6">
              <div>
                <h3 className="text-xl font-serif font-bold text-stone-900">
                  Formulir Konsultasi & Kunjungan
                </h3>
                <p className="text-xs text-stone-500 mt-1">
                  Kirimkan pertanyaan atau jadwal rencana kunjungan silaturahmi Anda kepada sekretariat kami.
                </p>
              </div>

              {submitted ? (
                <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-xl text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-emerald-800 mx-auto" />
                  <div>
                    <h4 className="font-serif font-bold text-emerald-950 text-base">Pesan Anda Telah Diterima</h4>
                    <p className="text-xs text-emerald-800 mt-1">
                      Terima kasih Bapak/Ibu {inquiry.nama}. Tim kami akan merespons melalui nomor WhatsApp {inquiry.noWa}.
                    </p>
                  </div>
                  <button
                    onClick={handleForwardToWhatsApp}
                    className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Lanjutkan Obrolan ke WhatsApp Panitia</span>
                  </button>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setInquiry({ nama: '', noWa: '', keperluan: 'Informasi Pendaftaran PSB SMP IT / SMA IT', pesan: '' });
                    }}
                    className="text-xs text-stone-500 underline cursor-pointer"
                  >
                    Kirim pesan lain
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      Nama Lengkap Anda <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={inquiry.nama}
                      onChange={(e) => setInquiry({ ...inquiry, nama: e.target.value })}
                      placeholder="Nama bapak/ibu calon wali santri"
                      className="w-full bg-stone-50 border border-stone-300 rounded-lg px-3.5 py-2.5 text-xs text-stone-800 focus:outline-emerald-800"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      Nomor WhatsApp Aktif <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      value={inquiry.noWa}
                      onChange={(e) => setInquiry({ ...inquiry, noWa: e.target.value })}
                      placeholder="Contoh: 089699389990"
                      className="w-full bg-stone-50 border border-stone-300 rounded-lg px-3.5 py-2.5 text-xs text-stone-800 focus:outline-emerald-800"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      Topik Keperluan
                    </label>
                    <select
                      value={inquiry.keperluan}
                      onChange={(e) => setInquiry({ ...inquiry, keperluan: e.target.value })}
                      className="w-full bg-stone-50 border border-stone-300 rounded-lg px-3.5 py-2.5 text-xs text-stone-800 focus:outline-emerald-800"
                    >
                      <option value="Informasi Pendaftaran SMP IT Al-Hidayah">Informasi Pendaftaran SMP IT Al-Hidayah</option>
                      <option value="Informasi Pendaftaran SMA IT Al-Hidayah">Informasi Pendaftaran SMA IT Al-Hidayah</option>
                      <option value="Program Tahfidzul Qur'an 30 Juz">Program Tahfidzul Qur&apos;an 30 Juz</option>
                      <option value="Jadwal Kunjungan Kampus Pesantren">Jadwal Kunjungan Kampus Pesantren</option>
                      <option value="Informasi Beasiswa">Informasi Beasiswa</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      Pesan atau Pertanyaan Anda
                    </label>
                    <textarea
                      value={inquiry.pesan}
                      onChange={(e) => setInquiry({ ...inquiry, pesan: e.target.value })}
                      rows={3}
                      placeholder="Tuliskan pertanyaan Anda..."
                      className="w-full bg-stone-50 border border-stone-300 rounded-lg px-3.5 py-2.5 text-xs text-stone-800 focus:outline-emerald-800"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-xs rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-amber-300" />
                    <span>Kirim Pesan ke Panitia (089699389990)</span>
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
