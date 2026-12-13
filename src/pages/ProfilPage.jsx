import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Building2,
  Car,
  Compass,
  ExternalLink,
  GraduationCap,
  HandHeart,
  HeartHandshake,
  Instagram,
  Landmark,
  MapPin,
  MessageCircle,
  Navigation,
  Scale,
  ShoppingBag,
  Sprout,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import { buildWhatsAppUrl } from "../data/kjwjaData";
import AnimatedContent from "../components/AnimatedContent";
import CountUp from "../components/CountUp";
import SpotlightCard from "../components/SpotlightCard";

const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Jl.+Dongkelan+No.+351,+Krapyak+Kulon,+Panggungharjo,+Sewon,+Bantul,+Daerah+Istimewa+Yogyakarta";

const GOOGLE_MAPS_EMBED_URL =
  "https://maps.google.com/maps?q=Jl.+Dongkelan+No.+351,+Krapyak+Kulon,+Panggungharjo,+Sewon,+Bantul,+Daerah+Istimewa+Yogyakarta&t=&z=16&ie=UTF8&iwloc=&output=embed";

const INSTAGRAM_URL =
  "https://www.instagram.com/koperasijasawisatajogjaamanah/";

const HERO_PHOTO_SRC = "/dokumentasi/herotentangkami.webp";
const HISTORY_PHOTO_SRC = "/dokumentasi/sejarahperintisan.webp";
const ACHIEVEMENT_PHOTO_SRC = "/dokumentasi/penyaluranberasbulanan.webp";

const SECTION_TABS = [
  { id: "informasi-umum", label: "Informasi Umum" },
  { id: "inisiator-nilai", label: "Inisiator & Ciri Khas" },
  { id: "unit-usaha-prestasi", label: "Unit Usaha & Pencapaian" },
];

const HIGHLIGHT_NUMBERS = [
  {
    id: "stat-modal",
    icon: Sprout,
    value: "Rp11 Juta",
    count: { from: 0, to: 11, prefix: "Rp", suffix: " Juta" },
    label: "Modal Awal Swadaya",
    note: "Patungan pendiri dan jamaah dari nol",
  },
  {
    id: "stat-pilar",
    icon: Landmark,
    value: "4 Pilar",
    count: { from: 0, to: 4, suffix: " Pilar" },
    label: "Unit Usaha & Kegiatan",
    note: "Wisata, Perdagangan, Jasa, dan Edukasi",
  },
  {
    id: "stat-mitra",
    icon: Building2,
    value: "2 Instansi",
    count: { from: 0, to: 2, suffix: " Instansi" },
    label: "Pembinaan & Sinergi",
    note: "Kemenag Kota Yogyakarta & Dinkop UKM DIY",
  },
];

const FOUNDER_PROFILE = {
  id: "init-pendiri",
  isFounder: true,
  name: "H. Nunuk Rijojo Adi, M.Ag.",
  fullTitle: "H. Nunuk Rijojo Adi, S.Ag., M.Ag. / M.S.I.",
  role: "Penyuluh Agama Islam Fungsional (PAIF) & Pendiri KJWJA",
  tags: ["KUA Mantrijeron", "Majelis Muhyin Nufuus"],
  metrics: [
    { value: "PAIF KUA", label: "Mantrijeron" },
    { value: "Ketua", label: "KJWJA" },
    { value: "Yogyakarta", label: "Domisili" },
  ],
  affiliation:
    "Penyuluh Agama Islam Fungsional (PAIF) KUA Kemantren Mantrijeron, Kementerian Agama Kota Yogyakarta",
  domicile: "Kota Yogyakarta, Daerah Istimewa Yogyakarta",
  description:
    "Penyuluh Agama Islam Fungsional (PAIF) di KUA Kemantren Mantrijeron, Kota Yogyakarta, sekaligus tokoh penggerak majelis keagamaan dan pemberdayaan ekonomi umat.",
  education: [
    {
      level: "Pendidikan Menengah",
      institution: "MAN Purwokerto 1",
    },
    {
      level: "Pendidikan Tinggi",
      institution:
        "Sekolah Tinggi Agama Islam Masjid Syuhada (STAIMS) Yogyakarta dan UIN Sunan Kalijaga (UIN SUKA) Yogyakarta",
    },
  ],
  socialAccounts: [
    {
      handle: "@nunukbms",
      url: "https://www.instagram.com/nunukbms/",
      note: "Edukasi gaya hidup sehat/herbal serta layanan badal haji dan umrah",
    },
    {
      handle: "@nunukrijojo",
      url: "https://www.instagram.com/nunukrijojo/",
      note: "Aktivitas dakwah dan pemberdayaan masyarakat",
    },
  ],
  careerAndRoles: [
    "Penyuluh Agama Islam Fungsional (PAIF) di lingkungan Kementerian Agama Kota Yogyakarta, ditempatkan di KUA Kemantren Mantrijeron.",
    "Pernah menjabat sebagai Wakil Katib Pengurus Cabang Nahdlatul Ulama (PCNU) Kota Yogyakarta.",
    "Terlibat aktif dalam jajaran pengurus Majelis Ulama Indonesia (MUI) Kemantren Mantrijeron.",
    "Ketua Majelis Shalawatan Muhyin Nufuus Yogyakarta (bagian dari jejaring Majelis Dzikir dan Doa Muhyin Nufuus Yogyakarta).",
    "Pendiri sekaligus Ketua Koperasi Jasa Wisata Jogja Amanah (KJWJA) sebagai wadah penguatan ekonomi jamaah dan masyarakat sekitar.",
  ],
  keyContributions: [
    {
      title: "Pendirian & Pengelolaan KJWJA",
      detail:
        "Menggerakkan jamaah untuk membangun koperasi mandiri dari modal awal swadaya Rp11 juta hingga mampu menjalankan unit wisata religi, perdagangan sembako/beras bulanan, serta kerja sama kantor usaha bersama di Sewon, Bantul.",
    },
    {
      title: "Pendampingan Anak Yatim Piatu & Madrasah Diniyah",
      detail:
        "Aktif membina puluhan anak yatim piatu (seperti di wilayah Kalurahan Gedongkiwo melalui Madrasah Diniyah Fii Sabilillah Yogyakarta), mencakup santunan rutin bulanan, fasilitasi bantuan Kementerian Sosial (Kemensos), serta pelatihan pengelolaan unit koperasi mandiri bagi anak-anak yatim dan wali mereka.",
    },
    {
      title: "Dakwah, Majelis Shalawat & Sambang Masjid",
      detail:
        "Rutin memimpin majelis dzikir dan shalawat (termasuk agenda bulanan Majelis Shalawatan Muhyin Nufuus di Masjid Sultoni Komplek Kepatihan Pemda DIY) serta program Sambang Masjid untuk memperkuat kerukunan antarormas dan takmir masjid di wilayah Mantrijeron.",
    },
    {
      title: "Edukasi Keluarga & Kewirausahaan",
      detail:
        "Menjadi pemateri tetap dalam program Bimbingan Perkawinan (Binwin) calon pengantin di KUA Mantrijeron, pendampingan Kampung Keluarga Berencana (KB), serta memfasilitasi pelatihan kewirausahaan bagi UMKM dan jamaah.",
    },
  ],
  photoSrc: "/dokumentasi/fotopendiri.webp",
  photoAlt: "Foto H. Nunuk Rijojo Adi, M.Ag., Pendiri KJWJA",
  icon: UserCheck,
};

