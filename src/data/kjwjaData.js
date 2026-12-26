export const ADMIN_WHATSAPP_NUMBER = "6281578086088";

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
      title: "Biro Jasa & Layanan Masyarakat",
      description:
        "Membantu berbagai pengurusan administrasi, layanan kendaraan, wisata, serta kebutuhan jasa lainnya bagi anggota dan masyarakat umum.",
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
    title: "Biro Jasa & Layanan Umum",
    description:
      "Pendampingan berbagai layanan jasa, pengurusan administrasi, dan kebutuhan masyarakat.",
  },
];

export const SUMMARY_SERVICES = [
  {
    id: "sum-jasa",
    label: "Biro Jasa & Administrasi",
    value: "Tersedia",
    subtext: "Berbagai Layanan Jasa & Pendampingan",
    targetPage: "biro-jasa",
  },
  {
    id: "sum-wisata",
    label: "Wisata Religi & Ziarah",
    value: "Terjadwal",
    subtext: "Ziarah Walisanga & Wisata Edukasi",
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
  "Wisata & Ziarah",
  "Layanan Umum",
];

export const VEHICLE_SERVICES = [];

export const PRODUCT_CATEGORIES = [
  "Semua",
  "Obat & Kesehatan",
  "Minuman",
  "Produk Lainnya",
  "Sembako & Beras",
  "Konveksi & Kaos",
  "Ritel & Lainnya",
];

export const KOPERASI_PRODUCTS = [];

export const GALLERY_HIGHLIGHTS = [];

export const QUICK_ACCESS_LINKS = [
  {
    id: "qa-1",
    label: "Semua Layanan Jasa",
    targetPage: "biro-jasa",
  },
  {
    id: "qa-2",
    label: "Wisata & Ziarah",
    targetPage: "biro-jasa",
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
    category: "Biro Jasa KJWJA",
    title: "Layanan Biro Jasa & Administrasi Koperasi",
    summary:
      "Masyarakat dapat menghubungi WhatsApp Admin untuk berkonsultasi mengenai berbagai layanan jasa yang tersedia di KJWJA.",
  },
];

export const AGENDA_ITEMS = [];

export const NEWS_ARTICLES = [];