import React, { useEffect, useState } from "react";
import {
  X,
  ShieldCheck,
  Package,
  MessageCircle,
  AlertCircle,
  Share2,
} from "lucide-react";
import { buildWhatsAppUrl } from "../data/kjwjaData";
import ShareItemModal from "./ShareItemModal";

export default function ProductDetailModal({ product, onClose, onShareItem }) {
  const [localShareItem, setLocalShareItem] = useState(null);

  useEffect(() => {
    if (!product) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose?.();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [product, onClose]);

  if (!product) return null;

  const waUrl = buildWhatsAppUrl(
    `Halo Admin KJWJA, saya tertarik memesan produk "${product.name}" (Kategori: ${product.category}). Mohon informasi ketersediaan dan harganya.`
  );

  const handleOpenShare = () => {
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

  return (
    <>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
        className="modal-backdrop-enter fixed inset-0 z-50 flex items-end justify-center bg-[#04202E]/60 p-0 backdrop-blur-xs sm:items-center sm:p-4"
        onClick={onClose}
      >
        <div
          className="modal-panel-enter max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-t-3xl bg-white p-5 shadow-xl sm:rounded-2xl sm:p-8"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Indikator Geser Bottom-Sheet Khusus Mobile */}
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
                <span className="text-xs font-bold uppercase tracking-wider text-[#1786B4]">
                  KJWJA • {product.category}
                </span>
                <h2
                  id="product-modal-title"
                  className="mt-0.5 text-xl font-extrabold text-[#04202E]"
                >
                  {product.name}
                </h2>
              </div>
            </div>
            <button
              type="button"
              aria-label="Tutup detail produk"
              onClick={onClose}
              className="interactive-btn rounded-xl border border-neutral-200 p-2 text-[#04202E] hover:bg-[#F8FAFC] sm:rounded-lg"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Visual Foto Produk + Logo KJWJA */}
          <div className="relative mt-5 flex h-60 items-center justify-center overflow-hidden rounded-xl border border-neutral-200 bg-[#F8FAFC]">
            {product.image ? (
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover object-center"
              />
            ) : (
              <div className="text-center">
                <Package className="mx-auto h-10 w-10 text-[#1786B4]" />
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

          <div className="mt-5 space-y-4 text-sm">
            <div className="flex items-center justify-between rounded-xl bg-[#F8FAFC] px-4 py-3">
              <div>
                <span className="block text-xs text-[#2A0800]/70">Informasi Harga</span>
                <span className="font-bold text-[#04202E]">{product.priceLabel}</span>
              </div>
              <div className="text-right">
                <span className="block text-xs text-[#2A0800]/70">Ketersediaan Stok</span>
                <span className="font-bold text-[#1786B4]">{product.stockStatus}</span>
              </div>
            </div>

            <p className="leading-relaxed text-[#2A0800]/85">{product.shortDesc}</p>

            {/* Slot Legalitas / Keterangan Mutu */}
            <div
              className={`rounded-xl border p-4 text-xs leading-relaxed ${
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

          <div className="mt-7 flex flex-col justify-end gap-2.5 border-t border-neutral-200 pt-5 sm:flex-row">
            <button
              type="button"
              onClick={onClose}
              className="interactive-btn rounded-xl border border-neutral-300 px-4 py-2.5 text-sm font-semibold text-[#04202E] hover:bg-[#F8FAFC] sm:rounded-lg"
            >
              Kembali
            </button>
            <button
              type="button"
              onClick={handleOpenShare}
              className="interactive-btn inline-flex items-center justify-center gap-2 rounded-xl border border-neutral-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#04202E] hover:border-[#1786B4] hover:text-[#1786B4] sm:rounded-lg"
            >
              <Share2 className="h-4 w-4 text-[#1786B4]" />
              <span>Bagikan</span>
            </button>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="interactive-btn inline-flex items-center justify-center gap-2 rounded-xl bg-[#1786B4] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0F5E83] sm:rounded-lg"
            >
              <MessageCircle className="h-4 w-4" />
              Pesan Produk via WhatsApp Admin
            </a>
          </div>
        </div>
      </div>

      {!onShareItem && (
        <ShareItemModal
          item={localShareItem}
          onClose={() => setLocalShareItem(null)}
        />
      )}
    </>
  );
}