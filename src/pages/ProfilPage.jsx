import React, { useEffect, useMemo, useState } from "react";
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
  Copy,
  CreditCard,
  FileText,
  GraduationCap,
  HeartHandshake,
  Instagram,
  Landmark,
  Loader2,
  MapPin,
  MessageCircle,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Upload,
  Users,
  X,
} from "lucide-react";
import AnimatedContent from "../components/AnimatedContent";
import Carousel from "../components/Carousel";
import CountUp from "../components/CountUp";
import ShinyText from "../components/ShinyText";
import SpotlightCard from "../components/SpotlightCard";
import { submitMemberRegistration, uploadKtpImage } from "../lib/kjwjaApi";
import { buildWhatsAppUrl } from "../data/kjwjaData";

const BANK_ACCOUNT_NUMBER = "0245-01-002175-56-2";
const BANK_BRANCH = "BRI Unit Dongkelan";
const BANK_ACCOUNT_NAME = "KJWJA Koperasi Indonesia";

const MANDATORY_PLANS = {
  bulanan: 25000,
  tahunan: 300000,
};

const MEMBERSHIP_REQUIREMENTS = [
  "Warga Negara Indonesia (WNI) yang memiliki KTP aktif.",
  "Menyetujui Anggaran Dasar & Anggaran Rumah Tangga (AD/ART) KJWJA.",
  "Membayar Simpanan Wajib sebesar Rp 25.000/bulan atau Rp 300.000/tahun.",
  "Mengisi formulir pendaftaran online dan mengunggah foto KTP.",
  "Melampirkan bukti transfer saat konfirmasi melalui WhatsApp Admin.",
];

const MEMBERSHIP_BENEFITS = [
  "Layanan biro jasa kendaraan dan wisata religi dengan tarif anggota.",
  "Akses produk koperasi, sembako, dan kebutuhan umat yang amanah.",
  "Pembinaan rutin keagamaan dan diskusi usaha setiap bulan.",
  "Kesempatan berkolaborasi dalam unit usaha dan program sosial KJWJA.",
];

const HIGHLIGHT_NUMBERS = [
  {
    id: "berdiri",
    icon: CalendarDays,
    label: "Tahun Berdiri",
    note: "Berbadan hukum resmi melalui Akta Notaris No. 06 tanggal 19 Januari 2023.",
    count: { from: 2015, to: 2023, prefix: "", suffix: "" },
  },
  {
    id: "pilar",
    icon: Building2,
    label: "Pilar Unit Usaha",
    note: "Mencakup Biro Jasa, Wisata Religi, Ritel & Sembako, serta Program Sosial.",
    count: { from: 0, to: 4, prefix: "", suffix: "" },
  },
  {
    id: "simpanan",
    icon: CreditCard,
    label: "Simpanan Wajib / Bulan",
    note: "Terjangkau bagi jamaah dan masyarakat untuk membangun kemandirian bersama.",
    count: { from: 0, to: 25, prefix: "Rp ", suffix: " rb" },
  },
];

const HISTORY_TIMELINE = [
  {
    id: "2022",
    period: "Akhir 2022",
    title: "Inisiasi & Koordinasi Wilayah",
    summary:
      "Berawal dari Komunitas Peduli Wisata Religi (KDWDK) DIY yang bersinergi bersama Kemantren Mantrijeron untuk menata potensi wisata religi sekitar Masjid Pathok Negoro Dongkelan.",
    image: "/dokumentasi/fotoberita1.webp",
  },
  {
    id: "2023",
    period: "19 Januari 2023",
    title: "Berdiri Resmi Berbadan Hukum",
    summary:
      "Koperasi Jasa Wisata Jogja Amanah (KJWJA) DI. Yogyakarta resmi berdiri dengan Akta Notaris No. 06 dan mulai membuka layanan anggota serta biro jasa.",
    image: "/dokumentasi/fotoberita2.webp",
  },
  {
    id: "2024",
    period: "2024 – Sekarang",
    title: "Penguatan Unit Usaha & Sosial",
    summary:
      "Mengembangkan layanan administrasi kendaraan, paket ziarah, ritel produk koperasi, serta gerakan distribusi beras bulanan untuk warga sekitar.",
    image: "/dokumentasi/fotoberita3.webp",
  },
];

