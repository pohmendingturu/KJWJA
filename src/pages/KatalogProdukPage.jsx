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
import AnimatedContent from "../components/AnimatedContent";
import ShareItemModal from "../components/ShareItemModal";

export default function KatalogProdukPage({
  onSelectProduct,
  initialSearch = "",
  onShareItem,
}) {
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [localShareItem, setLocalShareItem] = useState(null);

  useEffect(() => {
    setSearchTerm(initialSearch);
  }, [initialSearch]);

  const openShareDialog = (product) => {
    const payload = {
      type: "produk",
      id: product.id,
      title: product.name,
      subtitle: product.category,
      description: product.shortDesc,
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
    return KOPERASI_PRODUCTS.filter((product) => {
      const matchCategory =
        selectedCategory === "Semua" || product.category === selectedCategory;
      const needle = searchTerm.trim().toLowerCase();
      const matchQuery =
        !needle ||
        product.name.toLowerCase().includes(needle) ||
        product.category.toLowerCase().includes(needle) ||
        product.shortDesc.toLowerCase().includes(needle);
      return matchCategory && matchQuery;
    });
  }, [searchTerm, selectedCategory]);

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
            KJWJA Produk — Katalog Produk Koperasi
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
            Produk buatan unit usaha KJWJA Koperasi Indonesia meliputi makanan, minuman, produk kesehatan berizin, dan kebutuhan usaha lainnya.
          </p>
        </AnimatedContent>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        {/* Bar Pencarian & Filter Kategori Produk */}
        <AnimatedContent trigger="mount" distance={28} duration={0.65} delay={0.08}>
          <div className="flex flex-col justify-between gap-4 rounded-xl border border-neutral-200 bg-[#F8FAFC] p-4 sm:flex-row sm:items-center">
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

            <div className="flex items-center gap-2">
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

        {/* Grid Katalog Produk */}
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
                className="mt-4 rounded-lg bg-[#1786B4] px-4 py-2 text-xs font-semibold text-white"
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
            className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {filteredProducts.map((product) => {
              const orderWaUrl = buildWhatsAppUrl(
                `Halo Admin KJWJA, saya ingin memesan atau menanyakan stok "${product.name}".`
              );

              return (
                <article
                  key={product.id}
                  className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs transition-shadow duration-150 hover:shadow-md"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => onSelectProduct?.(product)}
                      className="group relative flex h-44 w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-neutral-200 bg-[#F8FAFC] text-center transition-colors duration-150 hover:border-[#1786B4]"
                    >
                      {product.image ? (
                        <img
                          src={product.image}
                          alt={product.name}
                          loading="lazy"
                          className="h-full w-full object-cover object-center transition-transform duration-200 group-hover:scale-105"
                        />
                      ) : (
                        <>
                          <ShoppingBag className="h-8 w-8 text-[#1786B4]" />
                          <span className="mt-2 text-xs font-medium text-[#2A0800]/65">
                            [Placeholder Foto Produk]
                          </span>
                        </>
                      )}
                    </button>

                    <div className="mt-4 flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-[#1786B4]">
                        {product.category}
                      </span>
                      <span className="font-semibold text-[#0F5E83]">
                        {product.stockStatus}
                      </span>
                    </div>

                    <h2 className="mt-1.5 text-base font-extrabold leading-snug text-[#04202E]">
                      {product.name}
                    </h2>

                    <p className="mt-1 tabular-nums text-sm font-bold text-[#04202E]">
                      {product.priceLabel}
                    </p>

                    <p className="mt-2 text-xs leading-relaxed text-[#2A0800]/75">
                      {product.shortDesc}
                    </p>

                    {product.isHealthProduct && (
                      <div className="mt-3 flex items-start gap-1.5 rounded-lg bg-[#E1F2FA]/60 p-2.5 text-xs text-[#0F5E83]">
                        <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        <span>{product.complianceNote}</span>
                      </div>
                    )}
                  </div>

                  <div className="mt-5 flex flex-col gap-2 border-t border-neutral-100 pt-3.5">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectProduct?.(product)}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-3 py-2 text-xs font-bold text-[#04202E] transition-colors duration-150 hover:bg-[#F8FAFC]"
                      >
                        <Eye className="h-3.5 w-3.5 text-[#1786B4]" />
                        Detail
                      </button>

                      <button
                        type="button"
                        aria-label={`Bagikan link ${product.name}`}
                        onClick={() => openShareDialog(product)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-3 py-2 text-xs font-bold text-[#04202E] transition-colors duration-150 hover:border-[#1786B4] hover:text-[#1786B4]"
                      >
                        <Share2 className="h-3.5 w-3.5 text-[#1786B4]" />
                        <span>Bagikan</span>
                      </button>
                    </div>

                    <a
                      href={orderWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#1786B4] px-3.5 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#0F5E83]"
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