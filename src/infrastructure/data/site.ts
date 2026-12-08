import type { SiteProfile } from '../../domain/entities/SiteProfile';

export const siteProfile: SiteProfile = {
  name: 'Gerakan Wakaf Sumur',
  domain: 'gerakan.wakafsumur.com',
  logoUrl: '/logo/logo-gws.png',
  legalName: 'Yayasan Gerakan Wakaf Sumur',
  copyrightYear: 2025,
  // Halaman daftar campaign: tujuan "Lihat Program", "Semua Program", dan
  // tombol kartu program yang campaignUrl-nya belum diisi.
  campaignsUrl: 'https://wakafsumur.com/#Target-pilihwakaf',
  whatsappNumber: '6285185999971',
  whatsappDisplay: '0851-8599-9971',
  whatsappGreetings: {
    contact: 'Halo kak, saya ingin wakaf sumur mohon dibantu',
    floating: 'Kak, saya tertarik untuk wakaf sumur mohon dibantu',
  },
  navLinks: [
    { label: 'Tentang Kami', target: { kind: 'anchor', href: '/tentang-kami' } },
    { label: 'Program', target: { kind: 'anchor', href: '/#program' } },
    { label: 'Testimoni', target: { kind: 'anchor', href: '/#testimoni' } },
    { label: 'Kontak', target: { kind: 'anchor', href: '/#kontak' } },
  ],
  highlights: [
    'Amanah',
    'Jariyah Abadi',
    'Transparan',
    'Sesuai Syariat',
    'Air Bersih untuk Semua',
    'Berbadan Hukum',
    'Tepat Sasaran',
    'Wakaf Produktif',
  ],
  socials: [
    { label: 'Instagram', target: { kind: 'external', href: 'https://www.instagram.com/gerakanwakafsumur' } },
    { label: 'Facebook', target: { kind: 'external', href: 'https://www.facebook.com/gerakanwakafsumur/' } },
    { label: 'YouTube', target: { kind: 'external', href: 'https://www.youtube.com/@Gerakanwakafsumur' } },
  ],
  // Legalitas yayasan, tampil di footer di sebelah kiri kolom Lembaga.
  legalities: [
    { label: 'Keputusan Kemenkumham RI No. Administrasi Hukum Umum', value: '0020848.AH.01.04.Tahun 2023' },
    { label: 'Izin Nazhir BWI', value: 'No. 3.3.00494' },
    { label: 'Nomor Pokok Wajib Pajak', value: '99.651.632.4-518.000' },
    { label: 'Rekomendasi PUB', value: 'B/1181/400.10.4.4/XI/2026' },
  ],
  footerColumns: [
    {
      title: 'Lembaga',
      links: [
        { label: 'Tentang Kami', target: { kind: 'anchor', href: '/tentang-kami' } },
        { label: 'Hubungi Kami', target: { kind: 'anchor', href: '/#kontak' } },
      ],
    },
    {
      title: 'Kebijakan',
      links: [
        { label: 'FAQ', target: { kind: 'policy', policy: 'faq' } },
        { label: 'Syarat & Ketentuan', target: { kind: 'policy', policy: 'terms' } },
        { label: 'Kebijakan Refund', target: { kind: 'policy', policy: 'refund' } },
        { label: 'Kebijakan Privasi', target: { kind: 'policy', policy: 'privacy' } },
      ],
    },
  ],
  legalLinks: [
    { label: 'Syarat & Ketentuan', target: { kind: 'policy', policy: 'terms' } },
    { label: 'FAQ', target: { kind: 'policy', policy: 'faq' } },
    { label: 'Refund Policy', target: { kind: 'policy', policy: 'refund' } },
    { label: 'Kebijakan Privasi', target: { kind: 'policy', policy: 'privacy' } },
  ],
};