const FOUNDER_PROFILE = {
  id: "founder",
  name: "K.H. Ahmad Fauzi",
  fullTitle: "K.H. Ahmad Fauzi",
  role: "Inisiator & Pembina Utama",
  affiliation: "KJWJA DI. Yogyakarta",
  photoSrc: "/logo.svg",
  photoAlt: "Logo dan identitas pembina KJWJA",
  tags: ["Penyuluh Agama", "Penggerak Umat", "Wisata Religi"],
  metrics: [
    { value: "2023", label: "Berdiri" },
    { value: "4", label: "Pilar" },
    { value: "DIY", label: "Cakupan" },
  ],
  description:
    "Menginisiasi berdirinya KJWJA bersama tokoh masyarakat dan komunitas wisata religi untuk menghadirkan layanan yang amanah sekaligus memperkuat ekonomi jamaah.",
  locationNote: "Kantor KJWJA Indonesia, Jl. Dongkelan No. 351, Sewon, Bantul.",
  education: [
    { level: "Pendidikan Keagamaan", institution: "Pesantren & Kajian Keislaman DIY" },
  ],
  careerAndRoles: [
    "Inisiator Koperasi Jasa Wisata Jogja Amanah (KJWJA) DI. Yogyakarta.",
    "Pembina kegiatan rutin diskusi dan penguatan ekonomi umat.",
  ],
  keyContributions: [
    {
      title: "Sinergi Wisata Religi",
      detail:
        "Menghubungkan pengelolaan ziarah beradab dengan pemberdayaan ekonomi warga di sekitar maqbarah dan masjid bersejarah.",
    },
  ],
  socialAccounts: [
    {
      handle: "@kjwja.indonesia",
      url: "https://instagram.com",
      note: "Dokumentasi kegiatan dan informasi layanan anggota.",
    },
  ],
};

const PARTNER_OFFICE = {
  id: "partner",
  name: "Kantor Layanan Dongkelan",
  role: "Pusat Operasional & Kemitraan",
  affiliation: "Jl. Dongkelan No. 351, Sewon, Bantul",
  photoSrc: "/dokumentasi/fotoberita1.webp",
  photoAlt: "Kantor pusat layanan KJWJA Dongkelan",
  icon: Building2,
  description:
    "Menjadi titik kumpul pelayanan administrasi kendaraan, konsultasi paket ziarah, pengambilan produk koperasi, dan pertemuan rutin bulanan.",
  locationNote: "Buka setiap Sabtu & Ahad pukul 09.00 s.d. 14.00 WIB.",
  metrics: [
    { value: "2", label: "Hari Buka", count: { from: 0, to: 2, prefix: "", suffix: "" } },
    { value: "100%", label: "Amanah" },
  ],
};

const INSTITUTIONAL_NETWORK = {
  id: "network",
  name: "Jejaring Komunitas & Instansi Pembina",
  role: "Sinergi Kelembagaan",
  affiliation: "DIY & Sekitarnya",
  photoSrc: "/dokumentasi/fotoberita2.webp",
  photoAlt: "Kegiatan kolaborasi kelembagaan KJWJA",
  icon: Landmark,
  description:
    "Berkoordinasi dengan komunitas wisata religi, pengurus takmir masjid, pelaku UMKM anggota, dan pemangku wilayah untuk menjaga tata kelola koperasi yang transparan.",
  metrics: [
    { value: "3", label: "Wilayah Utama", count: { from: 0, to: 3, prefix: "", suffix: "" } },
    { value: "Rutin", label: "Pembinaan" },
  ],
};

const CORE_CHARACTERISTICS = [
  {
    id: "spiritual",
    icon: Sparkles,
    title: "Berlandaskan Nilai Amanah & Spiritual",
    description:
      "Setiap layanan jasa dan perdagangan dijalankan dengan prinsip kejujuran, transparansi biaya, dan semangat saling membantu.",
  },
  {
    id: "kerakyatan",
    icon: Users,
    title: "Dari Anggota untuk Kesejahteraan Bersama",
    description:
      "Perputaran usaha diarahkan kembali untuk memperkuat kemandirian ekonomi anggota dan warga sekitar.",
  },
  {
    id: "kolaborasi",
    icon: HeartHandshake,
    title: "Integrasi Usaha & Kepedulian Sosial",
    description:
      "Selain unit usaha komersial, KJWJA rutin menjalankan kegiatan sosial seperti distribusi beras bagi warga yang membutuhkan.",
  },
];

