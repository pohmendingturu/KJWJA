import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Search,
  ArrowUp,
  ArrowDown,
  CornerDownLeft,
  FileText,
  ShoppingBag,
  Newspaper,
  Compass,
  MessageCircle,
  X,
} from "lucide-react";
import {
  VEHICLE_SERVICES,
  KOPERASI_PRODUCTS,
  AGENDA_ITEMS,
  buildWhatsAppUrl,
} from "../data/kjwjaData";
import "./GlobalSearchModal.css";

const PAGE_ENTRIES = [
  {
    id: "page-dashboard",
    type: "page",
    title: "Beranda KJWJA",
    subtitle: "di Halaman Utama",
    keywords: "beranda home utama ringkasan layanan produk",
    targetPage: "dashboard",
  },
  {
    id: "page-biro-jasa",
    type: "page",
    title: "KJWJA Jasa (Biro Jasa Kendaraan)",
    subtitle: "di Halaman Layanan",
    keywords: "biro jasa stnk bpkb balik nama bbn sim kendaraan samsat",
    targetPage: "biro-jasa",
  },
  {
    id: "page-produk",
    type: "page",
    title: "KJWJA Produk (Katalog Koperasi)",
    subtitle: "di Halaman Produk",
    keywords: "katalog produk sembako beras konveksi kaos obat kesehatan herbal ritel",
    targetPage: "produk",
  },
  {
    id: "page-agenda",
    type: "page",
    title: "Berita & Kegiatan",
    subtitle: "di Halaman Publikasi & Dokumentasi",
    keywords: "berita kegiatan dokumentasi pelatihan kewirausahaan sosial keagamaan agenda",
    targetPage: "agenda",
  },
  {
    id: "page-profil",
    type: "page",
    title: "Profil KJWJA Koperasi Indonesia",
    subtitle: "di Halaman Profil",
    keywords: "profil sejarah mou legalitas kontak sekretariat dongkelan",
    targetPage: "profil",
  },
];

function getItemIcon(type) {
  switch (type) {
    case "service":
      return FileText;
    case "product":
      return ShoppingBag;
    case "agenda":
      return Newspaper;
    default:
      return Compass;
  }
}

