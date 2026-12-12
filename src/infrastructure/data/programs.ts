import type { Program } from '../../domain/entities/Program';

/**
 * DAFTAR PROGRAM / CAMPAIGN — ubah di sini.
 *
 * Menambah program : salin satu blok { ... }, lalu ganti isinya (id harus unik).
 * Menghapus program: hapus bloknya.
 *
 * imageUrl    : gambar campaign. Taruh file di folder `public/programs/`, lalu isi
 *               '/programs/nama-file.jpg'. Boleh juga URL penuh (https://...).
 *               Dikosongkan ('') = tampil ilustrasi bawaan.
 *               Saran ukuran: 800×450 px (16:9), JPG/WebP, di bawah 200 KB.
 * imageAlt    : deskripsi singkat isi gambar (untuk pembaca layar).
 * campaignUrl : link HALAMAN campaign (bukan link gambar). Link gambar masuk ke imageUrl. Dikosongkan ('') =
 *               tombol mengarah ke halaman daftar campaign (campaignsUrl di site.ts).
 * category    : 'sumur-bor' | 'air-bersih' | 'sanitasi'
 * status      : 'priority' (Prioritas) | 'ongoing' (Berjalan) | 'new' (Baru)
 * collectedAmount : dana terkumpul dalam Rupiah.
 * targetAmount    : target dalam Rupiah; persentase dihitung otomatis.
 *               Isi null = tanpa batas target (tampil "Target ∞", tanpa persentase).
 *               Cocokkan dengan dashboard Moota/Flip sebelum dipublikasikan.
 */
export const programs: readonly Program[] = [
  {
    id: 'Satu Sumur, Hadirkan Sejuta Manfaat: Ubah Lelah Mereka Jadi Senyuman Bahagia',
    title: 'Satu Sumur, Hadirkan Sejuta Manfaat: Ubah Lelah Mereka Jadi Senyuman Bahagia',
    description:
      'Di sudut pelosok Negeri para santri masih berjuang kesulitan dengan berjalan jauh ratusan meter di setiap harinya hanya untuk mendapatkan air.',
    category: 'sumur-bor',
    status: 'priority',
    collectedAmount: 3_356_933,
    targetAmount: null,
    imageUrl: 'https://donasi.wakafsumur.com/wp-content/uploads/2026/09/HERO-GWS.png',
    imageAlt: 'sumur-bor',
    campaignUrl: 'https://donasi.wakafsumur.com/campaign/hadiahkan-santri-pelosok-air-bersih?ref=jlda2&utm_source=homepage&utm_medium=referal&utm_term=organik&utm_campaign=wakaf_sumur',
  },
  {
    id: 'ALIRKAN AIR BERSIH: SUMBER KEHIDUPAN BAGI SANTRI',
    title: 'ALIRKAN AIR BERSIH: SUMBER KEHIDUPAN BAGI SANTRI',
    description:
      'Mari hentikan krisis air bersih yang melanda pesantren dan desa-desa pelosok dengan solusi yang lebih dalam dan tahan lama.',
    category: 'air-bersih',
    status: 'priority',
    collectedAmount: 1_208_030,
    targetAmount: null,
    imageUrl: 'https://donasi.wakafsumur.com/wp-content/uploads/2026/04/5.webp',
    imageAlt: 'air-bersih',
    campaignUrl: 'https://donasi.wakafsumur.com/campaign/alirkan-air-bersih-sumber-kehidupan-bagi-santri?ref=aaz3b',
  },
  {
    id: 'Sedekah Air Minum Hari Ini, Hadirkan Kehidupan Santri Esok Hari',
    title: 'Sedekah Air Minum Hari Ini, Hadirkan Kehidupan Santri Esok Hari',
    description:
      'Bayangkan ribuan santri di pelosok negeri kesulitan untuk mengakses air bersih, bahkan mereka terpaksa berjalan ratusan meter dengan medan yang cukup berbahaya hanya untuk mendapatkan air bersih meskipun sedang berpuasa.',
    category: 'sanitasi',
    status: 'new',
    collectedAmount: 27_135_078,
    targetAmount: null,
    imageUrl: 'https://donasi.wakafsumur.com/wp-content/uploads/2026/11/org-2-scaled.webp',
    imageAlt: 'sanitasi ',
    campaignUrl: 'https://donasi.wakafsumur.com/campaign/sedekah-air-minum?ref=o9tvw',
  },
];