const PARTNER_OFFICE = {
  id: "init-mitra-kantor",
  isFounder: false,
  name: "H. M. Said, ST",
  role: "Mitra Strategis Pusat Usaha & Sekretariat",
  affiliation: "Tokoh Masyarakat Krapyak Kulon, Sewon, Bantul",
  locationNote: "Jl. Dongkelan No. 351, Panggungharjo, Sewon, Bantul",
  description:
    "Menjalin kerja sama (MoU) pemanfaatan gedung kantor dan pusat usaha bersama di Jl. Dongkelan No. 351 sehingga KJWJA memiliki sekretariat tetap untuk mengelola administrasi dan perdagangan.",
  photoSrc: "/dokumentasi/imagebangunan.webp",
  photoAlt: "Foto gedung kantor dan sekretariat KJWJA di Jl. Dongkelan No. 351",
  metrics: [
    {
      value: "No. 351",
      count: { from: 0, to: 351, prefix: "No. " },
      label: "Jl. Dongkelan",
    },
    { value: "Sekretariat", label: "Pusat Usaha" },
    { value: "Sewon", label: "Bantul, DIY" },
  ],
  icon: Building2,
};

const INSTITUTIONAL_NETWORK = {
  id: "init-pembinaan",
  isFounder: false,
  name: "Jejaring Jamaah & Pembina Instansi",
  role: "Kemenag Kota Yogyakarta & Dinas Koperasi dan UKM DIY",
  affiliation: "Majelis Dzikir dan Doa Muhyin Nufuus & Ekosistem UMKM",
  description:
    "Kelompok binaan penyuluh agama Kemenag Kota Yogyakarta yang aktif mendapatkan pendampingan tata kelola serta sosialisasi perkoperasian dari Dinas Koperasi dan UKM DIY.",
  photoSrc: "/dokumentasi/pembinaankemenag.webp",
  photoAlt: "Dokumentasi pembinaan Kemenag Kota Yogyakarta dan jejaring jamaah",
  metrics: [
    {
      value: "2 Instansi",
      count: { from: 0, to: 2, suffix: " Instansi" },
      label: "Pembinaan",
    },
    {
      value: "4 Pilar",
      count: { from: 0, to: 4, suffix: " Pilar" },
      label: "Unit Usaha",
    },
    { value: "Bulanan", label: "Beras Sosial" },
  ],
  icon: Users,
};

const CORE_CHARACTERISTICS = [
  {
    id: "ciri-1",
    icon: Users,
    title: "Berbasis Jamaah & Penyuluh Agama",
    description:
      "Digerakkan oleh jejaring majelis taklim/dzikir dan penyuluh agama, sehingga sangat mengedepankan prinsip amanah, transparansi, dan kekeluargaan.",
  },
  {
    id: "ciri-2",
    icon: Scale,
    title: 'Filosofi "Manfaat Lebih Penting dari Megahnya Bangunan"',
    description:
      "Ukuran koperasi yang sehat bukanlah besarnya gedung, melainkan seberapa nyata warga dan anggota merasakan harga kebutuhan yang terjangkau serta akses usaha yang mudah.",
  },
  {
    id: "ciri-3",
    icon: HeartHandshake,
    title: "Sinergi Bisnis Komersial & Filantropi",
    description:
      "Keuntungan dan perputaran usaha tidak hanya berorientasi profit, tetapi langsung terhubung dengan program sosial rutin seperti distribusi beras bulanan dan pendampingan yatim piatu.",
  },
];