const BUSINESS_PILLARS = [
  {
    id: "biro-jasa",
    title: "Biro Jasa Administrasi Kendaraan",
    icon: Car,
    photoSrc: "/dokumentasi/fotoberita1.webp",
    photoAlt: "Layanan biro jasa kendaraan KJWJA",
    items: [
      {
        subtitle: "STNK, BPKB & Balik Nama",
        detail: "Pendampingan pengurusan perpanjangan tahunan, lima tahunan, mutasi, dan balik nama kendaraan.",
      },
      {
        subtitle: "Pengurusan SIM & Konsultasi",
        detail: "Informasi alur resmi dan pendampingan administrasi bagi anggota dan masyarakat umum.",
      },
    ],
  },
  {
    id: "wisata-religi",
    title: "Wisata Religi & Ziarah",
    icon: MapPin,
    photoSrc: "/dokumentasi/fotoberita2.webp",
    photoAlt: "Layanan wisata religi dan ziarah KJWJA",
    items: [
      {
        subtitle: "Paket Ziarah Wali & Ulama",
        detail: "Pendampingan perjalanan ziarah yang tertib, edukatif, dan terorganisasi dengan baik.",
      },
      {
        subtitle: "Edukasi Sejarah Pathok Negoro",
        detail: "Memperkenalkan jejak sejarah keislaman dan budaya di kawasan Yogyakarta dan Bantul.",
      },
    ],
  },
  {
    id: "ritel",
    title: "Ritel, Sembako & Produk Koperasi",
    icon: ShoppingBag,
    photoSrc: "/dokumentasi/fotoberita3.webp",
    photoAlt: "Unit ritel dan produk koperasi KJWJA",
    items: [
      {
        subtitle: "Kebutuhan Pokok & Beras",
        detail: "Penyediaan sembako berkualitas untuk anggota dan dukungan ketahanan pangan warga.",
      },
      {
        subtitle: "Produk Kesehatan & UMKM Anggota",
        detail: "Membantu pemasaran produk herbal, minuman, dan karya anggota secara lebih luas.",
      },
    ],
  },
  {
    id: "sosial",
    title: "Pemberdayaan Sosial & Pembinaan",
    icon: ShieldCheck,
    photoSrc: "/dokumentasi/fotoberita1.webp",
    photoAlt: "Kegiatan sosial dan pembinaan anggota KJWJA",
    items: [
      {
        subtitle: "Distribusi Beras Bulanan",
        detail: "Penyaluran bantuan pangan secara berkala hasil sinergi donatur dan anggota.",
      },
      {
        subtitle: "Kajian & Diskusi Usaha",
        detail: "Pertemuan rutin Malam Ahad terakhir setiap bulan pukul 19.15 s/d 21.00 WIB.",
      },
    ],
  },
];

const ACHIEVEMENTS = [
  {
    id: "ach-1",
    title: "Berdiri Resmi & Konsisten Melayani Sejak 2023",
    description:
      "Menjaga keberlangsungan operasional koperasi tingkat akar rumput melalui Akta Notaris No. 06 tanggal 19 Januari 2023.",
  },
  {
    id: "ach-2",
    title: "Gerakan Distribusi Beras Rutin",
    description:
      "Konsisten menghimpun dan menyalurkan beras bulanan kepada warga sekitar yang membutuhkan.",
  },
  {
    id: "ach-3",
    title: "Digitalisasi Katalog & Pendaftaran Anggota",
    description:
      "Menghadirkan kemudahan akses informasi produk, layanan jasa, dan formulir pendaftaran anggota secara online.",
  },
];

const ACHIEVEMENT_PHOTO_SRC = "/dokumentasi/fotoberita3.webp";

function formatRupiah(amount) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);
}

