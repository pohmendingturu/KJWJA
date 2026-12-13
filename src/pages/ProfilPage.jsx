import React, { useState } from "react";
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

const SECTION_TABS = [
  { id: "informasi-umum", label: "Informasi Umum" },
  { id: "inisiator-nilai", label: "Inisiator & Ciri Khas" },
  { id: "unit-usaha-prestasi", label: "Unit Usaha & Pencapaian" },
];

const HIGHLIGHT_NUMBERS = [
  {
    id: "stat-kemandirian",
    icon: HeartHandshake,
    value: "100% Swadaya",
    count: { from: 0, to: 100, suffix: "% Swadaya" },
    label: "Kemandirian Ekonomi Umat",
    note: "Dikelola bersama oleh pengurus dan jamaah",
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
        "Menggerakkan jamaah untuk membangun koperasi mandiri berbasis gotong royong hingga mampu menjalankan unit wisata religi, perdagangan sembako dan beras bulanan, serta kerja sama pusat usaha bersama di Sewon, Bantul.",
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
  photoUrl: "/dokumentasi/fotopendiri.webp",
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
  photoUrl: "/dokumentasi/imagebangunan.webp",
  photoAlt: "Gedung Kantor dan Pusat Usaha KJWJA di Jl. Dongkelan No. 351",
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
  photoUrl: "/dokumentasi/pembinaankemenag.webp",
  photoAlt: "Dokumentasi Pembinaan Kemenag Kota Yogyakarta dan Dinkop UKM DIY",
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
    photoUrl: "/dokumentasi/wisatareligi.webp",
    photoAlt: "Dokumentasi Paket Wisata Religi dan Edukasi KJWJA",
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
    photoUrl: "/dokumentasi/sembako.webp",
    photoAlt: "Dokumentasi Gerai Sembako, Herbal dan Konveksi KJWJA",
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
    photoUrl: "/dokumentasi/layananadministrasistnk.webp",
    photoAlt: "Dokumentasi Layanan Administrasi STNK dan BPKB KJWJA",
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
    photoUrl: "/dokumentasi/sekolahbisnis.webp",
    photoAlt: "Dokumentasi Sekolah Bisnis Perkoperasian dan Program Sosial KJWJA",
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
    title: "Tumbuh Mandiri Berbasis Empat Pilar Usaha",
    description:
      "Mampu membangun dan menjalankan unit usaha riil secara mandiri di bidang jasa wisata, perdagangan sembako dan herbal, konveksi, serta layanan administrasi kendaraan.",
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

  return (
    <main className="bg-white text-[#04202E]">
      {/* 1. HERO BANNER UTAMA */}
      <section className="relative bg-[#04202E] text-white">
        <div className="relative mx-auto flex min-h-[300px] max-w-[1440px] flex-col justify-between overflow-hidden sm:min-h-[360px] lg:min-h-[400px]">
          <img
            src="/dokumentasi/herotentangkami.webp"
            alt="Dokumentasi Kegiatan Koperasi Jasa Wisata Jogja Amanah (KJWJA)"
            loading="eager"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#04202E]/85 via-[#04202E]/40 to-transparent sm:h-44"
          />

          <AnimatedContent
            trigger="mount"
            distance={28}
            duration={0.7}
            className="relative z-10 mx-auto mt-auto w-full max-w-6xl px-4 pb-8 pt-44 sm:px-6 sm:pb-10 sm:pt-52"
          >
            <h1 className="text-3xl font-extrabold tracking-tight text-white drop-shadow-[0_2px_8px_rgba(4,32,46,0.75)] sm:text-4xl lg:text-[42px]">
              Tentang Kami
            </h1>
            <p className="mt-2 max-w-2xl text-sm font-medium text-white drop-shadow-[0_1px_6px_rgba(4,32,46,0.85)] sm:text-base">
              Koperasi Jasa Wisata Jogja Amanah (KJWJA) Yogyakarta
            </p>
          </AnimatedContent>
        </div>

        {/* Bilah Tab Sub-Navigasi */}
        <div className="border-b border-neutral-200 bg-white text-[#04202E]">
          <div className="mx-auto grid max-w-4xl grid-cols-3">
            {SECTION_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTabClick(tab.id)}
                  className={`border-b-[3px] px-3 py-4 text-center text-xs font-bold transition-colors duration-150 sm:text-sm ${
                    isActive
                      ? "border-[#1786B4] text-[#04202E]"
                      : "border-transparent text-[#04202E]/65 hover:text-[#04202E]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. PETA GOOGLE MAPS MEMANJANG & SEKILAS TENTANG KJWJA DI BAWAHNYA */}
      <section
        id="informasi-umum"
        className="mx-auto max-w-5xl scroll-mt-20 px-4 py-12 sm:px-6 sm:py-16"
      >
        {/* Bingkai Kotak Sudut Membundar untuk Google Maps */}
        <AnimatedContent trigger="mount" distance={32} duration={0.7}>
          <div className="overflow-hidden rounded-3xl border border-neutral-200 bg-[#04202E] text-white shadow-sm">
            <div className="flex flex-col justify-between gap-3 border-b border-white/10 px-5 py-4 sm:flex-row sm:items-center sm:px-6">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#1786B4] px-3 py-1 text-xs font-bold text-white">
                  <Navigation className="h-3.5 w-3.5" />
                  Lokasi Sekretariat KJWJA
                </span>
                <p className="text-xs font-medium text-white/80 sm:text-sm">
                  Jl. Dongkelan No.{" "}
                  <CountUp
                    from={0}
                    to={351}
                    duration={1.2}
                    trigger="view"
                    className="font-bold text-white"
                  />
                  , Krapyak Kulon, Panggungharjo, Sewon, Bantul, DIY
                </p>
              </div>

              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-bold text-[#04202E] transition-colors duration-150 hover:bg-[#E1F2FA]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#1786B4]" />
                Buka di Google Maps
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="h-[300px] w-full bg-[#0A3144] sm:h-[360px] lg:h-[400px]">
              <iframe
                title="Peta Google Maps Sekretariat & Pusat Usaha KJWJA"
                src={GOOGLE_MAPS_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </AnimatedContent>

        {/* Bagian Teks & Identitas di Bawah Google Maps */}
        <AnimatedContent
          trigger="mount"
          distance={32}
          duration={0.75}
          delay={0.08}
          className="mt-10"
        >
          <h2 className="text-2xl font-extrabold tracking-tight text-[#04202E] sm:text-3xl">
            Sekilas Tentang KJWJA
          </h2>

          <p className="mt-3.5 text-sm leading-relaxed text-[#2A0800]/85 sm:text-[15px]">
            <strong className="font-extrabold text-[#04202E]">KJWJA</strong>{" "}
            adalah{" "}
            <strong className="font-extrabold text-[#04202E]">
              Koperasi Jasa Wisata Jogja Amanah
            </strong>
            , sebuah koperasi berbasis komunitas di Yogyakarta yang lahir dari
            inisiatif penyuluh agama bersama jamaah untuk menggabungkan layanan
            wisata, perdagangan, dan pemberdayaan ekonomi umat.
          </p>

          <div className="mt-6 rounded-3xl border border-neutral-200 bg-[#F8FAFC] p-5 sm:p-7">
            <h3 className="text-base font-extrabold text-[#04202E]">
              Identitas, Lokasi & Media Sosial
            </h3>

            <dl className="mt-4 space-y-3.5 text-sm">
              <div className="grid gap-1 sm:grid-cols-12">
                <dt className="font-bold text-[#04202E] sm:col-span-4">
                  Nama Resmi
                </dt>
                <dd className="text-[#2A0800]/85 sm:col-span-8">
                  Koperasi Jasa Wisata Jogja Amanah (KJWJA)
                </dd>
              </div>

              <div className="grid gap-1 border-t border-neutral-200/80 pt-3 sm:grid-cols-12">
                <dt className="font-bold text-[#04202E] sm:col-span-4">
                  Alamat Sekretariat
                </dt>
                <dd className="text-[#2A0800]/85 sm:col-span-8">
                  <p>
                    Jl. Dongkelan No.{" "}
                    <CountUp
                      from={0}
                      to={351}
                      duration={1.3}
                      trigger="view"
                      className="font-semibold text-[#04202E]"
                    />
                    , Dusun Krapyak Kulon, Desa/Kelurahan Panggungharjo, Kec.
                    Sewon, Kabupaten Bantul, Daerah Istimewa Yogyakarta.
                  </p>
                  <a
                    href={GOOGLE_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-bold text-[#1786B4] transition-colors duration-150 hover:text-[#0F5E83]"
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    Buka Titik GPS di Google Maps
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </dd>
              </div>

              <div className="grid gap-1 border-t border-neutral-200/80 pt-3 sm:grid-cols-12">
                <dt className="font-bold text-[#04202E] sm:col-span-4">
                  Instagram Resmi
                </dt>
                <dd className="sm:col-span-8">
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#1786B4] transition-colors duration-150 hover:text-[#0F5E83]"
                  >
                    <Instagram className="h-4 w-4" />
                    @koperasijasawisatajogjaamanah
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </dd>
              </div>

              <div className="grid gap-1 border-t border-neutral-200/80 pt-3 sm:grid-cols-12">
                <dt className="font-bold text-[#04202E] sm:col-span-4">
                  Pendiri & Tokoh Utama
                </dt>
                <dd className="text-[#2A0800]/85 sm:col-span-8">
                  H. Nunuk Rijojo Adi, S.Ag., M.Ag. / M.S.I. (Penyuluh Agama
                  Islam Fungsional KUA Kemantren Mantrijeron, Kota Yogyakarta,
                  sekaligus Ketua Majelis Shalawatan Muhyin Nufuus Yogyakarta).
                </dd>
              </div>

              <div className="grid gap-1 border-t border-neutral-200/80 pt-3 sm:grid-cols-12">
                <dt className="font-bold text-[#04202E] sm:col-span-4">
                  Afiliasi & Pembinaan
                </dt>
                <dd className="text-[#2A0800]/85 sm:col-span-8">
                  Kelompok binaan penyuluh agama Kemenag Kota Yogyakarta yang
                  juga mendapat pendampingan dan sosialisasi dari Dinas
                  Koperasi dan UKM DIY.
                </dd>
              </div>
            </dl>
          </div>
        </AnimatedContent>
      </section>

      {/* 3. STRIP SOROTAN ANGKA UTAMA */}
      <section className="border-y border-neutral-200/80 bg-[#E1F2FA]/75 py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <AnimatedContent
            stagger={0.09}
            distance={28}
            duration={0.65}
            className="grid gap-8 sm:grid-cols-3"
          >
            {HIGHLIGHT_NUMBERS.map((item) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={item.id}
                  className="flex flex-col items-center text-center"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#1786B4] shadow-xs">
                    <IconComponent className="h-6 w-6" />
                  </div>
                  <p className="mt-3 text-2xl font-extrabold text-[#04202E] sm:text-3xl">
                    <CountUp
                      from={item.count.from}
                      to={item.count.to}
                      prefix={item.count.prefix || ""}
                      suffix={item.count.suffix || ""}
                      duration={1.5}
                      easing="easeOut"
                      trigger="view"
                      replayOnHover
                    />
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#04202E]">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-xs text-[#0F5E83]">{item.note}</p>
                </div>
              );
            })}
          </AnimatedContent>
        </div>
      </section>

      {/* 4. ASAL-USUL & SEJARAH PENDIRIAN */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <AnimatedContent
            distance={32}
            duration={0.7}
            className="lg:col-span-7"
          >
            <h2 className="text-2xl font-extrabold tracking-tight text-[#04202E] sm:text-3xl">
              Asal-Usul & Sejarah Pendirian
            </h2>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#2A0800]/85">
              <div>
                <h3 className="font-extrabold text-[#04202E]">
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

              <div>
                <h3 className="font-extrabold text-[#04202E]">
                  Semangat Kebersamaan & Gotong Royong
                </h3>
                <p className="mt-1">
                  Koperasi ini tumbuh melalui partisipasi aktif dan semangat
                  gotong royong antara pendiri, pengurus, dan jamaah dengan
                  mengedepankan tata kelola yang amanah serta saling menguatkan.
                </p>
              </div>

              <div>
                <h3 className="font-extrabold text-[#04202E]">
                  Kemitraan Kantor Usaha
                </h3>
                <p className="mt-1">
                  Seiring berjalannya aktivitas, KJWJA menjalin kerja sama (MoU)
                  pemanfaatan gedung kantor dan pusat usaha bersama dengan tokoh
                  masyarakat setempat (H. M. Said, ST) di Jl. Dongkelan No.{" "}
                  <CountUp
                    from={0}
                    to={351}
                    duration={1.3}
                    trigger="view"
                    className="font-semibold text-[#04202E]"
                  />{" "}
                  sehingga memiliki sekretariat tetap untuk mengelola
                  administrasi dan perdagangan.
                </p>
              </div>
            </div>
          </AnimatedContent>

          <AnimatedContent
            distance={32}
            duration={0.75}
            delay={0.08}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-[#F8FAFC] shadow-xs">
              <img
                src="/dokumentasi/sejarahperintisan.webp"
                alt="Dokumentasi Sejarah dan Perintisan KJWJA"
                loading="lazy"
                className="h-[290px] w-full object-cover sm:h-[320px]"
              />
            </div>
          </AnimatedContent>
        </div>
      </section>

      {/* 5. INISIATOR & PENGGERAK KJWJA */}
      <section
        id="inisiator-nilai"
        className="border-t border-neutral-200 bg-[#F8FAFC] py-12 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#04202E] sm:text-3xl">
              Inisiator & Penggerak KJWJA
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#2A0800]/80">
              Tokoh penggagas utama bersama mitra penyedia pusat usaha dan
              pembina kelembagaan yang menggerakkan KJWJA di Yogyakarta.
            </p>
          </div>

          <AnimatedContent
            stagger={0.1}
            distance={34}
            duration={0.7}
            className="mt-8 grid items-stretch gap-6 lg:grid-cols-12"
          >
            {/* KOLOM KIRI: KHUSUS PENDIRI UTAMA DENGAN SPOTLIGHT CARD */}
            <div className="lg:col-span-5">
              <SpotlightCard
                theme="light"
                spotlightColor="#18181b"
                intensity={0.14}
                spotlightSize={240}
                softness={0.7}
                shape="circle"
                borderGlow={0.6}
                proximity={80}
                smoothing={0.3}
                ambient={false}
                flare={true}
                className="flex h-full flex-col justify-between rounded-[28px] p-6 sm:p-7"
              >
                <div>
                  {/* Baris Atas: Avatar Lingkaran Kiri + Tombol Panah Kanan */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full border border-neutral-200 bg-[#F1F5F9]">
                      <img
                        src={FOUNDER_PROFILE.photoUrl}
                        alt={FOUNDER_PROFILE.photoAlt}
                        loading="lazy"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>

                    <button
                      type="button"
                      aria-label={`Lihat profil lengkap ${FOUNDER_PROFILE.name}`}
                      onClick={() => setSelectedInitiator(FOUNDER_PROFILE)}
                      className="flex h-9 w-9 items-center justify-center rounded-xl border border-neutral-200/80 bg-white text-[#04202E]/70 transition-colors duration-150 hover:bg-[#F1F5F9] hover:text-[#04202E]"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Nama & Peran */}
                  <h3 className="mt-5 text-xl font-extrabold leading-snug tracking-tight text-[#04202E]">
                    {FOUNDER_PROFILE.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#04202E]/65">
                    {FOUNDER_PROFILE.role}
                  </p>

                  {/* Deretan Tag Kategori Berbentuk Pil */}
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

                  {/* Strip 3 Kolom Poin Utama */}
                  <div className="mt-6 grid grid-cols-3 gap-2 text-center">
                    {FOUNDER_PROFILE.metrics.map((metric) => (
                      <div key={metric.label}>
                        <p className="tabular-nums text-sm font-extrabold text-[#04202E]">
                          {metric.value}
                        </p>
                        <p className="mt-0.5 text-xs text-[#04202E]/55">
                          {metric.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Baris Aksi Bawah */}
                <div className="mt-7 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedInitiator(FOUNDER_PROFILE)}
                    className="flex-1 rounded-full bg-[#F1F5F9] px-4 py-3 text-sm font-bold text-[#04202E] transition-colors duration-150 hover:bg-[#E1F2FA]"
                  >
                    Profil & Kiprah Lengkap
                  </button>

                  <a
                    href={founderWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Hubungi Admin terkait ${FOUNDER_PROFILE.name}`}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-white text-[#04202E] transition-colors duration-150 hover:border-[#1786B4] hover:text-[#1786B4]"
                  >
                    <MessageCircle className="h-4 w-4" />
                  </a>
                </div>
              </SpotlightCard>
            </div>

            {/* KOLOM KANAN: TAMPILAN BERBEDA UNTUK MITRA PUSAT USAHA & PEMBINAAN */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-7">
              {/* Kartu 2: Tata Letak Editorial Horizontal untuk Kemitraan Pusat Usaha */}
              <article className="grid overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-xs sm:grid-cols-12">
                <div className="min-h-[200px] overflow-hidden bg-[#F8FAFC] sm:col-span-5">
                  <img
                    src={PARTNER_OFFICE.photoUrl}
                    alt={PARTNER_OFFICE.photoAlt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="flex flex-col justify-between p-6 sm:col-span-7">
                  <div>
                    <p className="text-xs font-bold text-[#1786B4]">
                      {PARTNER_OFFICE.role}
                    </p>
                    <h3 className="mt-1 text-lg font-extrabold text-[#04202E]">
                      {PARTNER_OFFICE.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold text-[#0F5E83]">
                      {PARTNER_OFFICE.affiliation}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#2A0800]/80">
                      Menjalin kerja sama (MoU) pemanfaatan gedung kantor dan
                      pusat usaha bersama di Jl. Dongkelan No.{" "}
                      <CountUp
                        from={0}
                        to={351}
                        duration={1.3}
                        trigger="view"
                        className="font-semibold text-[#04202E]"
                      />{" "}
                      sehingga KJWJA memiliki sekretariat tetap untuk mengelola
                      administrasi dan perdagangan.
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-100 pt-3.5 text-xs">
                    <a
                      href={GOOGLE_MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-semibold text-[#04202E]/75 transition-colors duration-150 hover:text-[#1786B4]"
                    >
                      <MapPin className="h-3.5 w-3.5 text-[#1786B4]" />
                      <span>
                        Jl. Dongkelan No.{" "}
                        <CountUp
                          from={0}
                          to={351}
                          duration={1.3}
                          trigger="view"
                        />
                        , Panggungharjo, Sewon, Bantul
                      </span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setSelectedInitiator(PARTNER_OFFICE)}
                      className="inline-flex items-center gap-1 font-bold text-[#1786B4] transition-colors duration-150 hover:text-[#0F5E83]"
                    >
                      Rincian Kemitraan
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>

              {/* Kartu 3: Tata Letak Showcase Gelap untuk Jejaring Jamaah & Instansi Pembina */}
              <article className="flex flex-col justify-between rounded-3xl bg-[#04202E] p-6 text-white sm:p-7">
                <div className="grid items-center gap-5 sm:grid-cols-12">
                  <div className="sm:col-span-8">
                    <p className="text-xs font-bold text-[#4FB3DA]">
                      {INSTITUTIONAL_NETWORK.role}
                    </p>
                    <h3 className="mt-1 text-lg font-extrabold text-white">
                      {INSTITUTIONAL_NETWORK.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                      {INSTITUTIONAL_NETWORK.description}
                    </p>
                  </div>

                  <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/[0.05] sm:col-span-4">
                    <img
                      src={INSTITUTIONAL_NETWORK.photoUrl}
                      alt={INSTITUTIONAL_NETWORK.photoAlt}
                      loading="lazy"
                      className="h-36 w-full object-cover sm:h-40"
                    />
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/12 pt-4 text-xs">
                  <span className="font-medium text-white/75">
                    {INSTITUTIONAL_NETWORK.affiliation}
                  </span>

                  <button
                    type="button"
                    onClick={() => setSelectedInitiator(INSTITUTIONAL_NETWORK)}
                    className="inline-flex items-center gap-1.5 font-bold text-[#4FB3DA] transition-colors duration-150 hover:text-white"
                  >
                    Lihat Lingkup Pembinaan
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            </div>
          </AnimatedContent>

          {/* 6. CIRI KHAS KJWJA (3 KOLOM SIMETRIS) */}
          <div className="mt-16 border-t border-neutral-200 pt-14">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-2xl font-extrabold tracking-tight text-[#04202E] sm:text-3xl">
                Ciri Khas KJWJA
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#2A0800]/80">
                Perpaduan nilai spiritual dan ekonomi kerakyatan yang membedakan
                KJWJA dari koperasi maupun biro perjalanan umum lainnya di
                Yogyakarta.
              </p>
            </div>

            <AnimatedContent
              stagger={0.09}
              distance={32}
              duration={0.68}
              className="mt-10 grid gap-8 md:grid-cols-3"
            >
              {CORE_CHARACTERISTICS.map((item) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={item.id}
                    className="flex flex-col items-center rounded-2xl border border-neutral-200 bg-white p-6 text-center shadow-xs"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E1F2FA] text-[#1786B4]">
                      <IconComponent className="h-7 w-7" />
                    </div>
                    <h3 className="mt-4 text-base font-extrabold leading-snug text-[#04202E]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#2A0800]/80">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </AnimatedContent>
          </div>
        </div>
      </section>

      {/* 7. KEGIATAN & UNIT USAHA LENGKAP (4 PILAR UTAMA) */}
      <section
        id="unit-usaha-prestasi"
        className="mx-auto max-w-6xl scroll-mt-20 px-4 py-12 sm:px-6 sm:py-16"
      >
        <div className="max-w-2xl">
          <h2 className="text-2xl font-extrabold tracking-tight text-[#04202E] sm:text-3xl">
            Kegiatan & Unit Usaha Lengkap
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#2A0800]/80">
            Aktivitas KJWJA terbagi menjadi empat pilar utama yang saling
            menopang antara layanan usaha dan pemberdayaan umat.
          </p>
        </div>

        <AnimatedContent
          stagger={0.08}
          distance={34}
          duration={0.7}
          className="mt-8 grid gap-6 md:grid-cols-2"
        >
          {BUSINESS_PILLARS.map((pillar) => {
            const IconComponent = pillar.icon;
            return (
              <article
                key={pillar.id}
                className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs"
              >
                <div>
                  <div className="h-44 w-full overflow-hidden rounded-xl border border-neutral-200 bg-[#F8FAFC] sm:h-48">
                    <img
                      src={pillar.photoUrl}
                      alt={pillar.photoAlt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="mt-5 flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E1F2FA] text-[#0F5E83]">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-extrabold text-[#04202E]">
                      {pillar.title}
                    </h3>
                  </div>

                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#2A0800]/85">
                    {pillar.items.map((entry) => (
                      <li
                        key={entry.subtitle}
                        className="border-l-2 border-[#1786B4]/45 pl-3.5"
                      >
                        <span className="block font-bold text-[#04202E]">
                          {entry.subtitle}
                        </span>
                        <span className="mt-0.5 block text-[#2A0800]/80">
                          {entry.detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </AnimatedContent>

        {/* 8. PRESTASI & PENCAPAIAN YANG DIBANGGAKAN */}
        <div className="mt-16 rounded-3xl bg-[#04202E] p-6 text-white sm:p-10">
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1786B4] text-white">
                <Award className="h-6 w-6" />
              </div>
              <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                Prestasi & Pencapaian yang Dibanggakan
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/80">
                Sebagai koperasi rintisan tingkat akar rumput, KJWJA terus
                bertumbuh melalui kemandirian usaha dan kepedulian sosial warga.
              </p>

              <div className="mt-6 overflow-hidden rounded-2xl border border-white/15 bg-white/[0.05]">
                <img
                  src="/dokumentasi/penyaluranberasbulanan.webp"
                  alt="Dokumentasi Penyaluran Beras Bulanan KJWJA"
                  loading="lazy"
                  className="h-48 w-full object-cover sm:h-52"
                />
              </div>
            </div>

            <AnimatedContent
              stagger={0.08}
              distance={28}
              duration={0.65}
              className="grid gap-4 sm:grid-cols-2 lg:col-span-7"
            >
              {ACHIEVEMENTS.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-white/12 bg-white/[0.06] p-5"
                >
                  <h3 className="text-base font-extrabold leading-snug text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/80">
                    {item.description}
                  </p>
                </div>
              ))}
            </AnimatedContent>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/12 pt-6 sm:flex-row sm:items-center">
            <p className="text-sm text-white/85">
              Ingin bersinergi, menjadi anggota, atau berkonsultasi mengenai
              layanan dan produk KJWJA?
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-4 py-2.5 text-xs font-semibold text-white transition-colors duration-150 hover:bg-white/10 sm:text-sm"
              >
                <Instagram className="h-4 w-4" />
                Instagram KJWJA
              </a>
              <a
                href={adminWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#1786B4] px-5 py-2.5 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#0F5E83] sm:text-sm"
              >
                <MessageCircle className="h-4 w-4" />
                Hubungi Admin via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* MODAL DETAIL INISIATOR & PENGGERAK */}
      {selectedInitiator && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="initiator-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#04202E]/60 p-4"
          onClick={() => setSelectedInitiator(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-neutral-200 pb-4">
              <div className="flex items-center gap-3.5">
                {selectedInitiator.photoUrl ? (
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border border-neutral-200 bg-[#F1F5F9]">
                    <img
                      src={selectedInitiator.photoUrl}
                      alt={selectedInitiator.photoAlt || selectedInitiator.name}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                ) : (
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-[#F1F5F9]">
                    {React.createElement(selectedInitiator.icon, {
                      className: "h-6 w-6 text-[#1786B4]",
                    })}
                  </div>
                )}
                <div>
                  <h3
                    id="initiator-modal-title"
                    className="text-lg font-extrabold text-[#04202E]"
                  >
                    {selectedInitiator.fullTitle || selectedInitiator.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#1786B4]">
                    {selectedInitiator.role}
                  </p>
                </div>
              </div>

              <button
                type="button"
                aria-label="Tutup detail tokoh"
                onClick={() => setSelectedInitiator(null)}
                className="rounded-xl border border-neutral-200 p-2 text-[#04202E] transition-colors duration-150 hover:bg-[#F8FAFC]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {selectedInitiator.isFounder ? (
              <div className="mt-5 space-y-6 text-sm">
                <p className="leading-relaxed text-[#2A0800]/85">
                  {selectedInitiator.description}
                </p>

                {/* 1. Data Diri & Latar Belakang Pendidikan */}
                <div className="rounded-2xl border border-neutral-200 bg-[#F8FAFC] p-4 sm:p-5">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="h-4 w-4 text-[#1786B4]" />
                    <h4 className="text-sm font-extrabold text-[#04202E]">
                      1. Data Diri & Latar Belakang Pendidikan
                    </h4>
                  </div>

                  <dl className="mt-3 space-y-2.5 text-sm">
                    <div className="grid gap-1 sm:grid-cols-12">
                      <dt className="font-bold text-[#04202E] sm:col-span-4">
                        Nama & Gelar
                      </dt>
                      <dd className="text-[#2A0800]/85 sm:col-span-8">
                        {selectedInitiator.fullTitle}
                      </dd>
                    </div>
                    <div className="grid gap-1 border-t border-neutral-200/70 pt-2 sm:grid-cols-12">
                      <dt className="font-bold text-[#04202E] sm:col-span-4">
                        Domisili
                      </dt>
                      <dd className="text-[#2A0800]/85 sm:col-span-8">
                        {selectedInitiator.domicile}
                      </dd>
                    </div>
                    {selectedInitiator.education.map((edu) => (
                      <div
                        key={edu.level}
                        className="grid gap-1 border-t border-neutral-200/70 pt-2 sm:grid-cols-12"
                      >
                        <dt className="font-bold text-[#04202E] sm:col-span-4">
                          {edu.level}
                        </dt>
                        <dd className="text-[#2A0800]/85 sm:col-span-8">
                          {edu.institution}
                        </dd>
                      </div>
                    ))}
                    <div className="grid gap-1 border-t border-neutral-200/70 pt-2 sm:grid-cols-12">
                      <dt className="font-bold text-[#04202E] sm:col-span-4">
                        Instagram Pribadi
                      </dt>
                      <dd className="space-y-1.5 sm:col-span-8">
                        {selectedInitiator.socialAccounts.map((acc) => (
                          <div key={acc.handle}>
                            <a
                              href={acc.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-bold text-[#1786B4] transition-colors duration-150 hover:text-[#0F5E83]"
                            >
                              <Instagram className="h-3.5 w-3.5" />
                              {acc.handle}
                              <ExternalLink className="h-3 w-3" />
                            </a>
                            <span className="block text-xs text-[#2A0800]/75">
                              {acc.note}
                            </span>
                          </div>
                        ))}
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* 2. Perjalanan Karier & Jabatan Organisasi */}
                <div>
                  <div className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4 text-[#1786B4]" />
                    <h4 className="text-sm font-extrabold text-[#04202E]">
                      2. Perjalanan Karier & Jabatan Organisasi
                    </h4>
                  </div>

                  <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#2A0800]/85">
                    {selectedInitiator.careerAndRoles.map((roleItem) => (
                      <li
                        key={roleItem}
                        className="border-l-2 border-[#1786B4]/50 pl-3.5"
                      >
                        {roleItem}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 3. Hal-Hal Penting & Kiprah yang Dilakukan */}
                <div>
                  <div className="flex items-center gap-2">
                    <HeartHandshake className="h-4 w-4 text-[#1786B4]" />
                    <h4 className="text-sm font-extrabold text-[#04202E]">
                      3. Program Nyata & Kiprah Utama
                    </h4>
                  </div>

                  <div className="mt-3 space-y-3">
                    {selectedInitiator.keyContributions.map((item) => (
                      <div
                        key={item.title}
                        className="rounded-xl border border-neutral-200 p-3.5"
                      >
                        <p className="font-bold text-[#04202E]">{item.title}</p>
                        <p className="mt-1 text-sm leading-relaxed text-[#2A0800]/80">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-5 space-y-4 text-sm">
                <div className="rounded-xl bg-[#F8FAFC] p-3.5">
                  <span className="block text-xs font-bold text-[#04202E]/60">
                    Afiliasi & Kedudukan
                  </span>
                  <span className="mt-0.5 block font-semibold text-[#04202E]">
                    {selectedInitiator.affiliation}
                  </span>
                </div>

                <p className="leading-relaxed text-[#2A0800]/85">
                  {selectedInitiator.description}
                </p>

                <div className="grid grid-cols-3 gap-2 rounded-2xl border border-neutral-200 p-3.5 text-center">
                  {selectedInitiator.metrics.map((metric) => (
                    <div key={metric.label}>
                      <p className="tabular-nums text-sm font-extrabold text-[#04202E]">
                        {metric.count ? (
                          <CountUp
                            from={metric.count.from}
                            to={metric.count.to}
                            prefix={metric.count.prefix || ""}
                            suffix={metric.count.suffix || ""}
                            duration={1.1}
                            trigger="load"
                          />
                        ) : (
                          metric.value
                        )}
                      </p>
                      <p className="mt-0.5 text-xs text-[#04202E]/60">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6 flex flex-col gap-2.5 border-t border-neutral-200 pt-4 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setSelectedInitiator(null)}
                className="rounded-full border border-neutral-300 px-5 py-2.5 text-xs font-bold text-[#04202E] transition-colors duration-150 hover:bg-[#F8FAFC]"
              >
                Tutup
              </button>
              <a
                href={buildWhatsAppUrl(
                  `Halo Admin KJWJA, saya ingin berkonsultasi terkait profil & peran ${selectedInitiator.name}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1786B4] px-5 py-2.5 text-xs font-bold text-white transition-colors duration-150 hover:bg-[#0F5E83]"
              >
                <MessageCircle className="h-4 w-4" />
                Hubungi Admin
              </a>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}