export default function GlobalSearchModal({
  isOpen,
  onClose,
  onOpen,
  onNavigate,
  onQuickSearch,
  onSelectService,
  onSelectProduct,
}) {
  const [query, setQuery] = useState("");
  const [productsOnly, setProductsOnly] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const itemRefs = useRef([]);

  const allItems = useMemo(() => {
    const services = VEHICLE_SERVICES.map((srv) => ({
      id: srv.id,
      type: "service",
      title: srv.title,
      subtitle: `di KJWJA Jasa • ${srv.code}`,
      keywords: `${srv.title} ${srv.code} ${srv.summary || ""} ${srv.shortDesc || ""} ${(srv.variants || []).join(" ")}`,
      raw: srv,
    }));

    const products = KOPERASI_PRODUCTS.map((prd) => ({
      id: prd.id,
      type: "product",
      title: prd.name,
      subtitle: `di KJWJA Produk • ${prd.category}`,
      keywords: `${prd.name} ${prd.category} ${prd.summary || ""} ${prd.shortDesc || ""}`,
      raw: prd,
    }));

    const publications = AGENDA_ITEMS.map((pub) => ({
      id: pub.id,
      type: "agenda",
      title: pub.title,
      subtitle: `di Berita & Kegiatan • ${pub.category}`,
      keywords: `${pub.title} ${pub.category} ${pub.summary} ${pub.location}`,
      raw: pub,
    }));

    return [...services, ...products, ...publications, ...PAGE_ENTRIES];
  }, []);

  const trimmedQuery = query.trim();
  const hasTyped = trimmedQuery.length > 0;

  const filteredResults = useMemo(() => {
    if (!hasTyped) return [];
    const needle = trimmedQuery.toLowerCase();

    return allItems.filter((item) => {
      if (productsOnly && item.type !== "product") return false;
      return (
        item.title.toLowerCase().includes(needle) ||
        item.subtitle.toLowerCase().includes(needle) ||
        item.keywords.toLowerCase().includes(needle)
      );
    });
  }, [allItems, hasTyped, trimmedQuery, productsOnly]);

  useEffect(() => {
    setActiveIndex(0);
  }, [trimmedQuery, productsOnly]);

  useEffect(() => {
    const handleGlobalKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (isOpen) {
          onClose();
        } else {
          onOpen?.();
        }
      }
    };

    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, [isOpen, onClose, onOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;

    setQuery("");
    setActiveIndex(0);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const frame = requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    const activeEl = itemRefs.current[activeIndex];
    if (activeEl) {
      activeEl.scrollIntoView({ block: "nearest" });
    }
  }, [activeIndex]);

  const handleSelectItem = (item) => {
    onClose();

    if (item.type === "service") {
      if (onSelectService) {
        onSelectService(item.raw);
      } else {
        onNavigate?.("biro-jasa");
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (item.type === "product") {
      onQuickSearch?.("");
      if (onSelectProduct) {
        onSelectProduct(item.raw);
      } else {
        onNavigate?.("produk");
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (item.type === "agenda") {
      onNavigate?.("agenda");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (item.type === "page" && item.targetPage) {
      onNavigate?.(item.targetPage);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleFallbackCatalogSearch = () => {
    onQuickSearch?.(trimmedQuery);
    onClose();
    onNavigate?.("produk");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleKeyDown = (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
      return;
    }

    if (event.key === "ArrowDown") {
      if (filteredResults.length === 0) return;
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filteredResults.length);
      return;
    }

    if (event.key === "ArrowUp") {
      if (filteredResults.length === 0) return;
      event.preventDefault();
      setActiveIndex((prev) =>
        prev === 0 ? filteredResults.length - 1 : prev - 1
      );
      return;
    }

    if (event.key === "Enter") {
      event.preventDefault();
      if (filteredResults.length > 0 && filteredResults[activeIndex]) {
        handleSelectItem(filteredResults[activeIndex]);
      } else if (hasTyped) {
        handleFallbackCatalogSearch();
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Pencarian KJWJA Koperasi Indonesia"
      className="global-search-backdrop fixed inset-0 z-50 flex items-start justify-center bg-[#04202E]/25 px-4 pt-[12vh] backdrop-blur-md sm:pt-[15vh]"
      onClick={onClose}
    >
      <div
        className="global-search-dialog w-full max-w-xl overflow-hidden rounded-2xl border border-neutral-200/90 bg-white shadow-[0_24px_60px_-15px_rgba(4,32,46,0.28)]"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        {/* Baris Input Pencarian */}
        <div className="flex items-center gap-3 px-4 py-3.5 sm:px-5">
          <Search className="h-5 w-5 shrink-0 text-[#04202E]/45" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari layanan kendaraan, produk koperasi, atau berita & kegiatan..."
            className="w-full bg-transparent text-sm text-[#04202E] placeholder:text-[#04202E]/40 focus:outline-none sm:text-base"
          />

          {hasTyped && (
            <button
              type="button"
              aria-label="Hapus kata kunci"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[#04202E]/45 transition-colors duration-150 hover:bg-neutral-100 hover:text-[#04202E]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-md border border-neutral-200 bg-[#F8FAFC] px-2 py-1 text-xs font-medium text-[#04202E]/60 transition-colors duration-150 hover:bg-neutral-100 hover:text-[#04202E]"
          >
            esc
          </button>
        </div>

        {/* Panel Hasil Saat Pengguna Mengetik */}
        {hasTyped && (
          <div className="border-t border-neutral-100">
            <div className="px-4 pb-1.5 pt-3 text-xs font-semibold text-[#04202E]/50 sm:px-5">
              KJWJA Koperasi Indonesia
            </div>

            {filteredResults.length === 0 ? (
              <div className="px-5 py-7 text-center">
                <p className="text-sm font-semibold text-[#04202E]">
                  Tidak ada hasil untuk &ldquo;{trimmedQuery}&rdquo;
                </p>
                <p className="mt-1 text-xs text-[#04202E]/60">
                  Coba kata kunci lain atau tanyakan langsung ketersediaannya ke Admin.
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={handleFallbackCatalogSearch}
                    className="rounded-lg border border-neutral-200 bg-[#F8FAFC] px-3.5 py-2 text-xs font-semibold text-[#04202E] transition-colors duration-150 hover:bg-neutral-100"
                  >
                    Cari di KJWJA Produk
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      `Halo Admin KJWJA, saya sedang mencari informasi mengenai "${trimmedQuery}".`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#1786B4] px-3.5 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#0F5E83]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Tanya Admin via WA
                  </a>
                </div>
              </div>
            ) : (
              <ul
                role="listbox"
                className="max-h-[320px] space-y-0.5 overflow-y-auto px-2 pb-2.5 sm:px-3"
              >
                {filteredResults.map((item, index) => {
                  const IconComponent = getItemIcon(item.type);
                  const isHighlighted = index === activeIndex;

                  return (
                    <li
                      key={item.id}
                      ref={(el) => {
                        itemRefs.current[index] = el;
                      }}
                      role="option"
                      aria-selected={isHighlighted}
                    >
                      <button
                        type="button"
                        onMouseEnter={() => setActiveIndex(index)}
                        onClick={() => handleSelectItem(item)}
                        className={`flex w-full items-center gap-3.5 rounded-xl px-2.5 py-2.5 text-left transition-colors duration-150 ${
                          isHighlighted
                            ? "bg-[#E1F2FA]/65 text-[#04202E]"
                            : "text-[#04202E] hover:bg-[#F8FAFC]"
                        }`}
                      >
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors duration-150 ${
                            isHighlighted
                              ? "border-[#1786B4]/30 bg-white text-[#1786B4]"
                              : "border-neutral-200 bg-[#F8FAFC] text-[#04202E]/65"
                          }`}
                        >
                          <IconComponent className="h-4 w-4" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-semibold text-[#04202E]">
                            {item.title}
                          </span>
                          <span className="mt-0.5 block truncate text-xs text-[#04202E]/55">
                            {item.subtitle}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        )}

        {/* Bilah Petunjuk Navigasi Bawah */}
        <div className="flex items-center justify-between gap-3 border-t border-neutral-100 bg-[#F8FAFC]/80 px-4 py-2.5 text-xs text-[#04202E]/60 sm:px-5">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <kbd className="inline-flex h-5 w-5 items-center justify-center rounded border border-neutral-200 bg-white text-[#04202E]/70">
                <ArrowUp className="h-3 w-3" />
              </kbd>
              <kbd className="inline-flex h-5 w-5 items-center justify-center rounded border border-neutral-200 bg-white text-[#04202E]/70">
                <ArrowDown className="h-3 w-3" />
              </kbd>
              <span>Navigasi</span>
            </span>

            <span className="inline-flex items-center gap-1.5">
              <kbd className="inline-flex h-5 w-5 items-center justify-center rounded border border-neutral-200 bg-white text-[#04202E]/70">
                <CornerDownLeft className="h-3 w-3" />
              </kbd>
              <span>Buka</span>
            </span>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={productsOnly}
            onClick={() => {
              setProductsOnly((prev) => !prev);
              inputRef.current?.focus();
            }}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#04202E]/75 transition-colors duration-150 hover:text-[#04202E]"
          >
            <span>Produk saja</span>
            <span
              className={`relative inline-flex h-4 w-7 shrink-0 items-center rounded-full transition-colors duration-150 ${
                productsOnly ? "bg-[#1786B4]" : "bg-neutral-300"
              }`}
            >
              <span
                className={`inline-block h-3 w-3 rounded-full bg-white shadow-xs transition-transform duration-150 ${
                  productsOnly ? "translate-x-3.5" : "translate-x-0.5"
                }`}
              />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}