const BUSINESS_PILLARS = [
  {
    id: "pilar-wisata",
    icon: Compass,
    title: "Unit Jasa Pariwisata",
    photoSrc: "/dokumentasi/wisatareligi.webp",
    photoAlt: "Dokumentasi Unit Jasa Pariwisata dan wisata religi KJWJA",
    items: [
      {
        subtitle: "Wisata Religi & Ziarah",
        detail:
          "Mengelola paket Wisata Religi dan Ziarah ke makam Walisongo, ulama, serta tokoh sholihin.",
      },
      {
        subtitle: "Wisata Edukasi, Lingkungan & Budaya",
        detail:
          "Menyelenggarakan paket Wisata Edukasi, Lingkungan, dan Budaya untuk rombongan maupun masyarakat umum.",
      },
    ],
  },
  {
    id: "pilar-perdagangan",
    icon: ShoppingBag,
    title: "Unit Perdagangan & Produksi",
    photoSrc: "/dokumentasi/sembako.webp",
    photoAlt: "Dokumentasi Unit Perdagangan dan distribusi sembako KJWJA",
    items: [
      {
        subtitle: "Sembako & Beras Harian",
        detail:
          "Menjual serta mendistribusikan beras dan paket sembako (gula, telur, dll.) secara rutin untuk anggota, jamaah, dan warga sekitar.",
      },
      {
        subtitle: "Produk Herbal & Kesehatan",
        detail:
          "Memasarkan suplemen berizin BPOM dan Halal, seperti rangkaian British Propolis (dewasa & anak), BP Norway (minyak ikan salmon), dan Brassic Pro (suplemen sendi).",
      },
      {
        subtitle: "Konveksi & Ritel",
        detail:
          "Mengelola produksi pembuatan kaos serta penjualan bensin eceran di lingkungan sekitar.",
      },
    ],
  },
  {
    id: "pilar-jasa-umum",
    icon: Car,
    title: "Unit Jasa Umum",
    photoSrc: "/dokumentasi/layananadministrasistnk.webp",
    photoAlt: "Dokumentasi layanan administrasi surat kendaraan STNK dan BPKB",
    items: [
      {
        subtitle: "Administrasi Surat Kendaraan Bermotor",
        detail:
          "Membantu pengurusan administrasi dan surat kendaraan bermotor (STNK dan BPKB) secara tertib dan terpercaya.",
      },
    ],
  },
  {
    id: "pilar-sosial",
    icon: HandHeart,
    title: "Kegiatan Sosial, Edukasi & Keagamaan",
    photoSrc: "/dokumentasi/sekolahbisnis.webp",
    photoAlt: "Dokumentasi Sekolah Bisnis Perkoperasian dan kegiatan sosial KJWJA",
    items: [
      {
        subtitle: "Sekolah Bisnis Perkoperasian",
        detail:
          "Mengadakan pelatihan dan Sekolah Bisnis Perkoperasian untuk meningkatkan keterampilan usaha anggota dan UMKM binaan.",
      },
      {
        subtitle: "Pendampingan Sosial & Jum'at Barokah",
        detail:
          "Mendampingi kelompok binaan sosial (seperti unit koperasi yatim piatu mandiri) serta rutin menyebarkan pesan dakwah dan shalawat mingguan (Jum'at Barokah).",
      },
    ],
  },
];

const ACHIEVEMENTS = [
  {
    id: "ach-1",
    title: "Bertahan dan Tumbuh dari Modal Rp11 Juta",
    description:
      "Mampu membangun unit usaha riil (wisata, sembako, konveksi, jasa dokumen) dari modal awal swadaya yang sangat terbatas tanpa bergantung pada pinjaman besar.",
  },
  {
    id: "ach-2",
    title: "Konsistensi Gerakan Distribusi Beras Bulanan",
    description:
      'Berhasil menjaga program rutin penyaluran dan distribusi beras bulanan yang didukung oleh para donatur ("ayah bunda") dan anggota untuk membantu ketahanan pangan lingkungan sekitar.',
  },
  {
    id: "ach-3",
    title: "Diakui Lintas Instansi",
    description:
      "Menjadi salah satu contoh gerakan ekonomi umat binaan Kemenag Kota Yogyakarta yang aktif bersinergi dengan Dinas Koperasi dan UKM DIY.",
  },
  {
    id: "ach-4",
    title: "Ekspansi Menuju Simpan Pinjam",
    description:
      "Setelah sukses menjalankan sektor jasa wisata dan perdagangan riil, KJWJA menyiapkan langkah pengembangan layanan unit Simpan Pinjam untuk memperkuat permodalan usaha para anggotanya.",
  },
];

