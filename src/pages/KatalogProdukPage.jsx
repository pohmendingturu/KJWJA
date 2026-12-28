import React, { useEffect, useMemo, useState } from "react";
import {
  Search,
  ShoppingBag,
  MessageCircle,
  Eye,
  ShieldCheck,
  X,
  Share2,
} from "lucide-react";
import {
  KOPERASI_PRODUCTS,
  PRODUCT_CATEGORIES,
  buildWhatsAppUrl,
} from "../data/kjwjaData";
import { fetchProducts } from "../lib/kjwjaApi";
import AnimatedContent from "../components/AnimatedContent";
import ShareItemModal from "../components/ShareItemModal";

export default function KatalogProdukPage({
  onSelectProduct,
  initialSearch = "",
  onShareItem,
}) {
  const [products, setProducts] = useState(KOPERASI_PRODUCTS);
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [localShareItem, setLocalShareItem] = useState(null);

  useEffect(() => {
    let isMounted = true;
    fetchProducts()
      .then((data) => {
        if (isMounted) {
          setProducts(data || []);
        }
      })
      .catch(() => {});

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    setSearchTerm(initialSearch);
  }, [initialSearch]);

  const openShareDialog = (product) => {
    const payload = {
      type: "produk",
      id: product.id,
      title: product.name,
      subtitle: product.category,
      description: product.summary || product.shortDesc,
      image: product.image,
      priceOrBadge: product.priceLabel,
    };
    if (typeof onShareItem === "function") {
      onShareItem(payload);
    } else {
      setLocalShareItem(payload);
    }
  };

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchCategory =
        selectedCategory === "Semua" || product.category === selectedCategory;
      const needle = searchTerm.trim().toLowerCase();
      const matchQuery =
        !needle ||
        product.name.toLowerCase().includes(needle) ||
        product.category.toLowerCase().includes(needle) ||
        (product.summary || "").toLowerCase().includes(needle) ||
        (product.shortDesc || "").toLowerCase().includes(needle);
      return matchCategory && matchQuery;
    });
  }, [products, searchTerm, selectedCategory]);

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
            KJWJA Produk — Katalog Produk Koperasi
          </h1>
          <p className="mt-2.5 max-w-2xl text-xs leading-relaxed text-white/80 sm:mt-3 sm:text-base">
            Produk buatan unit usaha KJWJA Koperasi Indonesia meliputi makanan, minuman, produk kesehatan berizin, dan kebutuhan usaha lainnya.
          </p>
        </AnimatedContent>
      </section>

      <section className="mx-auto max-w-6xl px-3 py-6 sm:px-6 sm:py-10">
        {/* Pil Filter Kategori Geser Horizontal Khusus Mobile (< 640px) */}
        <div
          role="tablist"
          aria-label="Filter kategori produk mobile"
          className="-mx-3 mb-3.5 flex flex-nowrap items-center gap-2 overflow-x-auto px-3 pb-1 [-ms-overflow-style:none] [scrollbar-width:none] sm:hidden [&::-webkit-scrollbar]:hidden"
        >
          {PRODUCT_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={`mobile-cat-${category}`}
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

        {/* Bar Pencarian & Filter Kategori Produk */}
        <AnimatedContent trigger="mount" distance={28} duration={0.65} delay={0.08}>
          <div className="flex flex-col justify-between gap-3 rounded-xl border border-neutral-200 bg-[#F8FAFC] p-3.5 sm:flex-row sm:items-center sm:gap-4 sm:p-4">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#04202E]/45" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Cari nama produk makanan, minuman, kesehatan, atau lainnya..."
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

            <div className="hidden items-center gap-2 sm:flex">
              <label
                htmlFor="product-category-select"
                className="text-xs font-bold text-[#04202E]"
              >
                Kategori:
              </label>
              <select
                id="product-category-select"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="rounded-lg border border-neutral-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#04202E] focus:border-[#1786B4] focus:outline-none"
              >
                {PRODUCT_CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </AnimatedContent>

        {/* Grid Katalog Produk: 2 kolom ala Shopee di HP, Masonry di Desktop */}
        {filteredProducts.length === 0 ? (
          <AnimatedContent trigger="mount" distance={24} duration={0.5}>
            <div className="mt-10 rounded-2xl border border-neutral-200 p-10 text-center">
              <p className="text-base font-bold text-[#04202E]">
                Produk tidak ditemukan
              </p>
              <p className="mt-1 text-sm text-[#2A0800]/70">
                Ubah kata kunci pencarian atau pilih kategori "Semua".
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("Semua");
                }}
                className="interactive-btn mt-4 rounded-lg bg-[#1786B4] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F5E83]"
              >
                Reset Pencarian
              </button>
            </div>
          </AnimatedContent>
        ) : (
          <AnimatedContent
            key={selectedCategory}
            stagger={0.08}
            distance={42}
            duration={0.7}
            className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-8 sm:block sm:columns-2 sm:gap-6 sm:space-y-6 lg:columns-3"
          >
            {filteredProducts.map((product) => {
              const orderWaUrl = buildWhatsAppUrl(
                `Halo Admin KJWJA, saya ingin memesan atau menanyakan stok "${product.name}".`
              );
              const cardSummary = product.summary || product.shortDesc || "";
              const hasDiscount =
                product.discountPercent != null &&
                Number(product.discountPercent) > 0;

              return (
                <article
                  key={product.id}
                  className="interactive-card flex flex-col overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-xs hover:border-[#1786B4]/60 hover:shadow-md sm:break-inside-avoid sm:rounded-2xl sm:p-5"
                >
                  <div className="flex flex-1 flex-col">
                    <button
                      type="button"
                      onClick={() => onSelectProduct?.(product)}
                      className="group relative block aspect-square w-full overflow-hidden bg-[#F8FAFC] text-center transition-colors duration-150 sm:aspect-auto sm:rounded-xl sm:border sm:border-neutral-200 sm:hover:border-[#1786B4]"
                    >
                      {product.image ? (
                        <img
                          src={product.image}
                          alt={product.name}
                          loading="lazy"
                          className={`block h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02] sm:h-auto ${
                            product.isSoldOut ? "opacity-60 grayscale" : ""
                          }`}
                        />
                      ) : (
                        <div className="flex aspect-square w-full flex-col items-center justify-center p-4 sm:p-6">
                          <ShoppingBag className="h-7 w-7 text-[#1786B4] sm:h-8 sm:w-8" />
                          <span className="mt-2 text-[11px] font-medium text-[#2A0800]/65 sm:text-xs">
                            [Placeholder Foto Produk]
                          </span>
                        </div>
                      )}

                      {hasDiscount && !product.isSoldOut && (
                        <span className="tabular-nums absolute right-1.5 top-1.5 rounded bg-[#E1F2FA] px-1.5 py-0.5 text-[11px] font-extrabold text-[#0F5E83] shadow-xs sm:hidden">
                          -{product.discountPercent}%
                        </span>
                      )}

                      {product.isSoldOut && (
                        <span className="absolute inset-x-0 bottom-0 bg-[#04202E]/75 py-1 text-center text-[11px] font-bold text-white sm:hidden">
                          Habis
                        </span>
                      )}
                    </button>

                    <div className="flex flex-1 flex-col p-2.5 sm:p-0">
                      <div className="hidden items-center justify-between gap-2 text-xs sm:mt-4 sm:flex">
                        <span className="font-bold text-[#1786B4]">
                          {product.category}
                        </span>
                        <span className="font-semibold text-[#0F5E83]">
                          {product.stockStatus}
                        </span>
                      </div>

                      <h2
                        onClick={() => onSelectProduct?.(product)}
                        className="line-clamp-2 cursor-pointer text-[13px] font-semibold leading-snug text-[#04202E] sm:mt-1.5 sm:line-clamp-none sm:text-base sm:font-extrabold"
                      >
                        {product.name}
                      </h2>

                      <div className="mt-auto pt-1.5 sm:mt-1 sm:pt-0">
                        <p className="tabular-nums text-[14px] font-extrabold text-[#1786B4] sm:text-sm sm:font-bold sm:text-[#04202E]">
                          {product.priceLabel}
                        </p>
                        <div className="mt-1 flex items-center justify-between gap-1 text-[11px] sm:hidden">
                          <span className="truncate font-medium text-[#04202E]/65">
                            {product.stockStatus}
                          </span>
                          <button
                            type="button"
                            aria-label={`Bagikan link ${product.name}`}
                            onClick={() => openShareDialog(product)}
                            className="shrink-0 rounded p-1 text-[#04202E]/55 hover:bg-[#F8FAFC] hover:text-[#1786B4]"
                          >
                            <Share2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      <p className="mt-2 hidden line-clamp-2 text-xs leading-relaxed text-[#2A0800]/75 sm:block">
                        {cardSummary}
                      </p>

                      {product.isHealthProduct && (
                        <div className="mt-3 hidden items-start gap-1.5 rounded-lg bg-[#E1F2FA]/60 p-2.5 text-xs text-[#0F5E83] sm:flex">
                          <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                          <span>{product.complianceNote}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mt-5 hidden flex-col gap-2 border-t border-neutral-100 pt-3.5 sm:flex">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectProduct?.(product)}
                        className="interactive-btn inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-3 py-2 text-xs font-bold text-[#04202E] hover:bg-[#F8FAFC]"
                      >
                        <Eye className="h-3.5 w-3.5 text-[#1786B4]" />
                        Detail
                      </button>

                      <button
                        type="button"
                        aria-label={`Bagikan link ${product.name}`}
                        onClick={() => openShareDialog(product)}
                        className="interactive-btn inline-flex items-center justify-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-3 py-2 text-xs font-bold text-[#04202E] hover:border-[#1786B4] hover:text-[#1786B4]"
                      >
                        <Share2 className="h-3.5 w-3.5 text-[#1786B4]" />
                        <span>Bagikan</span>
                      </button>
                    </div>

                    <a
                      href={orderWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="interactive-btn inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#1786B4] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0F5E83]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Pesan via WA
                    </a>
                  </div>
                </article>
              );
            })}
          </AnimatedContent>
        )}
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