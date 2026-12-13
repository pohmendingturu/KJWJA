export const ADMIN_WHATSAPP_NUMBER = "6281200000000";

export function buildWhatsAppUrl(message) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${ADMIN_WHATSAPP_NUMBER}?text=${encoded}`;
}

export const KOPERASI_PROFILE = {
  shortName: "KJWJA",
  fullName: "Koperasi Jasa Wisata Jogja Amanah (KJWJA)",
  tagline:
    "Koperasi berbasis komunitas keagamaan di Yogyakarta untuk pemberdayaan ekonomi umat melalui jasa wisata religi, perdagangan kebutuhan pokok, dan layanan usaha masyarakat.",
  initiator:
    "H. Nunuk Rijojo bersama kelompok binaan penyuluh agama Islam di wilayah Kemantren Mantrijeron, Kota Yogyakarta (KUA Mantrijeron).",
  initialCapital:
    "Dirintis dengan modal awal sebesar Rp11 juta untuk menggerakkan kemandirian ekonomi anggota majelis taklim/jamaah pengajian serta masyarakat umum.",
  mouInfo:
    "Pada 25 September 2024, KJWJA secara resmi menandatangani nota kesepahaman (MoU) dengan H. M. Said, ST selaku pemilik bangunan untuk penggunaan rumah dan kantor sekretariat bersama di kawasan Dongkelan.",
  address:
    "Jl. Dongkelan No. 351, Kalurahan Panggungharjo, Kapanewon Sewon, Kabupaten Bantul, Daerah Istimewa Yogyakarta",
  instagramLabel: "Instagram: Koperasi Jasa Wisata Jogja Amanah",
  instagramUrl: "https://www.instagram.com/koperasijasawisatajogjaamanah/",
  institutionalRecord:
    "Liputan pembentukan dan sosialisasi kelembagaan tercatat dalam publikasi resmi Kementerian Agama Kota Yogyakarta.",
  businessPillars: [
    {
      id: "pillar-wisata",
      title: "Jasa Wisata Religi & Edukasi",
      description:
        "Melayani perjalanan wisata religi dan ziarah (makam Walisanga, aulia, ulama, dan sholihin) serta paket wisata edukasi, lingkungan, dan budaya.",
    },
    {
      id: "pillar-sembako",
      title: "Perdagangan Sembako & Beras",
      description:
        "Menyediakan paket kebutuhan pokok (beras, gula, mi instan, telur, dan bahan harian) untuk masyarakat umum serta distribusi paket sembako rutin bulanan bagi anggota.",
    },
    {
      id: "pillar-biro-jasa",
      title: "Biro Jasa Administrasi Kendaraan",
      description:
        "Membantu pengurusan administrasi BPKB, perpanjangan STNK (R2 & R4), balik nama kendaraan dalam maupun luar daerah, serta konsultasi SIM.",
    },
    {
      id: "pillar-ritel",
      title: "Usaha Ritel, Konveksi & Herbal",
      description:
        "Menjalankan penjualan BBM/bensin, produksi kaos (konveksi), serta pemasaran produk kesehatan dan herbal melalui kanal resmi koperasi.",
    },
  ],
  developmentPlans: [
    "Pembukaan unit layanan Simpan Pinjam untuk mendukung permodalan usaha anggota secara bertahap dan terkelola.",
    "Penyelenggaraan edukasi bisnis perkoperasian (sekolah bisnis perkoperasian) melalui koordinasi dan sosialisasi bersama Dinas Koperasi.",
  ],
};

export const HERO_HIGHLIGHTS = [
  {
    id: "hl-1",
    title: "Wisata Religi & Ziarah",
    description:
      "Perjalanan ziarah Walisanga, ulama, serta paket wisata edukasi & budaya.",
  },
  {
    id: "hl-2",
    title: "Sembako & Produk Koperasi",
    description:
      "Distribusi beras, sembako bulanan, konveksi kaos, ritel, dan herbal.",
  },
  {
    id: "hl-3",
    title: "Biro Jasa Kendaraan",
    description:
      "Pendampingan berkas Konsultasi & Pengurusan SIM serta Pengurusan STNK & BPKB (R2 & R4).",
  },
];

export const SUMMARY_SERVICES = [
  {
    id: "sum-sim",
    label: "Konsultasi & Pengurusan SIM",
    value: "Tersedia",
    subtext: "Informasi Syarat, Jadwal & Administrasi",
    targetPage: "biro-jasa",
  },
  {
    id: "sum-stnk",
    label: "Pengurusan STNK & BPKB",
    value: "R2 & R4",
    subtext: "Pajak Tahunan, 5 Tahunan & BPKB",
    targetPage: "biro-jasa",
  },
  {
    id: "sum-produk",
    label: "Produk Koperasi",
    value: "Multi-Kategori",
    subtext: "Herbal, Minuman & Produk Pilihan",
    targetPage: "produk",
  },
  {
    id: "sum-agenda",
    label: "Berita & Kegiatan",
    value: "Dokumentasi",
    subtext: "Agenda Kelembagaan & UMKM KJWJA",
    targetPage: "agenda",
  },
];

export const SERVICE_CATEGORIES = [
  "Semua",
  "Administrasi Kendaraan",
];

export const VEHICLE_SERVICES = [
  {
    id: "srv-sim",
    code: "SIM",
    category: "Administrasi Kendaraan",
    title: "Konsultasi & Pengurusan SIM",
    shortDesc:
      "Pendampingan informasi persyaratan, jadwal layanan, dan alur administrasi pengurusan Surat Izin Mengemudi.",
    image: "/LayananJasa/layananjasasim.webp",
    variants: [
      "Informasi Persyaratan",
      "Jadwal Pengurusan",
      "Konsultasi Administrasi",
    ],
    requirementsPlaceholder: [
      "Kartu Tanda Penduduk (KTP) elektronik yang masih berlaku",
      "Surat keterangan sehat jasmani dan rohani dari fasilitas kesehatan",
      "Dokumen pendukung lain sesuai golongan SIM yang diajukan",
    ],
    flowPlaceholder: [
      "1. Konsultasi kebutuhan pengurusan SIM melalui WhatsApp Admin KJWJA.",
      "2. Pengecekan kelengkapan dokumen persyaratan awal.",
      "3. Pendampingan jadwal proses administrasi sesuai prosedur resmi.",
    ],
    feePlaceholder:
      "Sesuai ketentuan resmi PNBP & layanan pendampingan",
    durationPlaceholder: "Mengikuti jadwal operasional layanan",
  },
  {
    id: "srv-stnk",
    code: "STNK & BPKB",
    category: "Administrasi Kendaraan",
    title: "Pengurusan STNK & BPKB (R2 & R4)",
    shortDesc:
      "Layanan pengurusan perpanjangan pajak tahunan, pengesahan STNK 5 tahunan, serta administrasi BPKB untuk kendaraan roda dua dan roda empat.",
    image: "/LayananJasa/dokumentasilayananjasa.webp",
    variants: [
      "Perpanjangan STNK R2 & R4",
      "Administrasi & Pengurusan BPKB",
      "Pajak Tahunan & 5 Tahunan",
    ],
    requirementsPlaceholder: [
      "KTP asli pemilik sesuai nama pada STNK/BPKB",
      "STNK asli dan fotokopi",
      "BPKB asli atau surat keterangan leasing jika masih dalam masa kredit",
      "Surat kuasa bermeterai apabila dikuasakan melalui KJWJA",
    ],
    flowPlaceholder: [
      "1. Konsultasi awal jenis layanan (STNK/BPKB R2 atau R4) dan pengecekan kelengkapan berkas bersama Admin.",
      "2. Penyerahan berkas fisik di sekretariat KJWJA Jl. Dongkelan No. 351 dan penerbitan tanda terima.",
      "3. Proses verifikasi dan pengurusan administrasi oleh tim biro jasa.",
      "4. Penyerahan kembali dokumen STNK/BPKB yang telah selesai kepada pemohon.",
    ],
    feePlaceholder:
      "Menyesuaikan pajak/PNBP resmi kendaraan + jasa pengurusan",
    durationPlaceholder: "Dikonfirmasi setelah pengecekan berkas",
  },
];

export const PRODUCT_CATEGORIES = [
  "Semua",
  "Obat & Kesehatan",
  "Minuman",
  "Produk Lainnya",
  "Sembako & Beras",
  "Konveksi & Kaos",
  "Ritel & Lainnya",
];

export const KOPERASI_PRODUCTS = [
  {
    id: "prd-01",
    name: "British Propolis",
    category: "Obat & Kesehatan",
    priceLabel: "Rp 35.000",
    stockStatus: "Tersedia",
    unitLabel: "Kemasan Segel",
    image: "/Produk/bpred.webp",
    shortDesc:
      "Suplemen herbal cair dari ekstrak propolis murni tanpa alkohol yang kaya flavonoid untuk membantu memelihara daya tahan tubuh dan stamina harian.",
    complianceNote:
      "Suplemen kesehatan berbahan alami. Gunakan sesuai aturan pakai pada kemasan dan konsultasikan ke Admin KJWJA untuk informasi ketersediaan.",
    isHealthProduct: true,
  },
  {
    id: "prd-02",
    name: "British Propolis Green",
    category: "Obat & Kesehatan",
    priceLabel: "Rp 35.000",
    stockStatus: "Tersedia",
    unitLabel: "Kemasan Segel",
    image: "/Produk/bpgreen.webp",
    shortDesc:
      "Varian suplemen herbal propolis bebas alkohol yang diformulasikan lembut untuk membantu menjaga daya tahan tubuh serta mendukung nutrisi harian anak dan keluarga.",
    complianceNote:
      "Suplemen kesehatan keluarga berbahan alami. Gunakan sesuai aturan pakai pada kemasan.",
    isHealthProduct: true,
  },
  {
    id: "prd-03",
    name: "Punggur Coffee",
    category: "Minuman",
    priceLabel: "Rp 60.000",
    stockStatus: "Tersedia",
    unitLabel: "Kemasan 78 gr (6 Single Origins)",
    image: "/Produk/punggur.webp",
    shortDesc:
      "Kopi pilihan kemasan 78 gram dengan cita rasa khas nusantara dari 6 single origins (Toraja, Aceh, Bali, Bukit Punggur Sumatera Selatan, dan NTT) untuk sajian kopi harian.",
    complianceNote:
      "Tersedia untuk pemesanan satuan maupun paket. Hubungi Admin KJWJA untuk konfirmasi stok terbaru.",
    isHealthProduct: false,
  },
  {
    id: "prd-04",
    name: "Sofa",
    category: "Produk Lainnya",
    priceLabel: "Rp 120.000",
    stockStatus: "Tersedia",
    unitLabel: "Unit / Pesanan",
    image: "/Produk/sofa.webp",
    shortDesc:
      "Produk sofa pilihan untuk melengkapi kenyamanan ruang tamu maupun ruang santai dengan desain rapi dan fungsional.",
    complianceNote:
      "Spesifikasi ukuran, pilihan warna, dan pengiriman dapat dikonfirmasi langsung melalui Admin KJWJA.",
    isHealthProduct: false,
  },
];

export const GALLERY_HIGHLIGHTS = [
  {
    id: "gal-1",
    title: "Layanan Biro Jasa SIM, STNK & BPKB",
    caption:
      "Pendampingan administrasi Konsultasi & Pengurusan SIM serta Pengurusan STNK & BPKB (R2 & R4) di sekretariat Dongkelan.",
    tag: "Dokumentasi Layanan",
  },
  {
    id: "gal-2",
    title: "Distribusi Sembako & Unit Usaha Produk KJWJA",
    caption:
      "Penyaluran paket sembako rutin bulanan anggota, produk herbal kesehatan, kopi nusantara, serta layanan ritel koperasi.",
    tag: "Sorotan Produk",
  },
];

export const QUICK_ACCESS_LINKS = [
  {
    id: "qa-1",
    label: "Pengurusan SIM",
    targetPage: "biro-jasa",
    serviceId: "srv-sim",
  },
  {
    id: "qa-2",
    label: "STNK & BPKB (R2 & R4)",
    targetPage: "biro-jasa",
    serviceId: "srv-stnk",
  },
  {
    id: "qa-3",
    label: "Obat & Kesehatan",
    targetPage: "produk",
    category: "Obat & Kesehatan",
  },
  {
    id: "qa-4",
    label: "Minuman & Kopi",
    targetPage: "produk",
    category: "Minuman",
  },
  {
    id: "qa-5",
    label: "Produk Lainnya",
    targetPage: "produk",
    category: "Produk Lainnya",
  },
  {
    id: "qa-6",
    label: "Berita & Kegiatan",
    targetPage: "agenda",
  },
];

export const ANNOUNCEMENTS = [
  {
    id: "ann-1",
    date: "25 September 2024",
    category: "Kelembagaan KJWJA",
    title: "Penandatanganan MoU Sekretariat Bersama di Kawasan Dongkelan",
    summary:
      "KJWJA resmi menempati rumah dan kantor sekretariat bersama di Jl. Dongkelan No. 351, Panggungharjo, Sewon, Bantul melalui MoU bersama H. M. Said, ST.",
  },
  {
    id: "ann-2",
    date: "Agenda Rutin Bulanan",
    category: "Perdagangan Sembako",
    title: "Distribusi Paket Sembako Rutin Bulanan & Pemesanan Umum",
    summary:
      "Paket kebutuhan pokok (beras, gula, mi instan, telur) tersedia untuk masyarakat umum serta penyaluran bulanan bagi anggota KJWJA.",
  },
  {
    id: "ann-3",
    date: "Layanan Aktif",
    category: "Biro Jasa Kendaraan",
    title: "Konsultasi & Pengurusan SIM serta STNK & BPKB (R2 & R4)",
    summary:
      "Masyarakat dapat menghubungi WhatsApp Admin untuk konsultasi syarat dan pengurusan SIM maupun STNK & BPKB roda dua dan roda empat.",
  },
];

export const AGENDA_ITEMS = [
  {
    id: "pub-01",
    dateLabel: "Jumat, 8 November 2024",
    category: "Kelembagaan Koperasi",
    location: "Sekretariat KJWJA DIY, Jl. Dongkelan No. 351, Sewon, Bantul",
    photoUrl: "/dokumentasi/fotoberita1.webp",
    photoAlt: "Dokumentasi Pertemuan KJWJA DIY pada Jumat, 8 November 2024",
    photoCaption: "Pertemuan KJWJA DIY, Jumat 8 November 2024",
    title:
      "Pertemuan KJWJA DIY, Jumat 8 November 2024: KJWJA DIY Menyewakan Angkringan, Labelisasi/Stikerisasi Produk UMKM DIY dengan KJWJA DIY dan Jasa STNK dan BPKB",
    summary:
      "Dokumentasi pertemuan KJWJA DIY pada Jumat, 8 November 2024 mengenai layanan penyewaan angkringan, program labelisasi/stikerisasi produk UMKM DIY bersama KJWJA DIY, serta layanan Jasa STNK dan BPKB.",
    content: [
      "Koperasi Jasa Wisata Jogja Amanah (KJWJA) DIY menggelar pertemuan koordinasi pada Jumat, 8 November 2024 guna membahas penguatan unit usaha dan layanan produktif bagi anggota maupun pelaku usaha di Daerah Istimewa Yogyakarta.",
      "Dalam pertemuan tersebut dibahas tiga program utama KJWJA DIY, yakni layanan penyewaan angkringan untuk membuka peluang usaha kuliner mandiri serta program labelisasi dan stikerisasi produk UMKM DIY bersama KJWJA DIY agar kemasan produk pelaku usaha tampil lebih tertib dan siap dipasarkan.",
      "Selain dukungan bagi pelaku UMKM, KJWJA DIY juga menegaskan kesiapan layanan biro Jasa STNK dan BPKB untuk membantu masyarakat dan anggota mengurus administrasi surat kendaraan bermotor secara mudah dan terpercaya.",
    ],
  },
];

export const NEWS_ARTICLES = [
  {
    id: "nws-01",
    date: "Jumat, 8 November 2024",
    category: "Kelembagaan Koperasi",
    photoUrl: "/dokumentasi/fotoberita1.webp",
    title:
      "Pertemuan KJWJA DIY, Jumat 8 November 2024: KJWJA DIY Menyewakan Angkringan, Labelisasi/Stikerisasi Produk UMKM DIY dengan KJWJA DIY dan Jasa STNK dan BPKB",
    summary:
      "Dokumentasi pertemuan KJWJA DIY pada Jumat, 8 November 2024 mengenai layanan penyewaan angkringan, program labelisasi/stikerisasi produk UMKM DIY bersama KJWJA DIY, serta layanan Jasa STNK dan BPKB.",
    content: [
      "Koperasi Jasa Wisata Jogja Amanah (KJWJA) DIY menggelar pertemuan koordinasi pada Jumat, 8 November 2024 guna membahas penguatan unit usaha dan layanan produktif bagi anggota maupun pelaku usaha di Daerah Istimewa Yogyakarta.",
      "Dalam pertemuan tersebut dibahas tiga program utama KJWJA DIY, yakni layanan penyewaan angkringan untuk membuka peluang usaha kuliner mandiri serta program labelisasi dan stikerisasi produk UMKM DIY bersama KJWJA DIY agar kemasan produk pelaku usaha tampil lebih tertib dan siap dipasarkan.",
      "Selain dukungan bagi pelaku UMKM, KJWJA DIY juga menegaskan kesiapan layanan biro Jasa STNK dan BPKB untuk membantu masyarakat dan anggota mengurus administrasi surat kendaraan bermotor secara mudah dan terpercaya.",
    ],
  },
];