export default function ProfilPage() {
  const [activeTab, setActiveTab] = useState("informasi-umum");
  const [selectedInitiator, setSelectedInitiator] = useState(null);

  useEffect(() => {
    if (!selectedInitiator) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedInitiator(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedInitiator]);

  const adminWaUrl = buildWhatsAppUrl(
    "Halo Admin KJWJA Koperasi Indonesia, saya ingin mengetahui informasi lebih lanjut mengenai profil, layanan, atau keanggotaan KJWJA."
  );

  const founderWaUrl = buildWhatsAppUrl(
    `Halo Admin KJWJA, saya ingin menanyakan informasi terkait ${FOUNDER_PROFILE.name} (${FOUNDER_PROFILE.role}).`
  );

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    const target = document.getElementById(tabId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const PartnerIcon = PARTNER_OFFICE.icon;
  const NetworkIcon = INSTITUTIONAL_NETWORK.icon;

  return (
    <main className="bg-white text-[#04202E]">
      {/* 1. HERO BANNER UTAMA */}
      <section className="relative bg-[#04202E] text-white">
        <div className="relative mx-auto flex min-h-[300px] max-w-[1440px] flex-col justify-between overflow-hidden sm:min-h-[360px] lg:min-h-[400px]">
          <img
            src={HERO_PHOTO_SRC}
            alt="Dokumentasi utama Koperasi Jasa Wisata Jogja Amanah Yogyakarta"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04202E] via-[#04202E]/55 to-[#04202E]/25"
          />

          <AnimatedContent
            trigger="mount"
            distance={28}
            duration={0.7}
            className="relative z-10 mx-auto mt-auto w-full max-w-6xl px-4 pb-8 pt-44 sm:px-6 sm:pb-10 sm:pt-52"
          >
            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[42px]">
              Tentang Kami
            </h1>
            <p className="mt-2.5 max-w-2xl text-xs leading-relaxed text-white/85 sm:text-sm lg:text-base">
              Mengenal lebih dekat Koperasi Jasa Wisata Jogja Amanah (KJWJA) — gerakan ekonomi umat berbasis komunitas di Yogyakarta.
            </p>
          </AnimatedContent>
        </div>
      </section>

      {/* 2. BILAH SUB-NAVIGASI BAGIAN */}
      <div className="sticky top-16 z-30 border-b border-neutral-200 bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <nav
            aria-label="Navigasi bagian halaman Tentang Kami"
            className="-mx-4 flex flex-nowrap items-center gap-2 overflow-x-auto px-4 [-ms-overflow-style:none] [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {SECTION_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTabClick(tab.id)}
                  className={`interactive-btn shrink-0 rounded-full px-4 py-1.5 text-xs font-bold sm:text-sm ${
                    isActive
                      ? "bg-[#04202E] text-white"
                      : "border border-neutral-200 bg-[#F8FAFC] text-[#04202E]/75 hover:border-[#1786B4] hover:text-[#04202E]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          <a
            href={adminWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="interactive-btn hidden shrink-0 items-center gap-1.5 rounded-lg bg-[#1786B4] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#0F5E83] md:inline-flex"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            Hubungi Pengurus
          </a>
        </div>
      </div>

      {/* 3. SEKILAS TENTANG KJWJA & LOKASI GOOGLE MAPS */}
      <section
        id="informasi-umum"
        className="mx-auto max-w-6xl scroll-mt-28 px-4 py-10 sm:px-6 sm:py-12"
      >
        <AnimatedContent
          stagger={0.09}
          distance={30}
          duration={0.65}
          className="grid gap-8 lg:grid-cols-12 lg:items-start"
        >
          {/* Kolom Kiri: Peta Interaktif Google Maps Sekretariat */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-neutral-200 bg-[#F8FAFC] shadow-xs">
              <div className="relative h-72 w-full sm:h-80">
                <iframe
                  title="Peta Lokasi Sekretariat KJWJA Jl. Dongkelan No. 351 Sewon Bantul"
                  src={GOOGLE_MAPS_EMBED_URL}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 bg-white px-4 py-3.5 sm:px-5">
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-[#04202E]">
                    Sekretariat KJWJA Yogyakarta
                  </p>
                  <p className="truncate text-xs text-[#2A0800]/75">
                    Jl. Dongkelan No. 351, Panggungharjo, Sewon, Bantul
                  </p>
                </div>
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="interactive-btn inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#1786B4] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0F5E83] sm:rounded-lg"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  Buka di Google Maps
                </a>
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Ringkasan & Identitas Resmi */}
          <div className="lg:col-span-6">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#04202E] sm:text-3xl">
              Sekilas Tentang <span className="text-[#1786B4]">KJWJA</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#2A0800]/85">
              <strong>KJWJA</strong> adalah{" "}
              <strong>Koperasi Jasa Wisata Jogja Amanah</strong>, sebuah
              koperasi berbasis komunitas di Yogyakarta yang lahir dari inisiatif
              penyuluh agama bersama jamaah untuk menggabungkan layanan wisata,
              perdagangan, dan pemberdayaan ekonomi umat.
            </p>

            {/* Kartu Identitas, Lokasi & Media Sosial */}
            <div className="mt-5 space-y-3 rounded-2xl border border-neutral-200 bg-[#F8FAFC] p-5 text-xs sm:text-sm">
              <div>
                <span className="font-bold text-[#04202E]">Nama Resmi: </span>
                <span className="text-[#2A0800]/85">
                  Koperasi Jasa Wisata Jogja Amanah (KJWJA)
                </span>
              </div>

              <div>
                <span className="font-bold text-[#04202E]">
                  Alamat Kantor / Sekretariat:{" "}
                </span>
                <span className="text-[#2A0800]/85">
                  Jl. Dongkelan No. 351, Dusun Krapyak Kulon, Desa/Kelurahan
                  Panggungharjo, Kec. Sewon, Kabupaten Bantul, Daerah Istimewa
                  Yogyakarta.
                </span>
              </div>

              <div>
                <span className="font-bold text-[#04202E]">
                  Pendiri &amp; Tokoh Utama:{" "}
                </span>
                <span className="text-[#2A0800]/85">
                  H. Nunuk Rijojo Adi, M.Ag. (Penyuluh Agama Islam dari KUA
                  Kemantren Mantrijeron, Kota Yogyakarta, penggerak Majelis
                  Dzikir dan Doa Muhyin Nufuus).
                </span>
              </div>

              <div>
                <span className="font-bold text-[#04202E]">
                  Afiliasi &amp; Pembinaan:{" "}
                </span>
                <span className="text-[#2A0800]/85">
                  Kelompok binaan penyuluh agama Kemenag Kota Yogyakarta yang
                  mendapat pendampingan dan sosialisasi dari Dinas Koperasi dan
                  UKM DIY.
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="interactive-btn inline-flex items-center gap-1.5 rounded-xl border border-neutral-300 bg-white px-3.5 py-2 text-xs font-bold text-[#04202E] hover:border-[#1786B4] hover:text-[#1786B4] sm:rounded-lg"
                >
                  <Instagram className="h-3.5 w-3.5 text-[#1786B4]" />
                  @koperasijasawisatajogjaamanah
                  <ExternalLink className="h-3 w-3 opacity-70" />
                </a>

                <a
                  href={adminWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="interactive-btn inline-flex items-center gap-1.5 rounded-xl bg-[#04202E] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#1786B4] sm:rounded-lg"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Konsultasi via WA
                </a>
              </div>
            </div>
          </div>
        </AnimatedContent>
      </section>

      {/* 4. STRIP SOROTAN ANGKA UTAMA */}
      <section className="border-y border-neutral-200 bg-[#F8FAFC] py-8 sm:py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <AnimatedContent
            stagger={0.08}
            distance={24}
            duration={0.6}
            className="grid gap-4 sm:grid-cols-3"
          >
            {HIGHLIGHT_NUMBERS.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.id}
                  className="interactive-card flex items-start gap-3.5 rounded-2xl border border-neutral-200 bg-white p-5 shadow-2xs"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E1F2FA] text-[#1786B4]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="tabular-nums text-xl font-extrabold text-[#04202E] sm:text-2xl">
                      <CountUp
                        from={stat.count.from}
                        to={stat.count.to}
                        prefix={stat.count.prefix}
                        suffix={stat.count.suffix}
                        replayOnHover
                      />
                    </p>
                    <p className="mt-0.5 text-xs font-bold text-[#1786B4]">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#2A0800]/70">
                      {stat.note}
                    </p>
                  </div>
                </div>
              );
            })}
          </AnimatedContent>
        </div>
      </section>

      {/* 5. ASAL-USUL & SEJARAH PENDIRIAN */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
        <AnimatedContent
          stagger={0.09}
          distance={32}
          duration={0.65}
          className="grid gap-8 lg:grid-cols-12 lg:items-center"
        >
          <div className="space-y-4 lg:col-span-7">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#04202E] sm:text-3xl">
              Asal-Usul &amp; <span className="text-[#1786B4]">Sejarah Pendirian</span>
            </h2>

            <div className="space-y-3.5 text-sm leading-relaxed text-[#2A0800]/85">
              <div className="rounded-xl border border-neutral-200 bg-[#F8FAFC] p-4">
                <h3 className="font-bold text-[#04202E]">
                  Latar Belakang Gagasan
                </h3>
                <p className="mt-1">
                  KJWJA lahir dari kepedulian penyuluh agama KUA Mantrijeron
                  terhadap kemandirian ekonomi jamaah pengajian dan warga
                  sekitar. Alih-alih hanya berdakwah lewat ceramah, dibentuklah
                  wadah ekonomi konkret agar jamaah memiliki ekosistem usaha
                  bersama yang amanah.
                </p>
              </div>

              <div className="rounded-xl border border-neutral-200 bg-[#F8FAFC] p-4">
                <h3 className="font-bold text-[#04202E]">
                  Modal Awal Swadaya
                </h3>
                <p className="mt-1">
                  Koperasi ini dirintis dari nol dengan modal patungan/swadaya
                  awal yang sangat sederhana, yakni sebesar{" "}
                  <strong className="tabular-nums text-[#04202E]">
                    <CountUp from={0} to={11} prefix="Rp" suffix=" juta" />
                  </strong>{" "}
                  dari pendiri dan para anggota.
                </p>
              </div>

              <div className="rounded-xl border border-neutral-200 bg-[#F8FAFC] p-4">
                <h3 className="font-bold text-[#04202E]">
                  Kemitraan Kantor Usaha
                </h3>
                <p className="mt-1">
                  Seiring berjalannya aktivitas, KJWJA menjalin kerja sama (MoU)
                  pemanfaatan gedung kantor dan pusat usaha bersama dengan tokoh
                  masyarakat setempat (<strong>H. M. Said, ST</strong>) di Jl.
                  Dongkelan No.{" "}
                  <strong className="tabular-nums text-[#04202E]">
                    <CountUp from={0} to={351} />
                  </strong>{" "}
                  sehingga memiliki sekretariat tetap untuk mengelola
                  administrasi dan perdagangan.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-neutral-200 bg-[#F8FAFC] shadow-xs">
              <img
                src={HISTORY_PHOTO_SRC}
                alt="Dokumentasi perintisan dan kegiatan awal KJWJA bersama penyuluh agama dan jamaah"
                loading="lazy"
                className="h-72 w-full object-cover object-center sm:h-80"
              />
              <div className="border-t border-neutral-200 bg-white px-5 py-3.5 text-xs text-[#2A0800]/75">
                <p className="font-bold text-[#04202E]">
                  Tonggak Perintisan KJWJA Yogyakarta
                </p>
                <p className="mt-0.5">
                  Berawal dari swadaya jamaah majelis pengajian menuju koperasi
                  multi-usaha yang berdaya guna.
                </p>
              </div>
            </div>
          </div>
        </AnimatedContent>
      </section>

      {/* 6. INISIATOR & PENGGERAK KJWJA (SPOTLIGHTCARD UNTUK PENDIRI + KARTU MITRA & PEMBINA) */}
      <section
        id="inisiator-nilai"
        className="scroll-mt-28 border-y border-neutral-200 bg-[#F8FAFC] py-10 sm:py-12"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#04202E] sm:text-3xl">
              Inisiator &amp; <span className="text-[#1786B4]">Penggerak KJWJA</span>
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#2A0800]/75 sm:text-sm">
              Kolaborasi penyuluh agama, tokoh masyarakat pemilik pusat usaha,
              dan instansi pembina yang menopang berjalannya KJWJA.
            </p>
          </div>

          <AnimatedContent
            stagger={0.1}
            distance={32}
            duration={0.68}
            className="mt-7 grid gap-6 lg:grid-cols-12"
          >
            {/* Kolom Kiri (5 Kolom): Kartu SpotlightCard Khusus Pendiri Utama */}
            <div className="lg:col-span-5">
              <SpotlightCard
                theme="light"
                spotlightColor="#1786B4"
                intensity={0.15}
                spotlightSize={260}
                softness={0.72}
                shape="circle"
                borderGlow={0.65}
                proximity={80}
                smoothing={0.3}
                ambient={true}
                flare={true}
                className="flex h-full flex-col justify-between border border-neutral-200/90 bg-white"
              >
                <div>
                  {/* Baris Atas: Avatar Bulat + Tombol Panah */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-[#E1F2FA] bg-[#F8FAFC]">
                      <img
                        src={FOUNDER_PROFILE.photoSrc}
                        alt={FOUNDER_PROFILE.photoAlt}
                        className="h-full w-full object-cover object-center"
                      />
                    </div>

                    <button
                      type="button"
                      aria-label={`Buka profil lengkap ${FOUNDER_PROFILE.name}`}
                      onClick={() => setSelectedInitiator(FOUNDER_PROFILE)}
                      className="interactive-btn flex h-9 w-9 items-center justify-center rounded-xl border border-neutral-200 bg-[#F8FAFC] text-[#04202E] hover:border-[#1786B4] hover:text-[#1786B4]"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Nama & Peran */}
                  <div className="mt-5">
                    <h3 className="text-xl font-extrabold tracking-tight text-[#04202E]">
                      {FOUNDER_PROFILE.name}
                    </h3>
                    <p className="mt-1 text-sm leading-snug text-[#04202E]/65">
                      {FOUNDER_PROFILE.role}
                    </p>
                  </div>

                  {/* Tag Pil */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {FOUNDER_PROFILE.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[#F1F5F9] px-3 py-1 text-xs font-semibold text-[#04202E]/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Strip 3 Kolom Ringkasan */}
                  <div className="mt-6 grid grid-cols-3 gap-2 border-y border-neutral-100 py-4 text-center">
                    {FOUNDER_PROFILE.metrics.map((metric) => (
                      <div key={metric.label}>
                        <p className="text-sm font-extrabold text-[#04202E]">
                          {metric.value}
                        </p>
                        <p className="mt-0.5 text-xs text-[#04202E]/60">
                          {metric.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Baris Aksi Bawah */}
                <div className="mt-6 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedInitiator(FOUNDER_PROFILE)}
                    className="interactive-btn flex-1 rounded-full bg-[#F1F5F9] px-4 py-3 text-xs font-bold text-[#04202E] hover:bg-[#E1F2FA] hover:text-[#0F5E83] sm:text-sm"
                  >
                    Profil &amp; Kiprah Lengkap
                  </button>
                  <a
                    href={founderWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Konsultasi terkait pendiri KJWJA via WhatsApp"
                    className="interactive-btn flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#04202E] text-white hover:bg-[#1786B4]"
                  >
                    <MessageCircle className="h-4 w-4" />
                  </a>
                </div>
              </SpotlightCard>
            </div>

            {/* Kolom Kanan (7 Kolom): Dua Kartu Pendukung dengan Tata Letak Berbeda */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-7">
              {/* Kartu 2: Mitra Strategis Pusat Usaha (Editorial Horizontal) */}
              <article className="interactive-card overflow-hidden rounded-3xl border border-neutral-200 bg-white p-5 shadow-xs sm:p-6">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                  <div className="h-40 w-full shrink-0 overflow-hidden rounded-2xl border border-neutral-200 bg-[#F8FAFC] sm:h-36 sm:w-44">
                    <img
                      src={PARTNER_OFFICE.photoSrc}
                      alt={PARTNER_OFFICE.photoAlt}
                      loading="lazy"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1786B4]">
                        <PartnerIcon className="h-3.5 w-3.5" />
                        {PARTNER_OFFICE.role}
                      </span>
                    </div>

                    <h3 className="mt-1.5 text-lg font-extrabold text-[#04202E] sm:text-xl">
                      {PARTNER_OFFICE.name}
                    </h3>

                    <p className="mt-1.5 text-xs leading-relaxed text-[#2A0800]/80 sm:text-sm">
                      {PARTNER_OFFICE.description}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-100 pt-3">
                      <div className="flex items-center gap-4 text-xs">
                        {PARTNER_OFFICE.metrics.map((m) => (
                          <div key={m.label}>
                            <span className="tabular-nums font-extrabold text-[#04202E]">
                              {m.count ? (
                                <CountUp
                                  from={m.count.from}
                                  to={m.count.to}
                                  prefix={m.count.prefix}
                                  suffix={m.count.suffix}
                                  replayOnHover
                                />
                              ) : (
                                m.value
                              )}
                            </span>
                            <span className="ml-1 text-[#04202E]/60">
                              {m.label}
                            </span>
                          </div>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedInitiator(PARTNER_OFFICE)}
                        className="interactive-btn inline-flex items-center gap-1 text-xs font-bold text-[#1786B4] hover:text-[#0F5E83]"
                      >
                        Rincian Kemitraan
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>

              {/* Kartu 3: Jejaring Jamaah & Pembina Instansi (Kartu Gelap #04202E) */}
              <article className="interactive-card rounded-3xl bg-[#04202E] p-5 text-white shadow-xs sm:p-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="min-w-0 flex-1">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4FB3DA]">
                      <NetworkIcon className="h-3.5 w-3.5" />
                      {INSTITUTIONAL_NETWORK.role}
                    </span>

                    <h3 className="mt-1.5 text-lg font-extrabold text-white sm:text-xl">
                      {INSTITUTIONAL_NETWORK.name}
                    </h3>

                    <p className="mt-1.5 text-xs leading-relaxed text-white/80 sm:text-sm">
                      {INSTITUTIONAL_NETWORK.description}
                    </p>
                  </div>

                  <div className="h-24 w-full shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-white/5 sm:h-24 sm:w-36">
                    <img
                      src={INSTITUTIONAL_NETWORK.photoSrc}
                      alt={INSTITUTIONAL_NETWORK.photoAlt}
                      loading="lazy"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3.5">
                  <div className="flex flex-wrap items-center gap-4 text-xs">
                    {INSTITUTIONAL_NETWORK.metrics.map((m) => (
                      <div key={m.label}>
                        <span className="tabular-nums font-extrabold text-white">
                          {m.count ? (
                            <CountUp
                              from={m.count.from}
                              to={m.count.to}
                              prefix={m.count.prefix}
                              suffix={m.count.suffix}
                              replayOnHover
                            />
                          ) : (
                            m.value
                          )}
                        </span>
                        <span className="ml-1 text-white/65">{m.label}</span>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedInitiator(INSTITUTIONAL_NETWORK)}
                    className="interactive-btn inline-flex items-center gap-1 rounded-xl bg-white/10 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#1786B4] sm:rounded-lg"
                  >
                    Lihat Lingkup Pembinaan
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            </div>
          </AnimatedContent>
        </div>
      </section>

      {/* 7. CIRI KHAS KJWJA */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-extrabold tracking-tight text-[#04202E] sm:text-3xl">
            Ciri Khas <span className="text-[#1786B4]">KJWJA</span>
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-[#2A0800]/75 sm:text-sm">
            Yang membedakan KJWJA dari koperasi atau biro perjalanan umum lainnya
            di Yogyakarta adalah perpaduan nilai spiritual dan ekonomi
            kerakyatan.
          </p>
        </div>

        <AnimatedContent
          stagger={0.08}
          distance={28}
          duration={0.62}
          className="mt-6 grid gap-5 md:grid-cols-3"
        >
          {CORE_CHARACTERISTICS.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.id}
                className="interactive-card rounded-2xl border border-neutral-200 bg-white p-6 shadow-2xs"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E1F2FA] text-[#1786B4]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-extrabold leading-snug text-[#04202E]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#2A0800]/80 sm:text-sm">
                  {item.description}
                </p>
              </article>
            );
          })}
        </AnimatedContent>
      </section>

      {/* 8. KEGIATAN & UNIT USAHA LENGKAP (4 PILAR UTAMA) */}
      <section
        id="unit-usaha-prestasi"
        className="scroll-mt-28 border-t border-neutral-200 bg-[#F8FAFC] py-10 sm:py-12"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#04202E] sm:text-3xl">
              Kegiatan &amp; <span className="text-[#1786B4]">Unit Usaha Lengkap</span>
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#2A0800]/75 sm:text-sm">
              Aktivitas KJWJA terbagi menjadi empat pilar utama yang bergerak
              di sektor jasa, perdagangan, dan pemberdayaan sosial.
            </p>
          </div>

          <AnimatedContent
            stagger={0.09}
            distance={32}
            duration={0.65}
            className="mt-7 grid gap-6 md:grid-cols-2"
          >
            {BUSINESS_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.id}
                  className="interactive-card overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-xs"
                >
                  <div className="relative h-44 w-full overflow-hidden border-b border-neutral-200 bg-[#04202E]">
                    <img
                      src={pillar.photoSrc}
                      alt={pillar.photoAlt}
                      loading="lazy"
                      className="h-full w-full object-cover object-center"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04202E]/85 via-[#04202E]/30 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-center gap-2.5 p-4 text-white">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1786B4] text-white">
                        <Icon className="h-4 w-4" />
                      </span>
                      <h3 className="text-base font-extrabold leading-snug drop-shadow-xs sm:text-lg">
                        {pillar.title}
                      </h3>
                    </div>
                  </div>

                  <div className="space-y-3.5 p-5 sm:p-6">
                    {pillar.items.map((sub) => (
                      <div
                        key={sub.subtitle}
                        className="rounded-xl border border-neutral-100 bg-[#F8FAFC] p-3.5"
                      >
                        <h4 className="text-xs font-extrabold text-[#04202E] sm:text-sm">
                          {sub.subtitle}
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-[#2A0800]/80">
                          {sub.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </article>
              );
            })}
          </AnimatedContent>
        </div>
      </section>

      {/* 9. PRESTASI & PENCAPAIAN YANG DIBANGGAKAN */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
        <AnimatedContent
          stagger={0.09}
          distance={30}
          duration={0.65}
          className="grid gap-8 lg:grid-cols-12 lg:items-start"
        >
          <div className="lg:col-span-5">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#04202E] sm:text-3xl">
              Prestasi &amp; <span className="text-[#1786B4]">Pencapaian</span>
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#2A0800]/80 sm:text-sm">
              Sebagai koperasi rintisan tingkat akar rumput, pencapaian yang
              menjadi kebanggaan KJWJA lahir dari konsistensi dan gotong royong.
            </p>

            <div className="mt-5 overflow-hidden rounded-3xl border border-neutral-200 bg-[#F8FAFC] shadow-xs">
              <img
                src={ACHIEVEMENT_PHOTO_SRC}
                alt="Dokumentasi gerakan distribusi beras bulanan KJWJA"
                loading="lazy"
                className="h-64 w-full object-cover object-center"
              />
              <div className="border-t border-neutral-200 bg-white px-5 py-3.5 text-xs text-[#2A0800]/75">
                <p className="font-bold text-[#04202E]">
                  Gerakan Distribusi Beras Bulanan
                </p>
                <p className="mt-0.5">
                  Sinergi donatur (&ldquo;ayah bunda&rdquo;) dan anggota untuk
                  ketahanan pangan warga sekitar.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3.5 lg:col-span-7">
            {ACHIEVEMENTS.map((ach) => (
              <article
                key={ach.id}
                className="interactive-card flex items-start gap-3.5 rounded-2xl border border-neutral-200 bg-white p-5 shadow-2xs"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E1F2FA] text-[#1786B4]">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-[#04202E] sm:text-base">
                    {ach.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#2A0800]/80 sm:text-sm">
                    {ach.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </AnimatedContent>
      </section>

      {/* MODAL DETAIL INISIATOR & PENGGERAK KJWJA */}
      {selectedInitiator && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="initiator-modal-title"
          className="modal-backdrop-enter fixed inset-0 z-50 flex items-end justify-center bg-[#04202E]/60 p-0 backdrop-blur-xs sm:items-center sm:p-4"
          onClick={() => setSelectedInitiator(null)}
        >
          <div
            className="modal-panel-enter max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white p-5 shadow-xl sm:rounded-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Indikator Geser Bottom-Sheet Khusus Mobile */}
            <div
              aria-hidden="true"
              className="mx-auto mb-3.5 h-1.5 w-12 rounded-full bg-neutral-300 sm:hidden"
            />

            <div className="flex items-start justify-between gap-4 border-b border-neutral-200 pb-4">
              <div className="flex items-start gap-3.5">
                <img
                  src={selectedInitiator.photoSrc}
                  alt={selectedInitiator.photoAlt}
                  className="h-12 w-12 shrink-0 rounded-full border border-neutral-200 object-cover object-center"
                />
                <div>
                  <span className="text-xs font-bold text-[#1786B4]">
                    {selectedInitiator.role}
                  </span>
                  <h3
                    id="initiator-modal-title"
                    className="mt-0.5 text-lg font-extrabold text-[#04202E] sm:text-xl"
                  >
                    {selectedInitiator.fullTitle || selectedInitiator.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#2A0800]/70">
                    {selectedInitiator.affiliation}
                  </p>
                </div>
              </div>

              <button
                type="button"
                aria-label="Tutup detail tokoh"
                onClick={() => setSelectedInitiator(null)}
                className="interactive-btn rounded-xl border border-neutral-200 p-2 text-[#04202E] hover:bg-[#F8FAFC] sm:rounded-lg"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-5 text-sm leading-relaxed text-[#2A0800]/85">
              <p>{selectedInitiator.description}</p>

              {selectedInitiator.locationNote && (
                <div className="flex items-start gap-2 rounded-xl border border-neutral-200 bg-[#F8FAFC] p-3.5 text-xs">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1786B4]" />
                  <span>{selectedInitiator.locationNote}</span>
                </div>
              )}

              {/* Riwayat Pendidikan (Khusus Pendiri) */}
              {selectedInitiator.education && (
                <div className="rounded-xl border border-neutral-200 bg-[#F8FAFC] p-4">
                  <h4 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wide text-[#04202E]">
                    <GraduationCap className="h-4 w-4 text-[#1786B4]" />
                    Latar Belakang Pendidikan
                  </h4>
                  <ul className="mt-2.5 space-y-2 text-xs">
                    {selectedInitiator.education.map((edu) => (
                      <li key={edu.level}>
                        <span className="font-bold text-[#04202E]">
                          {edu.level}:{" "}
                        </span>
                        <span>{edu.institution}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Perjalanan Karier & Jabatan Organisasi (Khusus Pendiri) */}
              {selectedInitiator.careerAndRoles && (
                <div>
                  <h4 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wide text-[#04202E]">
                    <Briefcase className="h-4 w-4 text-[#1786B4]" />
                    Perjalanan Karier &amp; Jabatan Organisasi
                  </h4>
                  <ul className="mt-2.5 space-y-2 text-xs">
                    {selectedInitiator.careerAndRoles.map((roleItem) => (
                      <li
                        key={roleItem}
                        className="rounded-lg border border-neutral-200 px-3.5 py-2.5"
                      >
                        {roleItem}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Kiprah Utama (Khusus Pendiri) */}
              {selectedInitiator.keyContributions && (
                <div>
                  <h4 className="text-xs font-extrabold uppercase tracking-wide text-[#04202E]">
                    Kiprah &amp; Pengabdian Utama
                  </h4>
                  <div className="mt-2.5 space-y-2.5">
                    {selectedInitiator.keyContributions.map((item) => (
                      <div
                        key={item.title}
                        className="rounded-xl border border-neutral-200 bg-[#F8FAFC] p-3.5 text-xs"
                      >
                        <p className="font-bold text-[#04202E]">{item.title}</p>
                        <p className="mt-1 leading-relaxed text-[#2A0800]/80">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Akun Media Sosial Dakwah & Edukasi (Khusus Pendiri) */}
              {selectedInitiator.socialAccounts && (
                <div>
                  <h4 className="text-xs font-extrabold uppercase tracking-wide text-[#04202E]">
                    Kanal Edukasi &amp; Media Sosial
                  </h4>
                  <div className="mt-2 grid gap-2.5 sm:grid-cols-2">
                    {selectedInitiator.socialAccounts.map((acc) => (
                      <a
                        key={acc.handle}
                        href={acc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="interactive-card rounded-xl border border-neutral-200 p-3 text-xs hover:border-[#1786B4]"
                      >
                        <span className="inline-flex items-center gap-1.5 font-bold text-[#1786B4]">
                          <Instagram className="h-3.5 w-3.5" />
                          {acc.handle}
                          <ArrowUpRight className="h-3 w-3" />
                        </span>
                        <p className="mt-1 text-[#2A0800]/75">{acc.note}</p>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-7 flex flex-col justify-end gap-2.5 border-t border-neutral-200 pt-5 sm:flex-row">
              <button
                type="button"
                onClick={() => setSelectedInitiator(null)}
                className="interactive-btn rounded-xl border border-neutral-300 px-5 py-2.5 text-sm font-semibold text-[#04202E] hover:bg-[#F8FAFC] sm:rounded-lg"
              >
                Tutup
              </button>
              <a
                href={buildWhatsAppUrl(
                  `Halo Admin KJWJA, saya ingin berkonsultasi mengenai informasi terkait ${selectedInitiator.name}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="interactive-btn inline-flex items-center justify-center gap-2 rounded-xl bg-[#1786B4] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0F5E83] sm:rounded-lg"
              >
                <MessageCircle className="h-4 w-4" />
                Hubungi Admin via WA
              </a>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}