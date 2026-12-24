import React, { useState } from "react";
import {
  ArrowLeft,
  ShieldCheck,
  Package,
  MessageCircle,
  AlertCircle,
  Share2,
} from "lucide-react";
import { buildWhatsAppUrl } from "../data/kjwjaData";
import ShareItemModal from "../components/ShareItemModal";

export default function ProductDetailPage({ product, onBack, onShareItem }) {
  const [localShareItem, setLocalShareItem] = useState(null);

  if (!product) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
        <p className="text-base font-bold text-[#04202E]">
          Produk tidak ditemukan atau belum dipilih.
        </p>
        <button
          type="button"
          onClick={onBack}
          className="interactive-btn mt-4 inline-flex items-center gap-2 rounded-lg bg-[#1786B4] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F5E83]"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali ke Katalog Produk
        </button>
      </main>
    );
  }

  const fullDescription = product.description || product.shortDesc || "";

  const waUrl = buildWhatsAppUrl(
    `Halo Admin KJWJA, saya tertarik memesan produk "${product.name}" (Kategori: ${product.category}). Mohon informasi ketersediaan dan harganya.`
  );

  const handleOpenShare = () => {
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

  return (
    <main className="bg-white text-[#04202E]">
      <section className="border-b border-neutral-200 bg-[#F8FAFC] py-4">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <button
            type="button"
            onClick={onBack}
            className="interactive-btn inline-flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-semibold text-[#04202E] hover:bg-neutral-200/60"
          >
            <ArrowLeft className="h-4 w-4 text-[#1786B4]" />
            Kembali
          </button>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Kolom Foto Produk */}
          <div className="lg:col-span-5">
            <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-2xl border border-neutral-200 bg-[#F8FAFC]">
              {product.image ? (
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="text-center">
                  <Package className="mx-auto h-12 w-12 text-[#1786B4]" />
                  <p className="mt-2 text-xs font-medium text-[#2A0800]/70">
                    [Placeholder Foto Produk • {product.unitLabel}]
                  </p>
                </div>
              )}

              <div className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-lg border border-neutral-200/80 bg-white/95 px-2.5 py-1.5 shadow-xs backdrop-blur-xs">
                <img
                  src="/logo.svg"
                  alt="Logo KJWJA"
                  className="h-5 w-5 object-contain"
                />
                <span className="text-xs font-bold text-[#04202E]">
                  KJWJA Koperasi Indonesia
                </span>
              </div>
            </div>
          </div>

          {/* Kolom Informasi Lengkap */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#1786B4]">
                KJWJA • {product.category}
              </span>
              <h1 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#04202E] sm:text-3xl">
                {product.name}
              </h1>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-4 py-3.5">
                <div>
                  <span className="block text-xs text-[#2A0800]/70">
                    Informasi Harga
                  </span>
                  <span className="tabular-nums text-lg font-extrabold text-[#04202E]">
                    {product.priceLabel}
                  </span>
                </div>
                <div className="text-right">
                  <span className="block text-xs text-[#2A0800]/70">
                    Ketersediaan Stok
                  </span>
                  <span className="text-sm font-bold text-[#1786B4]">
                    {product.stockStatus}
                  </span>
                </div>
              </div>

              <div className="mt-6">
                <h2 className="text-sm font-bold text-[#04202E]">
                  Deskripsi Lengkap Produk
                </h2>
                <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[#2A0800]/85">
                  {fullDescription}
                </p>
              </div>

              <div
                className={`mt-6 rounded-xl border p-4 text-xs leading-relaxed ${
                  product.isHealthProduct
                    ? "border-[#1786B4]/40 bg-[#E1F2FA]/60 text-[#04202E]"
                    : "border-neutral-200 bg-white text-[#2A0800]/80"
                }`}
              >
                <div className="flex items-start gap-2">
                  {product.isHealthProduct ? (
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0F5E83]" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#1786B4]" />
                  )}
                  <div>
                    <p className="font-bold text-[#04202E]">
                      {product.isHealthProduct
                        ? "Keterangan Legalitas & Ketentuan Penjualan Produk Kesehatan"
                        : "Informasi Kemasan & Ketersediaan"}
                    </p>
                    <p className="mt-1">{product.complianceNote}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-2.5 border-t border-neutral-200 pt-5 sm:flex-row">
              <button
                type="button"
                onClick={handleOpenShare}
                className="interactive-btn inline-flex items-center justify-center gap-2 rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm font-semibold text-[#04202E] hover:border-[#1786B4] hover:text-[#1786B4] sm:rounded-lg"
              >
                <Share2 className="h-4 w-4 text-[#1786B4]" />
                <span>Bagikan</span>
              </button>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="interactive-btn inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#1786B4] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0F5E83] sm:rounded-lg"
              >
                <MessageCircle className="h-4 w-4" />
                Pesan Produk via WhatsApp Admin
              </a>
            </div>
          </div>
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