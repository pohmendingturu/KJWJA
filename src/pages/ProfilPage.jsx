import React, { useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Building2,
  CalendarDays,
  Car,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Copy,
  CreditCard,
  ExternalLink,
  FileText,
  GraduationCap,
  HandHeart,
  HeartHandshake,
  History,
  Instagram,
  Landmark,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Scale,
  ShieldCheck,
  ShoppingBag,
  Upload,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import { buildWhatsAppUrl } from "../data/kjwjaData";
import { submitMemberRegistration, uploadKtpImage } from "../lib/kjwjaApi";
import AnimatedContent from "../components/AnimatedContent";
import Carousel from "../components/Carousel";
import CountUp from "../components/CountUp";
import ShinyText from "../components/ShinyText";
import SpotlightCard from "../components/SpotlightCard";

const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Jl.+Dongkelan+No.+351,+Krapyak+Kulon,+Panggungharjo,+Sewon,+Bantul,+Daerah+Istimewa+Yogyakarta";

const GOOGLE_MAPS_EMBED_URL =
  "https://maps.google.com/maps?q=Jl.+Dongkelan+No.+351,+Krapyak+Kulon,+Panggungharjo,+Sewon,+Bantul,+Daerah+Istimewa+Yogyakarta&t=&z=16&ie=UTF8&iwloc=&output=embed";

const INSTAGRAM_URL =
  "https://www.instagram.com/koperasijasawisatajogjaamanah/";

const HERO_PHOTO_SRC = "/dokumentasi/herotentangkami.webp";
const ACHIEVEMENT_PHOTO_SRC = "/dokumentasi/penyaluranberasbulanan.webp";

const BANK_ACCOUNT_NUMBER = "0245-01-002175-56-2";
const BANK_ACCOUNT_NAME = "Koperasi Jasa Wisata Jogja Amanah";
const BANK_BRANCH = "BRI BritAma Bisnis — Cabang Yogya Katamso";

const MANDATORY_PLANS = {
  bulanan: 25000,
  tahunan: 300000,
};

const SECTION_TABS = [
  { id: "informasi-umum", label: "Informasi Umum" },
  { id: "syarat-anggota", label: "Syarat Anggota" },
  { id: "sejarah-perjalanan", label: "Perjalanan Sejarah" },
  { id: "inisiator-nilai", label: "Inisiator & Ciri Khas" },
  { id: "unit-usaha-prestasi", label: "Unit Usaha & Pencapaian" },
];

const MEMBERSHIP_REQUIREMENTS = [
  {
    id: "req-1",
    step: "1",
    title: "Mengisi Formulir Pendaftaran Anggota",
    detail:
      "Lengkapi data diri pendaftaran anggota melalui WhatsApp Admin atau langsung di kantor KJWJA.",
  },
  {
    id: "req-2",
    step: "2",
    title: "Simpanan Pokok Rp 100.000,-",
    detail: "Dibayarkan satu kali selama menjadi anggota KJWJA.",
  },
  {
    id: "req-3",
    step: "3",
    title: "Simpanan Wajib Rp 25.000,- / bulan",
    detail:
      "Dapat dibayarkan langsung selama setahun di awal yaitu Rp 300.000,-.",
  },
  {
    id: "req-4",
    step: "4",
    title: "Simpanan Sukarela / Tabungan",
    detail: "Bersifat sukarela dan dapat diambil sesuai kebutuhan anggota.",
  },
];

const MEMBERSHIP_BENEFITS = [
  "Kebersamaan dan Kekeluargaan",
  "Peluang Usaha dan Penghasilan",
  "Amanah, Transparan dan Profesional",
  "Manfaat Ekonomi untuk Anggota",
  "Berperan Aktif untuk Kesejahteraan Bersama",
];

const HIGHLIGHT_NUMBERS = [
  {
    id: "stat-anggota",
    icon: Users,
    value: "24 Anggota",
    count: { from: 0, to: 24, suffix: " Anggota" },
    label: "Anggota Terdaftar",
    note: "Penggerak & jamaah aktif KJWJA DIY",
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

const HISTORY_TIMELINE = [
  {
    id: "tl-2022",
    period: "September – November 2022",
    title: "Lahirnya Gagasan & Koordinasi Awal",
    description:
      "Pertemuan koordinasi pembentukan koperasi kawasan wisata religi digelar di Aula Sri Tanjung Lantai 2 Kemantren Mantrijeron (30 September, 4 November, dan 18 November 2022), dilanjutkan survei lokasi sekretariat di Jl. Dongkelan No. 351 pada 25 November 2022.",
    image: "/dokumentasi/sejarahperintisan.webp",
  },
  {
    id: "tl-2023-jan",
    period: "19 Januari 2023",
    title: "Pendirian Resmi KJWJA DIY",
    description:
      "KJWJA resmi berdiri di Aula Sri Tanjung Kemantren Mantrijeron dengan kelengkapan legalitas Akta Notaris No. 06 tanggal 19 Januari 2023, NIK Koperasi: 3402140050060, dan NPWP: 62.826.093.7-543.000.",
    image: "/dokumentasi/pembinaankemenag.webp",
  },
  {
    id: "tl-2023-mei",
    period: "Mei – Juni 2023",
    title: "Penguatan Digitalisasi & Pembinaan Dinas",
    description:
      "Pengurus mengikuti rangkaian Diklat Digitalisasi Usaha dan Pelayanan Digital Koperasi bersama Dinas Koperasi dan UMKM DIY di Hotel Grand Kangen Yogyakarta serta pendampingan tindak lanjut di sekretariat Jl. Dongkelan No. 351.",
    image: "/dokumentasi/sekolahbisnis.webp",
  },
  {
    id: "tl-2024-jan",
    period: "November 2023 – Januari 2024",
    title: "Realisasi Usaha & RAT Ke-1",
    description:
      "Memulai realisasi unit perdagangan beras dan produksi kaos (konveksi), lalu menyelenggarakan Rapat Anggota Tahunan (RAT) ke-1 pada 19 Januari 2024 sebagai bentuk transparansi tutup buku tahun pertama.",
    image: "/dokumentasi/sembako.webp",
  },
  {
    id: "tl-2024-sep",
    period: "September – November 2024",
    title: "Kemitraan Sekretariat & Ekspansi Layanan",
    description:
      "Penandatanganan nota kesepahaman (MoU) pemanfaatan gedung kantor dan pusat usaha bersama dengan H. M. Said, ST di Jl. Dongkelan No. 351 pada 25 September 2024, dilanjutkan pertemuan koordinasi 8 November 2024 terkait penyewaan angkringan, labelisasi produk UMKM DIY, dan layanan jasa STNK & BPKB.",
    image: "/dokumentasi/imagebangunan.webp",
  },
  {
    id: "tl-2025",
    period: "2025 – Sekarang",
    title: "Penguatan Kelembagaan & Pengembangan Usaha",
    description:
      "Terus berkembang dengan 24 anggota terdaftar, pengawasan tata kelola kelembagaan, serta pengembangan berbagai unit layanan mulai dari paket haji/umrah, usaha warung & angkringan, produk sembako/herbal, jasa administrasi kendaraan, hingga persiapan suplai beras untuk program Makanan Bergizi Siswa.",
    image: "/dokumentasi/penyaluranberasbulanan.webp",
  },
];

const LEGALITY_INFO = [
  { label: "Akta Notaris", value: "No. 06 (19 Januari 2023)" },
  { label: "NIK Koperasi", value: "3402140050060" },
  { label: "NPWP", value: "62.826.093.7-543.000" },
  { label: "NIB", value: "1402230056979" },
  { label: "Kemenkumham", value: "AHU-0000408.AH.01.29.TAHUN 2023" },
  { label: "Ketua", value: "H. Nunuk Rijojo Adi, M.Ag." },
  { label: "Sekretaris", value: "Said Muhammad, S.T." },
  { label: "Pengawas", value: "Drs. H. Rohmat, MM.Akt." },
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
        "Menggerakkan jamaah untuk membangun koperasi mandiri hingga mampu menjalankan unit wisata religi, perdagangan sembako/beras bulanan, serta kerja sama kantor usaha bersama di Sewon, Bantul.",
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
    photoAlt:
      "Dokumentasi Sekolah Bisnis Perkoperasian dan kegiatan sosial KJWJA",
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
    title: "Bertahan dan Tumbuh dari Swadaya Mandiri",
    description:
      "Mampu membangun unit usaha riil (wisata, sembako, konveksi, jasa dokumen) dari swadaya anggota tanpa bergantung pada pinjaman besar.",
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
    title: "Ekspansi Menuju Simpan Pinjam & Suplai Pangan",
    description:
      "Setelah sukses menjalankan sektor jasa wisata dan perdagangan riil, KJWJA menyiapkan langkah pengembangan layanan unit Simpan Pinjam serta persiapan suplai beras untuk program Makanan Bergizi Siswa.",
  },
];

function formatRupiah(amount) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);
}

