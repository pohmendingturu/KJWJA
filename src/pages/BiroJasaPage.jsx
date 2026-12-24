import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Briefcase,
  Car,
  CheckCircle2,
  FileText,
  Image as ImageIcon,
  MessageCircle,
  Search,
  Share2,
  X,
} from "lucide-react";
import {
  SERVICE_CATEGORIES,
  VEHICLE_SERVICES,
  buildWhatsAppUrl,
} from "../data/kjwjaData";
import { fetchServices } from "../lib/kjwjaApi";
import AnimatedContent from "../components/AnimatedContent";
import ShareItemModal from "../components/ShareItemModal";

const CATEGORY_ICONS = {
  "Administrasi Kendaraan": Car,
};

const HOW_IT_WORKS_STEPS = [
  {
    step: "Langkah 1",
    title: "Pilih Layanan Jasa & Cek Rincian",
    description:
      "Pilih layanan Konsultasi & Pengurusan SIM atau Pengurusan STNK & BPKB (R2 & R4), lalu buka tombol Syarat & Rincian untuk melihat kelengkapan dokumen.",
  },
  {
    step: "Langkah 2",
    title: "Konsultasi Berkas via WhatsApp",
    description:
      "Tekan tombol Konsultasi via WA untuk terhubung langsung dengan Admin KJWJA guna memastikan kelengkapan dokumen, jadwal layanan, dan rincian biaya.",
  },
  {
    step: "Langkah 3",
    title: "Proses Pengurusan & Serah Terima Amanah",
    description:
      "Tim biro jasa KJWJA memproses berkas Anda secara tertib di sekretariat Jl. Dongkelan No. 351 hingga dokumen selesai dan diserahkan kembali kepada Anda.",
  },
];

