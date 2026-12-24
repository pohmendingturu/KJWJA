import React, { useState, useMemo, useEffect, useRef } from "react";
import {
  CalendarDays,
  MapPin,
  MessageCircle,
  Search,
  ArrowRight,
  Share2,
  X,
} from "lucide-react";
import gsap from "gsap";
import { AGENDA_ITEMS, buildWhatsAppUrl } from "../data/kjwjaData";
import { fetchAgendaItems } from "../lib/kjwjaApi";
import AnimatedContent from "../components/AnimatedContent";
import ShareItemModal from "../components/ShareItemModal";

const PUBLICATION_CATEGORIES = [
  "Semua",
  "Pelatihan Kewirausahaan",
  "Sosial & Keagamaan",
  "Kelembagaan Koperasi",
];

export default function AgendaPage({
  initialPublicationId = null,
  onClearInitialPublication,
  onShareItem,
}) {
  const [agendaItems, setAgendaItems] = useState(AGENDA_ITEMS);
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [query, setQuery] = useState("");
  const [activePublication, setActivePublication] = useState(() => {
    if (!initialPublicationId) return null;
    return (
      AGENDA_ITEMS.find((item) => item.id === initialPublicationId) || null
    );
  });
  const [localShareItem, setLocalShareItem] = useState(null);
  const modalSheetRef = useRef(null);

  useEffect(() => {
    let isMounted = true;
    fetchAgendaItems()
      .then((data) => {
        if (isMounted) {
          setAgendaItems(data || []);
        }
      })
      .catch(() => {});

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!initialPublicationId) return;
    const found =
      agendaItems.find((item) => item.id === initialPublicationId) || null;
    if (found) {
      setActivePublication(found);
    }
  }, [initialPublicationId, agendaItems]);

  const handleClosePublication = () => {
    setActivePublication(null);
    onClearInitialPublication?.();
  };

  const openShareDialog = (publication) => {
    if (!publication) return;
    const payload = {
      type: "berita",
      id: publication.id,
      title: publication.title,
      subtitle: publication.category || "Berita & Kegiatan",
      description: publication.summary,
      image: publication.photoUrl,
      priceOrBadge: publication.dateLabel,
    };
    if (typeof onShareItem === "function") {
      onShareItem(payload);
    } else {
      setLocalShareItem(payload);
    }
  };

  const filteredPublications = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return agendaItems.filter((item) => {
      const matchCategory =
        selectedCategory === "Semua" || item.category === selectedCategory;
      const matchQuery =
        !needle ||
        item.title.toLowerCase().includes(needle) ||
        item.summary.toLowerCase().includes(needle) ||
        (item.location || "").toLowerCase().includes(needle);
      return matchCategory && matchQuery;
    });
  }, [agendaItems, selectedCategory, query]);

  useEffect(() => {
    if (!activePublication) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        handleClosePublication();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    const sheetEl = modalSheetRef.current;
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let ctx;
    if (sheetEl && !prefersReducedMotion) {
      ctx = gsap.context(() => {
        gsap.fromTo(
          sheetEl,
          { y: 36, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.35, ease: "power3.out" }
        );
      });
    }

    return () => {
      if (ctx) ctx.revert();
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [activePublication]);

  return (
    <main className="bg-white text-[#04202E]">
      <section className="border-b border-neutral-200 bg-[#04202E] py-10 text-white sm:py-12">
        <AnimatedContent
          trigger="mount"
          distance={32}
          duration={0.7}
          className="mx-auto max-w-6xl px-4 sm:px-6"
        >
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-4xl">
            Berita & Kegiatan
          </h1>
          <p className="mt-2.5 max-w-2xl text-xs leading-relaxed text-white/80 sm:mt-3 sm:text-base">
            Ruang publikasi rutin untuk dokumentasi acara pelatihan kewirausahaan dan kegiatan sosial/keagamaan anggota.
          </p>
        </AnimatedContent>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        {/* Pil Filter Kategori Geser Horizontal Khusus Mobile (< 640px) */}
        <div
          role="tablist"
          aria-label="Filter kategori berita mobile"
          className="-mx-4 mb-3.5 flex flex-nowrap items-center gap-2 overflow-x-auto px-4 pb-1 [-ms-overflow-style:none] [scrollbar-width:none] sm:hidden [&::-webkit-scrollbar]:hidden"
        >
          {PUBLICATION_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={`mobile-pub-${category}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`interactive-btn shrink-0 rounded-full px-4 py-2 text-xs font-bold ${
                  isActive
                    ? "bg-[#04202E] text-white"
                    : "border border-neutral-200 bg-[#F8FAFC] text-[#04202E]/75"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Filter & Pencarian */}
        <AnimatedContent trigger="mount" distance={28} duration={0.65} delay={0.08}>
          <div className="flex flex-col justify-between gap-3 rounded-xl border border-neutral-200 bg-[#F8FAFC] p-3.5 sm:flex-row sm:items-center sm:gap-4 sm:p-4">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#2A0800]/50" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari dokumentasi pelatihan, kegiatan sosial, atau keagamaan..."
                className="w-full rounded-lg border border-neutral-300 bg-white py-2.5 pl-10 pr-4 text-sm text-[#04202E] focus:border-[#1786B4] focus:outline-none"
              />
            </div>

            <div className="hidden items-center gap-2 sm:flex">
              <label
                htmlFor="publication-category-select"
                className="text-xs font-bold text-[#04202E]"
              >
                Kategori:
              </label>
              <select
                id="publication-category-select"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="rounded-lg border border-neutral-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#04202E] focus:border-[#1786B4] focus:outline-none"
              >
                {PUBLICATION_CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </AnimatedContent>

        {/* Daftar Publikasi Berita & Kegiatan (Asimetris / Masonry sesuai ukuran asli foto) */}
        {filteredPublications.length === 0 ? (
          <AnimatedContent trigger="mount" distance={24} duration={0.5}>
            <div className="mt-10 rounded-2xl border border-neutral-200 p-10 text-center">
              <p className="text-base font-bold text-[#04202E]">
                Dokumentasi kegiatan tidak ditemukan
              </p>
              <p className="mt-1 text-sm text-[#2A0800]/70">
                Ubah kata kunci pencarian atau pilih kategori &ldquo;Semua&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setSelectedCategory("Semua");
                }}
                className="interactive-btn mt-4 rounded-lg bg-[#1786B4] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F5E83]"
              >
                Reset Filter
              </button>
            </div>
          </AnimatedContent>
        ) : (
          <AnimatedContent
            key={selectedCategory}
            stagger={0.09}
            distance={40}
            duration={0.7}
            className="mt-6 columns-1 gap-5 space-y-5 sm:mt-8 sm:gap-6 sm:space-y-6 md:columns-2"
          >
            {filteredPublications.map((item) => {
              const inquiryWaUrl = buildWhatsAppUrl(
                `Halo Admin KJWJA, saya ingin menanyakan informasi terkait kegiatan "${item.title}".`
              );

              return (
                <article
                  key={item.id}
                  className="interactive-card break-inside-avoid rounded-2xl border border-neutral-200 bg-white p-4 shadow-xs hover:border-[#1786B4] hover:shadow-md sm:p-6"
                >
                  <div>
                    {/* Foto Dokumentasi Acara (Rasio Asli Foto) */}
                    <button
                      type="button"
                      aria-label={`Lihat dokumentasi ${item.title}`}
                      onClick={() => setActivePublication(item)}
                      className="group block w-full overflow-hidden rounded-xl border border-neutral-200 bg-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#1786B4]"
                    >
                      {item.photoUrl ? (
                        <img
                          src={item.photoUrl}
                          alt={item.photoAlt || item.title}
                          loading="lazy"
                          className="block h-auto w-full transition-transform duration-200 group-hover:scale-[1.02]"
                        />
                      ) : (
                        <div className="flex aspect-video w-full items-center justify-center">
                          <CalendarDays className="h-8 w-8 text-[#1786B4]" />
                        </div>
                      )}
                    </button>

                    {/* Metadata Kategori & Tanggal */}
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="rounded-md bg-[#E1F2FA] px-2.5 py-1 font-bold text-[#0F5E83]">
                        {item.category}
                      </span>
                      <span className="inline-flex items-center gap-1.5 tabular-nums font-medium text-[#2A0800]/65">
                        <CalendarDays className="h-3.5 w-3.5 text-[#1786B4]" />
                        {item.dateLabel}
                      </span>
                    </div>

                    <h2 className="mt-3 text-base font-extrabold leading-snug text-[#04202E] sm:text-lg">
                      {item.title}
                    </h2>

                    <p className="mt-2 text-xs leading-relaxed text-[#2A0800]/80 sm:text-sm">
                      {item.summary}
                    </p>

                    {item.location && (
                      <div className="mt-3.5 flex items-start gap-1.5 text-xs text-[#2A0800]/75">
                        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1786B4]" />
                        <span>{item.location}</span>
                      </div>
                    )}
                  </div>

                  {/* Aksi Kartu */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2.5 border-t border-neutral-100 pt-4">
                    <button
                      type="button"
                      onClick={() => setActivePublication(item)}
                      className="interactive-btn inline-flex items-center gap-1.5 text-xs font-bold text-[#1786B4] hover:text-[#0F5E83]"
                    >
                      Baca Dokumentasi
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label={`Bagikan link ${item.title}`}
                        onClick={() => openShareDialog(item)}
                        className="interactive-btn inline-flex items-center gap-1.5 rounded-xl border border-neutral-200 px-3 py-1.5 text-xs font-semibold text-[#04202E] hover:border-[#1786B4] hover:text-[#1786B4] sm:rounded-lg"
                      >
                        <Share2 className="h-3.5 w-3.5 text-[#1786B4]" />
                        <span>Bagikan</span>
                      </button>

                      <a
                        href={inquiryWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="interactive-btn inline-flex items-center gap-1.5 rounded-xl border border-neutral-200 px-3 py-1.5 text-xs font-semibold text-[#04202E] hover:border-[#1786B4] hover:text-[#1786B4] sm:rounded-lg"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-[#1786B4]" />
                        Info via WA
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </AnimatedContent>
        )}
      </section>

      {/* Modal Dokumentasi Lengkap */}
      {activePublication && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="publication-modal-title"
          className="modal-backdrop-enter fixed inset-0 z-50 flex items-end justify-center bg-[#04202E]/60 p-0 backdrop-blur-xs sm:items-center sm:p-4"
          onClick={handleClosePublication}
        >
          <div
            ref={modalSheetRef}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white p-5 shadow-xl sm:rounded-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              aria-hidden="true"
              className="mx-auto mb-3.5 h-1.5 w-12 rounded-full bg-neutral-300 sm:hidden"
            />

            <div className="flex items-start justify-between gap-4 border-b border-neutral-200 pb-4">
              <div className="flex items-start gap-3">
                <img
                  src="/logo.svg"
                  alt="Logo KJWJA Koperasi Indonesia"
                  className="mt-0.5 h-9 w-9 shrink-0 rounded-lg border border-neutral-200 bg-white object-contain p-1"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-md bg-[#E1F2FA] px-2.5 py-0.5 font-bold text-[#0F5E83]">
                      {activePublication.category}
                    </span>
                    <span className="tabular-nums text-[#2A0800]/70">
                      {activePublication.dateLabel}
                    </span>
                  </div>
                  <h2
                    id="publication-modal-title"
                    className="mt-2 text-lg font-extrabold leading-snug text-[#04202E] sm:text-xl"
                  >
                    {activePublication.title}
                  </h2>
                  {activePublication.location && (
                    <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#2A0800]/75">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#1786B4]" />
                      {activePublication.location}
                    </p>
                  )}
                </div>
              </div>
              <button
                type="button"
                aria-label="Tutup dokumentasi"
                onClick={handleClosePublication}
                className="interactive-btn rounded-xl border border-neutral-200 p-2 text-[#04202E] hover:bg-[#F8FAFC] sm:rounded-lg"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {activePublication.photoUrl && (
              <figure className="mt-5 overflow-hidden rounded-xl border border-neutral-200 bg-[#F8FAFC]">
                <img
                  src={activePublication.photoUrl}
                  alt={activePublication.photoAlt || activePublication.title}
                  className="block h-auto w-full"
                />
                {activePublication.photoCaption && (
                  <figcaption className="border-t border-neutral-200/80 px-4 py-2.5 text-xs font-medium text-[#04202E]/70">
                    {activePublication.photoCaption}
                  </figcaption>
                )}
              </figure>
            )}

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#2A0800]/85">
              {(activePublication.content || [activePublication.summary]).map(
                (paragraph, index) => (
                  <p key={`${activePublication.id}-p-${index}`}>{paragraph}</p>
                )
              )}
            </div>

            <div className="mt-7 flex flex-col justify-end gap-2.5 border-t border-neutral-200 pt-5 sm:flex-row">
              <button
                type="button"
                onClick={handleClosePublication}
                className="interactive-btn rounded-xl border border-neutral-300 px-5 py-2.5 text-sm font-semibold text-[#04202E] hover:bg-[#F8FAFC] sm:rounded-lg"
              >
                Tutup
              </button>
              <button
                type="button"
                onClick={() => openShareDialog(activePublication)}
                className="interactive-btn inline-flex items-center justify-center gap-2 rounded-xl border border-neutral-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#04202E] hover:border-[#1786B4] hover:text-[#1786B4] sm:rounded-lg"
              >
                <Share2 className="h-4 w-4 text-[#1786B4]" />
                <span>Bagikan</span>
              </button>
              <a
                href={buildWhatsAppUrl(
                  `Halo Admin KJWJA, saya ingin bertanya lebih lanjut terkait dokumentasi "${activePublication.title}".`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="interactive-btn inline-flex items-center justify-center gap-2 rounded-xl bg-[#1786B4] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0F5E83] sm:rounded-lg"
              >
                <MessageCircle className="h-4 w-4" />
                Tanya Admin via WA
              </a>
            </div>
          </div>
        </div>
      )}

      {!onShareItem && (
        <ShareItemModal
          item={localShareItem}
          onClose={() => setLocalShareItem(null)}
        />
      )}
    </main>
  );
}