import React, { useState, useMemo, useEffect } from "react";
import {
  CalendarDays,
  MapPin,
  MessageCircle,
  Search,
  ArrowRight,
  Share2,
  X,
} from "lucide-react";
import { AGENDA_ITEMS, buildWhatsAppUrl } from "../data/kjwjaData";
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
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [query, setQuery] = useState("");
  const [activePublication, setActivePublication] = useState(() => {
    if (!initialPublicationId) return null;
    return (
      AGENDA_ITEMS.find((item) => item.id === initialPublicationId) || null
    );
  });
  const [localShareItem, setLocalShareItem] = useState(null);

  useEffect(() => {
    if (!initialPublicationId) return;
    const found =
      AGENDA_ITEMS.find((item) => item.id === initialPublicationId) || null;
    if (found) {
      setActivePublication(found);
    }
  }, [initialPublicationId]);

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
    return AGENDA_ITEMS.filter((item) => {
      const matchCategory =
        selectedCategory === "Semua" || item.category === selectedCategory;
      const matchQuery =
        !needle ||
        item.title.toLowerCase().includes(needle) ||
        item.summary.toLowerCase().includes(needle) ||
        item.location.toLowerCase().includes(needle);
      return matchCategory && matchQuery;
    });
  }, [selectedCategory, query]);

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

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [activePublication]);

  return (
    <main className="bg-white text-[#04202E]">
      <section className="border-b border-neutral-200 bg-[#04202E] py-12 text-white">
        <AnimatedContent
          trigger="mount"
          distance={32}
          duration={0.7}
          className="mx-auto max-w-6xl px-4 sm:px-6"
        >
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Berita & Kegiatan
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
            Ruang publikasi rutin untuk dokumentasi acara pelatihan kewirausahaan dan kegiatan sosial/keagamaan anggota.
          </p>
        </AnimatedContent>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        {/* Filter & Pencarian */}
        <AnimatedContent trigger="mount" distance={28} duration={0.65} delay={0.08}>
          <div className="flex flex-col justify-between gap-4 rounded-xl border border-neutral-200 bg-[#F8FAFC] p-4 sm:flex-row sm:items-center">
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

            <div className="flex items-center gap-2">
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

        {/* Daftar Publikasi Berita & Kegiatan */}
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
                className="mt-4 rounded-lg bg-[#1786B4] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#0F5E83]"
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
            className="mt-8 grid gap-6 md:grid-cols-2"
          >
            {filteredPublications.map((item) => {
              const inquiryWaUrl = buildWhatsAppUrl(
                `Halo Admin KJWJA, saya ingin menanyakan informasi terkait kegiatan "${item.title}".`
              );

              return (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs transition-colors duration-150 hover:border-[#1786B4] sm:p-6"
                >
                  <div>
                    {/* Foto Dokumentasi Acara */}
                    <button
                      type="button"
                      aria-label={`Lihat dokumentasi ${item.title}`}
                      onClick={() => setActivePublication(item)}
                      className="group block h-52 w-full overflow-hidden rounded-xl border border-neutral-200 bg-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#1786B4]"
                    >
                      <img
                        src={item.photoUrl}
                        alt={item.photoAlt || item.title}
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition-transform duration-200 group-hover:scale-[1.02]"
                      />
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

                    <h2 className="mt-3 text-lg font-extrabold leading-snug text-[#04202E]">
                      {item.title}
                    </h2>

                    <p className="mt-2 text-sm leading-relaxed text-[#2A0800]/80">
                      {item.summary}
                    </p>

                    <div className="mt-3.5 flex items-start gap-1.5 text-xs text-[#2A0800]/75">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1786B4]" />
                      <span>{item.location}</span>
                    </div>
                  </div>

                  {/* Aksi Kartu */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2.5 border-t border-neutral-100 pt-4">
                    <button
                      type="button"
                      onClick={() => setActivePublication(item)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1786B4] transition-colors duration-150 hover:text-[#0F5E83]"
                    >
                      Baca Dokumentasi
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label={`Bagikan link ${item.title}`}
                        onClick={() => openShareDialog(item)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 px-3 py-1.5 text-xs font-semibold text-[#04202E] transition-colors duration-150 hover:border-[#1786B4] hover:text-[#1786B4]"
                      >
                        <Share2 className="h-3.5 w-3.5 text-[#1786B4]" />
                        <span>Bagikan</span>
                      </button>

                      <a
                        href={inquiryWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 px-3 py-1.5 text-xs font-semibold text-[#04202E] transition-colors duration-150 hover:border-[#1786B4] hover:text-[#1786B4]"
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#04202E]/60 p-4"
          onClick={handleClosePublication}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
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
                    className="mt-2 text-xl font-extrabold leading-snug text-[#04202E]"
                  >
                    {activePublication.title}
                  </h2>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#2A0800]/75">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#1786B4]" />
                    {activePublication.location}
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Tutup dokumentasi"
                onClick={handleClosePublication}
                className="rounded-lg border border-neutral-200 p-2 text-[#04202E] transition-colors duration-150 hover:bg-[#F8FAFC]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <figure className="mt-5 overflow-hidden rounded-xl border border-neutral-200 bg-[#F8FAFC]">
              <img
                src={activePublication.photoUrl}
                alt={activePublication.photoAlt || activePublication.title}
                className="max-h-[360px] w-full object-cover object-center"
              />
              {activePublication.photoCaption && (
                <figcaption className="border-t border-neutral-200/80 px-4 py-2.5 text-xs font-medium text-[#04202E]/70">
                  {activePublication.photoCaption}
                </figcaption>
              )}
            </figure>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#2A0800]/85">
              {activePublication.content.map((paragraph, index) => (
                <p key={`${activePublication.id}-p-${index}`}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-7 flex flex-col justify-end gap-2.5 border-t border-neutral-200 pt-5 sm:flex-row">
              <button
                type="button"
                onClick={handleClosePublication}
                className="rounded-lg border border-neutral-300 px-5 py-2.5 text-sm font-semibold text-[#04202E] transition-colors duration-150 hover:bg-[#F8FAFC]"
              >
                Tutup
              </button>
              <button
                type="button"
                onClick={() => openShareDialog(activePublication)}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-neutral-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#04202E] transition-colors duration-150 hover:border-[#1786B4] hover:text-[#1786B4]"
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
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1786B4] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0F5E83]"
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