export default function BiroJasaPage({ onSelectService, onShareItem }) {
  const [services, setServices] = useState(VEHICLE_SERVICES);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [localShareItem, setLocalShareItem] = useState(null);
  const [activeMobileStepIdx, setActiveMobileStepIdx] = useState(0);

  const stepsSwipeRef = useRef(null);

  useEffect(() => {
    let isMounted = true;
    fetchServices()
      .then((data) => {
        if (isMounted) {
          setServices(data || []);
        }
      })
      .catch(() => {});

    return () => {
      isMounted = false;
    };
  }, []);

  const handleStepsScroll = () => {
    const el = stepsSwipeRef.current;
    if (!el || HOW_IT_WORKS_STEPS.length <= 1) return;
    const firstCard = el.firstElementChild;
    const stepWidth = firstCard ? firstCard.offsetWidth + 16 : el.clientWidth * 0.84;
    if (stepWidth <= 0) return;
    const nextIdx = Math.min(
      HOW_IT_WORKS_STEPS.length - 1,
      Math.max(0, Math.round(el.scrollLeft / stepWidth))
    );
    setActiveMobileStepIdx(nextIdx);
  };

  const scrollToStepCard = (index) => {
    const el = stepsSwipeRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild;
    const stepWidth = firstCard ? firstCard.offsetWidth + 16 : el.clientWidth * 0.84;
    el.scrollTo({
      left: index * stepWidth,
      behavior: "smooth",
    });
  };

  const openShareDialog = (service) => {
    const payload = {
      type: "jasa",
      id: service.id,
      title: service.title,
      subtitle: service.category || "Administrasi Kendaraan",
      description: service.summary || service.shortDesc,
      image: service.image,
      priceOrBadge: `Kode: ${service.code}`,
    };
    if (typeof onShareItem === "function") {
      onShareItem(payload);
    } else {
      setLocalShareItem(payload);
    }
  };

  const filteredServices = useMemo(() => {
    return services.filter((srv) => {
      const matchCategory =
        selectedCategory === "Semua" || srv.category === selectedCategory;
      const needle = searchTerm.trim().toLowerCase();
      const matchQuery =
        !needle ||
        srv.title.toLowerCase().includes(needle) ||
        (srv.summary || "").toLowerCase().includes(needle) ||
        (srv.shortDesc || "").toLowerCase().includes(needle) ||
        srv.code.toLowerCase().includes(needle) ||
        (srv.category || "").toLowerCase().includes(needle) ||
        (srv.variants || []).some((v) => v.toLowerCase().includes(needle));
      return matchCategory && matchQuery;
    });
  }, [services, searchTerm, selectedCategory]);

  const generalServiceWaUrl = buildWhatsAppUrl(
    "Halo Admin KJWJA, saya ingin berkonsultasi mengenai layanan Konsultasi & Pengurusan SIM atau Pengurusan STNK & BPKB (R2 & R4)."
  );

  return (
    <main className="bg-white text-[#04202E]">
      {/* 1. HEADER HALAMAN JASA */}
      <section className="border-b border-neutral-200 bg-[#04202E] py-10 text-white sm:py-12">
        <AnimatedContent
          trigger="mount"
          distance={32}
          duration={0.7}
          className="mx-auto max-w-6xl px-4 sm:px-6"
        >
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end lg:gap-6">
            <div className="max-w-2xl">
              <h1 className="text-2xl font-extrabold tracking-tight sm:text-4xl">
                Layanan Jasa KJWJA
              </h1>
              <p className="mt-2.5 text-xs leading-relaxed text-white/80 sm:mt-3 sm:text-base">
                Layanan biro jasa Koperasi Jasa Wisata Jogja Amanah untuk
                masyarakat umum dan anggota: meliputi Konsultasi &amp; Pengurusan
                SIM serta Pengurusan STNK &amp; BPKB (R2 &amp; R4).
              </p>
            </div>

            <div className="shrink-0">
              <a
                href={generalServiceWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="interactive-btn inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1786B4] px-5 py-3 text-xs font-bold text-white hover:bg-[#0F5E83] sm:w-auto sm:text-sm"
              >
                <MessageCircle className="h-4 w-4" />
                Konsultasi Berkas via WA
              </a>
            </div>
          </div>
        </AnimatedContent>
      </section>

      {/* 2. FILTER KATEGORI, PENCARIAN & KATALOG JASA */}
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <AnimatedContent
          trigger="mount"
          distance={28}
          duration={0.65}
          delay={0.08}
        >
          {/* Segmented Tab Filter Kategori (Horizontal Swipeable di Mobile) */}
          <div
            role="tablist"
            aria-label="Filter kategori layanan jasa KJWJA"
            className="-mx-4 flex flex-nowrap items-center gap-2 overflow-x-auto px-4 pb-1 [-ms-overflow-style:none] [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`interactive-btn shrink-0 rounded-full px-4 py-2 text-xs font-bold sm:text-sm ${
                    isActive
                      ? "bg-[#04202E] text-white"
                      : "border border-neutral-200 bg-[#F8FAFC] text-[#04202E]/75 hover:border-[#1786B4] hover:text-[#04202E]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Bar Pencarian Cepat + Penghitung Hasil */}
          <div className="mt-4 flex flex-col justify-between gap-3 rounded-xl border border-neutral-200 bg-[#F8FAFC] p-3.5 sm:flex-row sm:items-center sm:p-4">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#04202E]/45" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Cari Konsultasi & Pengurusan SIM atau Pengurusan STNK & BPKB (R2 & R4)..."
                className="w-full rounded-lg border border-neutral-300 bg-white py-2.5 pl-10 pr-9 text-sm text-[#04202E] focus:border-[#1786B4] focus:outline-none"
              />
              {searchTerm && (
                <button
                  type="button"
                  aria-label="Hapus kata kunci"
                  onClick={() => setSearchTerm("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-[#04202E]/50 hover:text-[#04202E]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <p className="tabular-nums text-xs font-semibold text-[#04202E]/70">
              Menampilkan {filteredServices.length} dari {services.length}{" "}
              layanan jasa
            </p>
          </div>
        </AnimatedContent>

        {/* Daftar Kartu Jasa (Asimetris / Masonry sesuai ukuran asli foto) */}
        {filteredServices.length === 0 ? (
          <AnimatedContent trigger="mount" distance={24} duration={0.5}>
            <div className="mt-10 rounded-2xl border border-neutral-200 p-10 text-center">
              <p className="text-base font-bold text-[#04202E]">
                Layanan jasa tidak ditemukan
              </p>
              <p className="mt-1 text-sm text-[#2A0800]/70">
                Ubah kata kunci pencarian atau pilih kategori &ldquo;Semua&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("Semua");
                }}
                className="interactive-btn mt-4 rounded-lg bg-[#1786B4] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F5E83]"
              >
                Reset Filter Jasa
              </button>
            </div>
          </AnimatedContent>
        ) : (
          <AnimatedContent
            key={selectedCategory}
            stagger={0.08}
            distance={36}
            duration={0.68}
            className="mt-6 columns-1 gap-5 space-y-5 sm:mt-8 sm:gap-6 sm:space-y-6 md:columns-2"
          >
            {filteredServices.map((service) => {
              const CategoryIcon =
                CATEGORY_ICONS[service.category] || Briefcase;
              const serviceWaUrl = buildWhatsAppUrl(
                `Halo Admin KJWJA, saya ingin berkonsultasi mengenai layanan "${service.title}".`
              );
              const cardSummary = service.summary || service.shortDesc || "";

              return (
                <article
                  key={service.id}
                  className="interactive-card break-inside-avoid overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-xs hover:border-[#1786B4] hover:shadow-md"
                >
                  <div>
                    {/* Visual Layanan (Rasio Asli Foto) */}
                    <button
                      type="button"
                      onClick={() => onSelectService?.(service)}
                      className="group relative block w-full overflow-hidden border-b border-neutral-200 bg-[#F8FAFC] text-center"
                    >
                      {service.image ? (
                        <img
                          src={service.image}
                          alt={service.title}
                          loading="lazy"
                          draggable={false}
                          className="block h-auto w-full transition-transform duration-200 group-hover:scale-[1.02]"
                        />
                      ) : (
                        <div className="flex aspect-video w-full flex-col items-center justify-center px-4 py-8">
                          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E1F2FA] text-[#1786B4]">
                            <CategoryIcon className="h-5 w-5" />
                          </div>
                          <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#04202E]/70">
                            <ImageIcon className="h-3.5 w-3.5 text-[#1786B4]" />
                            {service.title}
                          </span>
                        </div>
                      )}
                    </button>

                    <div className="p-5 sm:p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-bold text-[#1786B4]">
                          {service.category}
                        </span>
                        <span className="font-semibold text-[#04202E]/60">
                          Kode: {service.code}
                        </span>
                      </div>

                      <h2 className="mt-2 text-lg font-extrabold leading-snug text-[#04202E] sm:text-xl">
                        {service.title}
                      </h2>

                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#2A0800]/80 sm:text-sm">
                        {cardSummary}
                      </p>

                      {/* Cakupan Layanan */}
                      {Array.isArray(service.variants) &&
                        service.variants.length > 0 && (
                          <div className="mt-4 space-y-1.5 border-t border-neutral-100 pt-4">
                            <p className="text-xs font-bold text-[#04202E]">
                              Cakupan &amp; Kebutuhan Awal:
                            </p>
                            {service.variants.map((variant) => (
                              <div
                                key={`${service.id}-${variant}`}
                                className="flex items-start gap-2 text-xs text-[#2A0800]/80"
                              >
                                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1786B4]" />
                                <span>{variant}</span>
                              </div>
                            ))}
                          </div>
                        )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 border-t border-neutral-100 px-5 py-3.5 sm:px-6 sm:py-4">
                    <button
                      type="button"
                      onClick={() => onSelectService?.(service)}
                      className="interactive-btn inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-xs font-bold text-[#04202E] hover:bg-[#F8FAFC] sm:rounded-lg"
                    >
                      <FileText className="h-3.5 w-3.5 text-[#1786B4]" />
                      Syarat &amp; Rincian
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>

                    <button
                      type="button"
                      aria-label={`Bagikan link ${service.title}`}
                      onClick={() => openShareDialog(service)}
                      className="interactive-btn inline-flex items-center justify-center gap-1.5 rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-xs font-bold text-[#04202E] hover:border-[#1786B4] hover:text-[#1786B4] sm:rounded-lg"
                    >
                      <Share2 className="h-3.5 w-3.5 text-[#1786B4]" />
                      <span>Bagikan</span>
                    </button>

                    <a
                      href={serviceWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="interactive-btn inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#1786B4] px-3.5 py-2.5 text-xs font-semibold text-white hover:bg-[#0F5E83] sm:w-auto sm:flex-1 sm:rounded-lg"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Konsultasi via WA
                    </a>
                  </div>
                </article>
              );
            })}
          </AnimatedContent>
        )}
      </section>

      {/* 3. ALUR PENGAJUAN LAYANAN JASA KJWJA */}
      <section className="border-t border-neutral-200 bg-[#F8FAFC] py-10 sm:py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-xl font-extrabold tracking-tight text-[#04202E] sm:text-2xl">
              Alur Pemesanan &amp; Konsultasi Jasa
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#2A0800]/80 sm:text-sm">
              Seluruh pengurusan SIM, STNK, dan BPKB di KJWJA diawali dengan
              pengecekan kelengkapan dokumen bersama Admin agar proses berjalan
              tertib dan transparan.
            </p>
          </div>

          {/* Mobile Horizontal Swipe (< 768px) */}
          <div className="mt-6 md:hidden">
            <div
              ref={stepsSwipeRef}
              onScroll={handleStepsScroll}
              className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 pb-3 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {HOW_IT_WORKS_STEPS.map((item) => (
                <div
                  key={`mobile-${item.step}`}
                  className="interactive-card w-[82vw] max-w-[310px] shrink-0 snap-start rounded-2xl border border-neutral-200 bg-white p-5 shadow-2xs"
                >
                  <p className="text-xs font-extrabold text-[#1786B4]">
                    {item.step}
                  </p>
                  <h3 className="mt-2 text-base font-extrabold text-[#04202E]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#2A0800]/80">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-2 flex items-center justify-center gap-1.5">
              {HOW_IT_WORKS_STEPS.map((item, idx) => {
                const isActive = idx === activeMobileStepIdx;
                return (
                  <button
                    key={`dot-step-${item.step}`}
                    type="button"
                    aria-label={`Geser ke ${item.step}`}
                    onClick={() => scrollToStepCard(idx)}
                    className={`interactive-btn h-2 rounded-full transition-all duration-200 ${
                      isActive
                        ? "w-6 bg-[#1786B4]"
                        : "w-2 bg-neutral-300 hover:bg-neutral-400"
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* Desktop Grid 3 Kolom (md+) */}
          <AnimatedContent
            stagger={0.09}
            distance={28}
            duration={0.65}
            className="mt-7 hidden gap-5 md:grid md:grid-cols-3"
          >
            {HOW_IT_WORKS_STEPS.map((item) => (
              <div
                key={item.step}
                className="interactive-card rounded-2xl border border-neutral-200 bg-white p-6"
              >
                <p className="text-xs font-extrabold text-[#1786B4]">
                  {item.step}
                </p>
                <h3 className="mt-2 text-base font-extrabold text-[#04202E]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#2A0800]/80">
                  {item.description}
                </p>
              </div>
            ))}
          </AnimatedContent>
        </div>
      </section>

      {!onShareItem && (
        <ShareItemModal
          item={localShareItem}
          onClose={() => setLocalShareItem(null)}
        />
      )}
    </main>
  );
}