export default function ProfilPage({ targetSection = null, onSectionScrolled }) {
  const [copiedAccount, setCopiedAccount] = useState(false);
  const [activeTimelineIndex, setActiveTimelineIndex] = useState(0);
  const [selectedInitiator, setSelectedInitiator] = useState(null);

  // State modal pendaftaran anggota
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

  const PartnerIcon = PARTNER_OFFICE.icon;
  const NetworkIcon = INSTITUTIONAL_NETWORK.icon;

  const mandatoryAmount =
    MANDATORY_PLANS[regForm.mandatory_plan] || MANDATORY_PLANS.bulanan;
  const voluntaryAmountNum =
    Number.parseInt(String(regForm.voluntary_amount || "").replace(/[^\d]/g, ""), 10) || 0;
  const totalTransferAmount = mandatoryAmount + voluntaryAmountNum;

  const founderWaUrl = useMemo(
    () =>
      buildWhatsAppUrl(
        `Halo Admin KJWJA, saya ingin berkonsultasi mengenai informasi terkait ${FOUNDER_PROFILE.name}.`
      ),
    []
  );

  const timelineCarouselItems = useMemo(
    () =>
      HISTORY_TIMELINE.map((item) => (
        <div
          key={item.id}
          className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-xs"
        >
          <div className="h-52 w-full overflow-hidden bg-[#04202E] sm:h-60">
            <img
              src={item.image}
              alt={item.title}
              className="h-full w-full object-cover object-center"
            />
          </div>
          <div className="p-5">
            <span className="inline-block rounded-full bg-[#E1F2FA] px-3 py-1 text-xs font-bold text-[#0F5E83]">
              {item.period}
            </span>
            <h3 className="mt-2.5 text-base font-extrabold text-[#04202E] sm:text-lg">
              {item.title}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#2A0800]/80 sm:text-sm">
              {item.summary}
            </p>
          </div>
        </div>
      )),
    []
  );

  useEffect(() => {
    if (!targetSection) return;
    const timer = window.setTimeout(() => {
      const el = document.getElementById(targetSection);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      onSectionScrolled?.();
    }, 120);
    return () => window.clearTimeout(timer);
  }, [targetSection, onSectionScrolled]);

  const handleCopyAccount = async () => {
    try {
      await navigator.clipboard.writeText(BANK_ACCOUNT_NUMBER);
      setCopiedAccount(true);
      window.setTimeout(() => setCopiedAccount(false), 2000);
    } catch {
      setCopiedAccount(false);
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

    if (!regForm.full_name.trim() || !regForm.whatsapp.trim() || !regForm.nik.trim() || !regForm.address.trim()) {
      setRegError("Mohon lengkapi nama lengkap, no. WhatsApp, NIK, dan alamat.");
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
      setRegError(err?.message || "Gagal menyimpan pendaftaran. Silakan coba lagi.");
    } finally {
      setSubmittingReg(false);
    }
  };

  return (
    <main className="bg-white text-[#04202E]">
      {/* 1. HERO PROFIL */}
      <section className="relative overflow-hidden bg-[#04202E] py-12 text-white sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <AnimatedContent distance={24} duration={0.6} trigger="mount">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold text-[#4FB3DA]">
                <Landmark className="h-3.5 w-3.5" />
                Profil Resmi KJWJA
              </span>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
                Koperasi Jasa Wisata{" "}
                <ShinyText
                  text="Jogja Amanah"
                  color="#4FB3DA"
                  shineColor="#FFFFFF"
                  speed={3.2}
                />
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                Lembaga ekonomi kerakyatan berbasis gotong royong jamaah yang
                mengintegrasikan biro jasa kendaraan, wisata religi, perdagangan
                produk koperasi, dan pemberdayaan sosial sejak 2023.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#syarat-anggota"
                  className="interactive-btn inline-flex items-center gap-2 rounded-xl bg-[#1786B4] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#0F5E83] sm:rounded-lg sm:text-sm"
                >
                  Daftar Jadi Anggota
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#sejarah-perjalanan"
                  className="interactive-btn inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-bold text-white hover:bg-white/20 sm:rounded-lg sm:text-sm"
                >
                  Pelajari Sejarah
                </a>
              </div>
            </div>
          </AnimatedContent>
        </div>
      </section>

      {/* 2. SYARAT & PENDAFTARAN ANGGOTA */}
      <section
        id="syarat-anggota"
        className="scroll-mt-24 bg-[#F8FAFC] py-10 sm:py-14"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#04202E] sm:text-3xl">
              Syarat &amp;{" "}
              <span className="text-[#1786B4]">Pendaftaran Anggota</span>
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#2A0800]/75 sm:text-sm">
              Bergabunglah bersama KJWJA Koperasi Indonesia untuk menikmati
              layanan yang amanah dan ikut membangun kemandirian ekonomi umat.
            </p>
          </div>

          <AnimatedContent
            stagger={0.08}
            distance={28}
            duration={0.62}
            className="mt-7 grid gap-6 lg:grid-cols-12"
          >
            {/* Kolom Kiri: Syarat & Manfaat */}
            <div className="space-y-4 lg:col-span-7">
              <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs sm:p-6">
                <h3 className="text-sm font-extrabold text-[#04202E] sm:text-base">
                  Persyaratan Pendaftaran
                </h3>
                <ul className="mt-3.5 space-y-2.5">
                  {MEMBERSHIP_REQUIREMENTS.map((req) => (
                    <li
                      key={req}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-[#2A0800]/85 sm:text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1786B4]" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs sm:p-6">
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

            {/* Kolom Kanan: Pembayaran, Tombol Formulir Pendaftaran, Kegiatan Rutin & Jam Kantor */}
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
                  className="interactive-btn mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1786B4] px-4 py-3 text-xs font-bold text-white hover:bg-[#0F5E83] sm:rounded-lg sm:text-sm"
                >
                  <FileText className="h-4 w-4" />
                  Isi Formulir Pendaftaran
                </button>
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

      {/* 3. STRIP SOROTAN ANGKA UTAMA */}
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

      {/* 4. ASAL-USUL & PERJALANAN SEJARAH KJWJA */}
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
              <strong>Koperasi Jasa Wisata Jogja Amanah (KJWJA) DI. Yogyakarta</strong>{" "}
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

      {/* 5. INISIATOR & PENGGERAK KJWJA */}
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

      {/* 6. CIRI KHAS KJWJA */}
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

      {/* 7. KEGIATAN & UNIT USAHA LENGKAP */}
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

      {/* 8. PRESTASI & PENCAPAIAN */}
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
                          voluntary_amount: e.target.value.replace(/[^\d]/g, ""),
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