export default function ProfilPage() {
  const [activeTab, setActiveTab] = useState("informasi-umum");
  const [selectedInitiator, setSelectedInitiator] = useState(null);
  const [activeTimelineIndex, setActiveTimelineIndex] = useState(0);
  const [copiedAccount, setCopiedAccount] = useState(false);

  // State modal formulir pendaftaran anggota
  const [registerModalOpen, setRegisterModalOpen] = useState(false);
  const [regForm, setRegForm] = useState({
    full_name: "",
    whatsapp: "",
    nik: "",
    address: "",
    mandatory_plan: "bulanan",
    voluntary_amount: "",
    notes: "",
  });
  const [ktpFile, setKtpFile] = useState(null);
  const [submittingReg, setSubmittingReg] = useState(false);
  const [regError, setRegError] = useState("");
  const [regSuccessData, setRegSuccessData] = useState(null);

  const mandatoryAmount =
    MANDATORY_PLANS[regForm.mandatory_plan] || MANDATORY_PLANS.bulanan;
  const voluntaryAmountNum =
    Number.parseInt(
      String(regForm.voluntary_amount || "").replace(/[^\d]/g, ""),
      10
    ) || 0;
  const totalTransferAmount = mandatoryAmount + voluntaryAmountNum;

  useEffect(() => {
    if (!selectedInitiator && !registerModalOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        if (registerModalOpen && !submittingReg) {
          setRegisterModalOpen(false);
          setRegError("");
        } else if (selectedInitiator) {
          setSelectedInitiator(null);
        }
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedInitiator, registerModalOpen, submittingReg]);

  const adminWaUrl = buildWhatsAppUrl(
    "Halo Admin KJWJA Koperasi Indonesia, saya ingin mengetahui informasi lebih lanjut mengenai profil, layanan, atau keanggotaan KJWJA."
  );

  const registerWaUrl = buildWhatsAppUrl(
    "Halo Admin KJWJA Koperasi Indonesia, saya ingin mendaftar menjadi anggota KJWJA dan mengonfirmasi pembayaran simpanan."
  );

  const founderWaUrl = buildWhatsAppUrl(
    `Halo Admin KJWJA, saya ingin menanyakan informasi terkait ${FOUNDER_PROFILE.name} (${FOUNDER_PROFILE.role}).`
  );

  const handleCopyAccount = async () => {
    try {
      await navigator.clipboard.writeText(BANK_ACCOUNT_NUMBER);
      setCopiedAccount(true);
      setTimeout(() => setCopiedAccount(false), 2000);
    } catch {
      setCopiedAccount(false);
    }
  };

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    const target = document.getElementById(tabId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleOpenRegisterModal = () => {
    setRegError("");
    setRegSuccessData(null);
    setRegisterModalOpen(true);
  };

  const handleCloseRegisterModal = () => {
    if (submittingReg) return;
    setRegisterModalOpen(false);
    setRegError("");
  };

  const handleRegSubmit = async (e) => {
    e.preventDefault();
    setRegError("");

    if (
      !regForm.full_name.trim() ||
      !regForm.whatsapp.trim() ||
      !regForm.nik.trim() ||
      !regForm.address.trim()
    ) {
      setRegError(
        "Mohon lengkapi nama lengkap, no. WhatsApp, NIK, dan alamat."
      );
      return;
    }
    if (!ktpFile) {
      setRegError("Foto KTP wajib diunggah.");
      return;
    }

    setSubmittingReg(true);
    try {
      const ktpPath = await uploadKtpImage(ktpFile);
      await submitMemberRegistration({
        full_name: regForm.full_name.trim(),
        whatsapp: regForm.whatsapp.trim(),
        nik: regForm.nik.trim(),
        address: regForm.address.trim(),
        ktp_path: ktpPath,
        mandatory_plan: regForm.mandatory_plan,
        mandatory_amount: mandatoryAmount,
        voluntary_amount: voluntaryAmountNum,
        total_amount: totalTransferAmount,
        notes: regForm.notes.trim(),
      });

      const planLabel =
        regForm.mandatory_plan === "tahunan"
          ? "Tahunan (Rp 300.000)"
          : "Bulanan (Rp 25.000)";

      const waMessage = [
        "Assalamu'alaikum / Halo Admin KJWJA,",
        "Saya telah mengisi Formulir Pendaftaran Anggota melalui website.",
        "",
        `Nama Lengkap: ${regForm.full_name.trim()}`,
        `No. WhatsApp: ${regForm.whatsapp.trim()}`,
        `Simpanan Wajib: ${planLabel}`,
        `Simpanan Sukarela: ${formatRupiah(voluntaryAmountNum)}`,
        `Total Transfer: ${formatRupiah(totalTransferAmount)}`,
        "",
        "Foto KTP sudah saya unggah melalui website.",
        "Berikut saya lampirkan bukti transfer pendaftaran. Terima kasih.",
      ].join("\n");

      setRegSuccessData({
        fullName: regForm.full_name.trim(),
        totalAmount: totalTransferAmount,
        waUrl: buildWhatsAppUrl(waMessage),
      });

      setRegForm({
        full_name: "",
        whatsapp: "",
        nik: "",
        address: "",
        mandatory_plan: "bulanan",
        voluntary_amount: "",
        notes: "",
      });
      setKtpFile(null);
    } catch (err) {
      setRegError(
        err?.message || "Gagal menyimpan pendaftaran. Silakan coba lagi."
      );
    } finally {
      setSubmittingReg(false);
    }
  };

  const timelineCarouselItems = HISTORY_TIMELINE.map((item) => (
    <article
      key={item.id}
      className="flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-xs"
    >
      <div className="relative h-44 w-full shrink-0 overflow-hidden border-b border-neutral-200 bg-[#04202E]">
        <img
          src={item.image}
          alt={item.title}
          draggable={false}
          className="h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04202E]/80 via-[#04202E]/20 to-transparent"
        />
        <span className="absolute bottom-3 left-4 inline-flex items-center gap-1.5 rounded-full bg-[#1786B4] px-3 py-1 text-xs font-bold text-white shadow-xs">
          <History className="h-3.5 w-3.5" />
          {item.period}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-base font-extrabold leading-snug text-[#04202E]">
          {item.title}
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-[#2A0800]/80 sm:text-sm">
          {item.description}
        </p>
      </div>
    </article>
  ));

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
              Mengenal lebih dekat Koperasi Jasa Wisata Jogja Amanah (KJWJA) —
              gerakan ekonomi umat berbasis komunitas di Yogyakarta.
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

      {/* 3. SEKILAS TENTANG KJWJA, BADAN HUKUM, LEGALITAS & LOKASI GOOGLE MAPS */}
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

          {/* Kolom Kanan: Ringkasan, Status Badan Hukum & Legalitas Resmi */}
          <div className="lg:col-span-6">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#04202E] sm:text-3xl">
              Sekilas Tentang <span className="text-[#1786B4]">KJWJA</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#2A0800]/85">
              <strong>KJWJA</strong> adalah{" "}
              <strong>Koperasi Jasa Wisata Jogja Amanah</strong>, sebuah
              koperasi berbasis komunitas di Yogyakarta yang lahir dari
              inisiatif penyuluh agama bersama jamaah untuk mewujudkan
              kemandirian ekonomi umat sekaligus membangun visi{" "}
              <strong>Lumbung Mataram</strong> di zona kawasan wisata religi
              Krapyak, Dukuh, Winongo, Dongkelan, dan Kauman.
            </p>

            {/* Kartu SpotlightCard untuk Badan Hukum, Legalitas & Kontak Resmi */}
            <SpotlightCard
              theme="light"
              spotlightColor="#1786B4"
              intensity={0.12}
              spotlightSize={240}
              softness={0.75}
              borderGlow={0.5}
              proximity={70}
              className="mt-5 border border-neutral-200 bg-[#F8FAFC] p-5 sm:p-6"
            >
              {/* Sorotan Utama: Badan Hukum */}
              <div className="mb-4 flex items-start gap-3.5 rounded-2xl border border-[#1786B4]/30 bg-[#E1F2FA]/70 p-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1786B4] text-white shadow-xs">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="block text-[11px] font-extrabold uppercase tracking-wider text-[#0F5E83]">
                    Status Badan Hukum
                  </span>
                  <p className="mt-0.5 text-sm font-extrabold leading-snug text-[#04202E]">
                    Berbadan Hukum Koperasi Jasa
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#04202E]/80">
                    Akta Notaris No. 06 tanggal 19 Januari 2023 &middot; NIK
                    Koperasi: 3402140050060
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wide text-[#04202E]">
                <FileText className="h-4 w-4 text-[#1786B4]" />
                Legalitas Resmi &amp; Susunan Inti
              </div>

              <div className="mt-3.5 grid gap-2.5 text-xs sm:grid-cols-2 sm:text-sm">
                {LEGALITY_INFO.map((info) => (
                  <div key={info.label}>
                    <span className="block text-[11px] font-semibold uppercase tracking-wide text-[#04202E]/60">
                      {info.label}
                    </span>
                    <span className="font-bold text-[#04202E]">
                      {info.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-neutral-200/80 pt-3.5 text-xs text-[#2A0800]/80">
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5 text-[#1786B4]" />
                  0815-7808-6088 / 0853-2716-1579
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5 text-[#1786B4]" />
                  koperasijwja@gmail.com
                </span>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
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
            </SpotlightCard>
          </div>
        </AnimatedContent>
      </section>

      {/* 3B. PERSYARATAN MENJADI ANGGOTA KJWJA */}
      <section
        id="syarat-anggota"
        className="scroll-mt-28 border-t border-neutral-200 bg-[#F8FAFC] py-10 sm:py-12"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#04202E] sm:text-3xl">
              Persyaratan Menjadi{" "}
              <span className="text-[#1786B4]">Anggota KJWJA</span>
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#2A0800]/75 sm:text-sm">
              Mari bergabung bersama Koperasi Jasa Wisata Jogja Amanah untuk
              tumbuh dan berkembang bersama — Dari Kita Untuk Kita.
            </p>
          </div>

          <AnimatedContent
            stagger={0.08}
            distance={28}
            duration={0.62}
            className="mt-7 grid gap-6 lg:grid-cols-12 lg:items-start"
          >
            {/* Kolom Kiri: Langkah Persyaratan & Manfaat */}
            <div className="space-y-6 lg:col-span-7">
              <div className="space-y-3">
                {MEMBERSHIP_REQUIREMENTS.map((req) => (
                  <article
                    key={req.id}
                    className="flex items-start gap-3.5 rounded-2xl border border-neutral-200 bg-white p-4 shadow-2xs sm:p-5"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1786B4] text-sm font-extrabold text-white">
                      {req.step}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-extrabold text-[#04202E] sm:text-base">
                        {req.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#2A0800]/80 sm:text-sm">
                        {req.detail}
                      </p>
                    </div>
                  </article>
                ))}
              </div>

              <div className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6">
                <h3 className="text-sm font-extrabold text-[#04202E] sm:text-base">
                  Manfaat Bergabung Bersama Kami
                </h3>
                <ul className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
                  {MEMBERSHIP_BENEFITS.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2 text-xs font-medium text-[#04202E]/85 sm:text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1786B4]" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Kolom Kanan: Pembayaran, Formulir Online, Konfirmasi, Kegiatan Rutin & Jam Kantor */}
            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-2xl border border-[#1786B4]/30 bg-white p-5 shadow-xs sm:p-6">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wide text-[#0F5E83]">
                  <CreditCard className="h-4 w-4 text-[#1786B4]" />
                  Rekening Resmi Pendaftaran
                </div>
                <p className="mt-2 text-xs font-semibold text-[#2A0800]/75">
                  {BANK_BRANCH}
                </p>
                <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 py-3">
                  <div className="min-w-0">
                    <p className="tabular-nums text-base font-extrabold tracking-tight text-[#04202E] sm:text-lg">
                      {BANK_ACCOUNT_NUMBER}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-[#04202E]/70">
                      a.n. {BANK_ACCOUNT_NAME}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyAccount}
                    aria-label="Salin nomor rekening"
                    className="interactive-btn inline-flex shrink-0 items-center gap-1 rounded-lg border border-neutral-300 bg-white px-2.5 py-1.5 text-xs font-bold text-[#04202E] hover:border-[#1786B4] hover:text-[#1786B4]"
                  >
                    {copiedAccount ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#1786B4]" />
                        <span>Disalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#1786B4]" />
                        <span>Salin</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#2A0800]/75">
                  Silakan isi formulir pendaftaran terlebih dahulu. Setelah
                  tersimpan, lanjutkan konfirmasi ke WhatsApp Admin sambil
                  melampirkan bukti transfer.
                </p>

                <button
                  type="button"
                  onClick={handleOpenRegisterModal}
                  className="interactive-btn mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1786B4] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#0F5E83] sm:rounded-lg sm:text-sm"
                >
                  <FileText className="h-4 w-4" />
                  Isi Formulir Pendaftaran
                </button>

                <a
                  href={registerWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="interactive-btn mt-2.5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-neutral-300 bg-white px-4 py-2.5 text-xs font-semibold text-[#04202E] hover:border-[#1786B4] hover:text-[#1786B4] sm:rounded-lg sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4" />
                  Daftar &amp; Konfirmasi via WA (0815-7808-6088)
                </a>
              </div>

              <div className="rounded-2xl bg-[#04202E] p-5 text-white sm:p-6">
                <div className="flex items-start gap-3">
                  <CalendarDays className="mt-0.5 h-5 w-5 shrink-0 text-[#4FB3DA]" />
                  <div>
                    <h3 className="text-sm font-extrabold">
                      Kegiatan Rutin Anggota
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-white/80">
                      Pembinaan &amp; diskusi setiap sebulan sekali pada Malam
                      Ahad terakhir tiap bulan pukul 19.15 s/d 21.00 WIB di
                      Kantor KJWJA Indonesia.
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-start gap-3 border-t border-white/15 pt-4">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#4FB3DA]" />
                  <div>
                    <h3 className="text-sm font-extrabold">Jam Kantor</h3>
                    <p className="mt-1 text-xs leading-relaxed text-white/80">
                      Sabtu &amp; Ahad, pukul 09.00 s.d. 14.00 WIB
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedContent>
        </div>
      </section>

      {/* 4. STRIP SOROTAN ANGKA UTAMA */}
      <section className="border-y border-neutral-200 bg-white py-8 sm:py-10">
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

      {/* 5. ASAL-USUL & PERJALANAN SEJARAH KJWJA (DENGAN CAROUSEL & SHINYTEXT) */}
      <section
        id="sejarah-perjalanan"
        className="mx-auto max-w-6xl scroll-mt-28 px-4 py-10 sm:px-6 sm:py-12"
      >
        <AnimatedContent
          stagger={0.09}
          distance={32}
          duration={0.65}
          className="grid gap-8 lg:grid-cols-12 lg:items-center"
        >
          {/* Narasi Asal-Usul */}
          <div className="space-y-4 lg:col-span-6">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#04202E] sm:text-3xl">
              Asal-Usul &amp;{" "}
              <ShinyText
                text="Perjalanan Sejarah"
                color="#1786B4"
                shineColor="#7DD3FC"
                speed={3.2}
                delay={1.5}
              />
            </h2>

            <p className="text-sm leading-relaxed text-[#2A0800]/85">
              Gagasan pendirian{" "}
              <strong>
                Koperasi Jasa Wisata Jogja Amanah (KJWJA) DI. Yogyakarta
              </strong>{" "}
              bermula dari kepedulian{" "}
              <strong>Komunitas Peduli Wisata Religi (KDWDK) DIY</strong> dalam
              mengembangkan kawasan wisata religi di sekitar Masjid Pathok
              Negoro Dongkelan serta maqbarah para ulama dan tokoh besar di
              wilayah Yogyakarta dan Bantul.
            </p>
            <p className="text-sm leading-relaxed text-[#2A0800]/85">
              Gagasan tersebut disambut baik dalam koordinasi bersama
              Kemantren Mantrijeron Kota Yogyakarta pada akhir tahun 2022,
              kemudian secara resmi berbadan hukum dan berdiri pada{" "}
              <strong>19 Januari 2023</strong> melalui{" "}
              <strong>Akta Notaris No. 06</strong>. Berlandaskan semangat gotong
              royong jamaah, KJWJA hadir untuk mewujudkan kemandirian ekonomi
              umat sekaligus membangun visi <strong>Lumbung Mataram</strong>.
            </p>

            {/* Navigasi cepat tonggak tahun */}
            <div className="pt-2">
              <p className="text-xs font-bold uppercase tracking-wide text-[#04202E]/60">
                Pilih Tonggak Waktu:
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {HISTORY_TIMELINE.map((item, idx) => {
                  const isActive = idx === activeTimelineIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveTimelineIndex(idx)}
                      className={`interactive-btn rounded-full px-3 py-1 text-xs font-bold ${
                        isActive
                          ? "bg-[#04202E] text-white"
                          : "border border-neutral-200 bg-[#F8FAFC] text-[#04202E]/75 hover:border-[#1786B4] hover:text-[#1786B4]"
                      }`}
                    >
                      {item.period.split("–")[0].trim()}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Linimasa Interaktif Menggunakan Carousel */}
          <div className="lg:col-span-6">
            <Carousel
              items={timelineCarouselItems}
              baseWidth="100%"
              aspectRatio="auto"
              gap={16}
              radius={20}
              frame={false}
              bleed={false}
              effect="scale"
              indicator="counter"
              arrows={true}
              loop={true}
              theme="light"
              activeIndex={activeTimelineIndex}
              onChange={(idx) => setActiveTimelineIndex(idx)}
              className="mx-auto w-full max-w-lg lg:max-w-none"
            />
          </div>
        </AnimatedContent>
      </section>

      {/* 6. INISIATOR & PENGGERAK KJWJA */}
      <section
        id="inisiator-nilai"
        className="scroll-mt-28 border-y border-neutral-200 bg-[#F8FAFC] py-10 sm:py-12"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#04202E] sm:text-3xl">
              Inisiator &amp;{" "}
              <span className="text-[#1786B4]">Penggerak KJWJA</span>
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

                  <div className="mt-5">
                    <h3 className="text-xl font-extrabold tracking-tight text-[#04202E]">
                      {FOUNDER_PROFILE.name}
                    </h3>
                    <p className="mt-1 text-sm leading-snug text-[#04202E]/65">
                      {FOUNDER_PROFILE.role}
                    </p>
                  </div>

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

            {/* Kolom Kanan (7 Kolom): Mitra Strategis & Pembina Instansi */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-7">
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
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1786B4]">
                      <PartnerIcon className="h-3.5 w-3.5" />
                      {PARTNER_OFFICE.role}
                    </span>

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
              Kegiatan &amp;{" "}
              <span className="text-[#1786B4]">Unit Usaha Lengkap</span>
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

      {/* MODAL FORMULIR PENDAFTARAN ANGGOTA KJWJA */}
      {registerModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="register-modal-title"
          className="modal-backdrop-enter fixed inset-0 z-50 flex items-end justify-center bg-[#04202E]/60 p-0 backdrop-blur-xs sm:items-center sm:p-4"
          onClick={handleCloseRegisterModal}
        >
          <div
            className="modal-panel-enter max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white p-5 shadow-xl sm:rounded-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              aria-hidden="true"
              className="mx-auto mb-3.5 h-1.5 w-12 rounded-full bg-neutral-300 sm:hidden"
            />

            <div className="flex items-start justify-between gap-4 border-b border-neutral-200 pb-4">
              <div>
                <h3
                  id="register-modal-title"
                  className="text-lg font-extrabold text-[#04202E] sm:text-xl"
                >
                  Formulir Pendaftaran Anggota KJWJA
                </h3>
                <p className="mt-1 text-xs text-[#2A0800]/75">
                  Isi data diri dengan benar, lalu konfirmasi melalui WhatsApp
                  Admin.
                </p>
              </div>
              <button
                type="button"
                aria-label="Tutup formulir pendaftaran"
                onClick={handleCloseRegisterModal}
                disabled={submittingReg}
                className="interactive-btn rounded-xl border border-neutral-200 p-2 text-[#04202E] hover:bg-[#F8FAFC] disabled:opacity-50 sm:rounded-lg"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {regSuccessData ? (
              <div className="mt-6 space-y-5 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <div>
                  <h4 className="text-lg font-extrabold text-[#04202E]">
                    Pendaftaran Berhasil Disimpan
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#2A0800]/80">
                    Terima kasih, <strong>{regSuccessData.fullName}</strong>.
                    Data pendaftaran dan foto KTP Anda sudah masuk ke sistem.
                    Silakan klik tombol di bawah untuk mengonfirmasi ke WhatsApp
                    Admin sambil melampirkan bukti transfer sebesar{" "}
                    <strong className="tabular-nums text-[#04202E]">
                      {formatRupiah(regSuccessData.totalAmount)}
                    </strong>
                    .
                  </p>
                </div>

                <div className="rounded-xl border border-neutral-200 bg-[#F8FAFC] p-3.5 text-xs text-[#04202E]/85">
                  Rekening Tujuan: <strong>{BANK_ACCOUNT_NUMBER}</strong> (
                  {BANK_BRANCH}) a.n. {BANK_ACCOUNT_NAME}
                </div>

                <div className="flex flex-col gap-2.5 sm:flex-row sm:justify-center">
                  <a
                    href={regSuccessData.waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="interactive-btn inline-flex items-center justify-center gap-2 rounded-xl bg-[#1786B4] px-5 py-3 text-sm font-bold text-white hover:bg-[#0F5E83]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Konfirmasi via WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={handleCloseRegisterModal}
                    className="interactive-btn rounded-xl border border-neutral-300 px-5 py-3 text-sm font-bold text-[#04202E] hover:bg-[#F8FAFC]"
                  >
                    Selesai
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleRegSubmit} className="mt-5 space-y-4">
                {regError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                    <span>{regError}</span>
                  </div>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold text-[#04202E]">
                      Nama Lengkap <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={regForm.full_name}
                      onChange={(e) =>
                        setRegForm((prev) => ({
                          ...prev,
                          full_name: e.target.value,
                        }))
                      }
                      placeholder="Sesuai KTP"
                      className="mt-1 w-full rounded-xl border border-neutral-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#04202E] outline-none focus:border-[#1786B4] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#04202E]">
                      No. WhatsApp <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={regForm.whatsapp}
                      onChange={(e) =>
                        setRegForm((prev) => ({
                          ...prev,
                          whatsapp: e.target.value,
                        }))
                      }
                      placeholder="0812xxxxxxxx"
                      className="mt-1 w-full rounded-xl border border-neutral-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#04202E] outline-none focus:border-[#1786B4] focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#04202E]">
                    NIK / No. KTP <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={regForm.nik}
                    onChange={(e) =>
                      setRegForm((prev) => ({
                        ...prev,
                        nik: e.target.value.replace(/[^\d]/g, "").slice(0, 20),
                      }))
                    }
                    placeholder="16 digit NIK"
                    className="mt-1 w-full rounded-xl border border-neutral-300 bg-[#F8FAFC] px-3.5 py-2.5 tabular-nums text-sm text-[#04202E] outline-none focus:border-[#1786B4] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#04202E]">
                    Alamat Lengkap <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={regForm.address}
                    onChange={(e) =>
                      setRegForm((prev) => ({
                        ...prev,
                        address: e.target.value,
                      }))
                    }
                    placeholder="Jalan, RT/RW, Kalurahan, Kapanewon, Kabupaten/Kota"
                    className="mt-1 w-full rounded-xl border border-neutral-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#04202E] outline-none focus:border-[#1786B4] focus:bg-white"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold text-[#04202E]">
                      Pilihan Simpanan Wajib{" "}
                      <span className="text-red-600">*</span>
                    </label>
                    <select
                      value={regForm.mandatory_plan}
                      onChange={(e) =>
                        setRegForm((prev) => ({
                          ...prev,
                          mandatory_plan: e.target.value,
                        }))
                      }
                      className="mt-1 w-full rounded-xl border border-neutral-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#04202E] outline-none focus:border-[#1786B4] focus:bg-white"
                    >
                      <option value="bulanan">Bulanan (Rp 25.000)</option>
                      <option value="tahunan">Tahunan (Rp 300.000)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#04202E]">
                      Simpanan Sukarela (Opsional)
                    </label>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={regForm.voluntary_amount}
                      onChange={(e) =>
                        setRegForm((prev) => ({
                          ...prev,
                          voluntary_amount: e.target.value.replace(
                            /[^\d]/g,
                            ""
                          ),
                        }))
                      }
                      placeholder="Contoh: 50000"
                      className="mt-1 w-full rounded-xl border border-neutral-300 bg-[#F8FAFC] px-3.5 py-2.5 tabular-nums text-sm text-[#04202E] outline-none focus:border-[#1786B4] focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#04202E]">
                    Unggah Foto KTP <span className="text-red-600">*</span>
                  </label>
                  <label className="mt-1 flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[#1786B4] bg-[#E1F2FA]/50 px-4 py-3 text-xs font-bold text-[#0F5E83] transition-colors duration-150 hover:bg-[#E1F2FA]">
                    <Upload className="h-4 w-4" />
                    <span className="truncate">
                      {ktpFile
                        ? `Terpilih: ${ktpFile.name}`
                        : "Pilih Foto KTP (JPG/PNG/WebP, maks. 5 MB)"}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0] || null;
                        setKtpFile(file);
                      }}
                      className="hidden"
                    />
                  </label>
                  <p className="mt-1 text-[11px] text-[#2A0800]/65">
                    Foto KTP disimpan secara privat dan hanya dapat dilihat oleh
                    Admin KJWJA.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#04202E]">
                    Catatan Tambahan (Opsional)
                  </label>
                  <textarea
                    rows={2}
                    value={regForm.notes}
                    onChange={(e) =>
                      setRegForm((prev) => ({ ...prev, notes: e.target.value }))
                    }
                    placeholder="Keterangan tambahan jika ada"
                    className="mt-1 w-full rounded-xl border border-neutral-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#04202E] outline-none focus:border-[#1786B4] focus:bg-white"
                  />
                </div>

                <div className="flex items-center justify-between rounded-xl border border-[#1786B4]/25 bg-[#E1F2FA]/50 px-4 py-3 text-sm">
                  <span className="font-semibold text-[#04202E]">
                    Total Transfer Awal
                  </span>
                  <span className="tabular-nums text-base font-extrabold text-[#04202E]">
                    {formatRupiah(totalTransferAmount)}
                  </span>
                </div>

                <div className="flex flex-col-reverse gap-2.5 pt-2 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={handleCloseRegisterModal}
                    disabled={submittingReg}
                    className="interactive-btn rounded-xl border border-neutral-300 px-5 py-2.5 text-sm font-semibold text-[#04202E] hover:bg-[#F8FAFC] disabled:opacity-50"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={submittingReg}
                    className="interactive-btn inline-flex items-center justify-center gap-2 rounded-xl bg-[#1786B4] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#0F5E83] disabled:opacity-60"
                  >
                    {submittingReg ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Menyimpan...
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="h-4 w-4" />
                        Simpan &amp; Lanjut Konfirmasi WA
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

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