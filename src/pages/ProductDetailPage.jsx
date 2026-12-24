import React, { useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Minus,
  Package,
  Plus,
  Share2,
  ShieldCheck,
  Tag,
  X,
} from "lucide-react";
import { buildWhatsAppUrl } from "../data/kjwjaData";
import ShareItemModal from "../components/ShareItemModal";

function formatRupiah(num) {
  const n = Math.max(0, Math.round(Number(num) || 0));
  return `Rp ${n.toLocaleString("id-ID")}`;
}

function parsePriceNumber(value) {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  const digits = String(value || "").replace(/[^\d]/g, "");
  return digits ? Number.parseInt(digits, 10) : 0;
}

function computeTierUnitPrice(basePrice, tier) {
  if (!tier) return basePrice;
  if (tier.type === "percent") {
    return Math.max(0, Math.round(basePrice * (1 - tier.value / 100)));
  }
  if (tier.type === "nominal") {
    return Math.max(0, Math.round(basePrice - tier.value));
  }
  return Math.max(0, Math.round(tier.value));
}

export default function ProductDetailPage({ product, onBack, onShareItem }) {
  const [localShareItem, setLocalShareItem] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [confirmModalOpen, setConfirmModalOpen] = useState(false);

  const images = useMemo(() => {
    if (!product) return [];
    const list = Array.isArray(product.images)
      ? product.images.filter(Boolean)
      : [];
    if (list.length > 0) return list;
    return product.image ? [product.image] : [];
  }, [product]);

  const baseOriginalPrice = useMemo(() => {
    if (!product) return 0;
    if (product.originalPrice && product.originalPrice > 0) {
      return Number(product.originalPrice);
    }
    return parsePriceNumber(product.priceLabel);
  }, [product]);

  const unitBaseAfterPromo = useMemo(() => {
    if (!product) return 0;
    if (
      product.discountPrice &&
      product.discountPrice > 0 &&
      product.discountPrice < baseOriginalPrice
    ) {
      return Number(product.discountPrice);
    }
    return baseOriginalPrice;
  }, [product, baseOriginalPrice]);

  const bulkTiers = useMemo(() => {
    if (!product || !Array.isArray(product.bulkTiers)) return [];
    return [...product.bulkTiers].sort((a, b) => a.minQty - b.minQty);
  }, [product]);

  const activeTier = useMemo(() => {
    let matched = null;
    for (const tier of bulkTiers) {
      if (quantity >= tier.minQty) {
        matched = tier;
      }
    }
    return matched;
  }, [bulkTiers, quantity]);

  const finalUnitPrice = useMemo(() => {
    if (!activeTier) return unitBaseAfterPromo;
    return computeTierUnitPrice(unitBaseAfterPromo, activeTier);
  }, [activeTier, unitBaseAfterPromo]);

  const totalPrice = finalUnitPrice * quantity;
  const hasPromoDiscount =
    baseOriginalPrice > 0 && unitBaseAfterPromo < baseOriginalPrice;
  const promoPercent = hasPromoDiscount
    ? product?.discountPercent ||
      Math.round(
        ((baseOriginalPrice - unitBaseAfterPromo) / baseOriginalPrice) * 100
      )
    : 0;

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

  const safeImgIdx =
    images.length === 0 ? 0 : Math.min(activeImageIndex, images.length - 1);
  const currentImage = images[safeImgIdx];
  const fullDescription = product.description || product.shortDesc || "";
  const isSoldOut = Boolean(product.isSoldOut);

  const waMessage = [
    `Halo Admin KJWJA, saya ingin memesan produk:`,
    `- Produk: ${product.name} (${product.category})`,
    `- Jumlah: ${quantity} pcs`,
    `- Harga satuan: ${formatRupiah(finalUnitPrice)}${
      activeTier ? ` (Paket minimal ${activeTier.minQty} pcs)` : ""
    }`,
    `- Total Harga: ${formatRupiah(totalPrice)}`,
    ``,
    `Mohon konfirmasi ketersediaan dan pengiriman/pengambilan.`,
  ].join("\n");

  const waUrl = buildWhatsAppUrl(waMessage);

  const handleOpenShare = () => {
    const payload = {
      type: "produk",
      id: product.id,
      title: product.name,
      subtitle: product.category,
      description: product.summary || product.shortDesc,
      image: product.image,
      priceOrBadge: formatRupiah(unitBaseAfterPromo),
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
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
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

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Kolom Kiri: Carousel Foto & Strip Thumbnail (Ukuran asli utuh, bingkai tetap) */}
          <div className="lg:col-span-5">
            <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-2xl border border-neutral-200 bg-[#F8FAFC] p-2">
              {currentImage ? (
                <img
                  src={currentImage}
                  alt={product.name}
                  className={`max-h-full max-w-full rounded-lg object-contain object-center transition-opacity duration-200 ${
                    isSoldOut ? "opacity-45 grayscale" : ""
                  }`}
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center text-center">
                  <Package className="mx-auto h-12 w-12 text-[#1786B4]" />
                  <p className="mt-2 text-xs font-medium text-[#2A0800]/70">
                    [Foto Produk]
                  </p>
                </div>
              )}

              {isSoldOut && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <div className="rounded-full bg-[#04202E]/85 px-6 py-3 text-center text-sm font-extrabold uppercase tracking-wider text-white shadow-lg">
                    Habis Terjual
                  </div>
                </div>
              )}

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Foto sebelumnya"
                    onClick={() =>
                      setActiveImageIndex(
                        (safeImgIdx - 1 + images.length) % images.length
                      )
                    }
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-[#04202E] shadow-sm hover:bg-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Foto berikutnya"
                    onClick={() =>
                      setActiveImageIndex((safeImgIdx + 1) % images.length)
                    }
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-[#04202E] shadow-sm hover:bg-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </>
              )}

              {images.length > 1 && (
                <span className="tabular-nums absolute bottom-3 right-3 rounded-lg bg-[#04202E]/75 px-2.5 py-1 text-xs font-bold text-white">
                  {safeImgIdx + 1} / {images.length}
                </span>
              )}
            </div>

            {images.length > 1 && (
              <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                {images.map((url, idx) => (
                  <button
                    key={`${url}-${idx}`}
                    type="button"
                    aria-label={`Lihat foto ${idx + 1}`}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg border-2 bg-[#F8FAFC] p-0.5 transition-colors duration-150 ${
                      idx === safeImgIdx
                        ? "border-[#1786B4]"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={url}
                      alt={`Thumbnail ${idx + 1}`}
                      className="max-h-full max-w-full object-contain"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Kolom Kanan: Info Produk, Diskon, Paket Bertingkat, Kuantitas & Aksi */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#1786B4]">
                KJWJA • {product.category}
              </span>
              <h1 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#04202E] sm:text-3xl">
                {product.name}
              </h1>

              {/* Blok Harga */}
              <div className="mt-5 rounded-2xl border border-neutral-200 bg-[#F8FAFC] px-5 py-4">
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="tabular-nums text-2xl font-extrabold text-[#1786B4] sm:text-3xl">
                    {formatRupiah(finalUnitPrice)}
                  </span>

                  {(hasPromoDiscount || activeTier) &&
                    baseOriginalPrice > finalUnitPrice && (
                      <span className="tabular-nums text-sm font-semibold text-neutral-500 line-through">
                        {formatRupiah(baseOriginalPrice)}
                      </span>
                    )}

                  {hasPromoDiscount && !activeTier && (
                    <span className="rounded bg-red-100 px-2 py-0.5 tabular-nums text-xs font-extrabold text-red-700">
                      -{promoPercent}%
                    </span>
                  )}

                  {activeTier && (
                    <span className="rounded bg-emerald-100 px-2 py-0.5 text-xs font-extrabold text-emerald-800">
                      Harga Paket {activeTier.minQty}+ pcs
                    </span>
                  )}
                </div>

                <p className="mt-1.5 text-xs font-semibold text-[#04202E]/70">
                  Status:{" "}
                  <span
                    className={
                      isSoldOut ? "font-bold text-red-600" : "text-emerald-700"
                    }
                  >
                    {isSoldOut ? "Habis Terjual" : product.stockStatus || "Tersedia"}
                  </span>
                </p>
              </div>

              {/* Daftar Paket Bertingkat (jika ada) */}
              {bulkTiers.length > 0 && (
                <div className="mt-5">
                  <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-[#04202E]">
                    <Tag className="h-3.5 w-3.5 text-[#1786B4]" />
                    Promo Paket Bertingkat
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {bulkTiers.map((tier) => {
                      const tierPrice = computeTierUnitPrice(
                        unitBaseAfterPromo,
                        tier
                      );
                      const isActive = activeTier?.minQty === tier.minQty;
                      return (
                        <button
                          key={`${tier.minQty}-${tier.type}-${tier.value}`}
                          type="button"
                          disabled={isSoldOut}
                          onClick={() => setQuantity(tier.minQty)}
                          className={`rounded-xl border px-3.5 py-2 text-left text-xs transition-colors duration-150 ${
                            isActive
                              ? "border-[#1786B4] bg-[#E1F2FA] text-[#04202E]"
                              : "border-neutral-200 bg-white text-[#04202E] hover:border-[#1786B4]"
                          } disabled:cursor-not-allowed disabled:opacity-50`}
                        >
                          <span className="block font-bold">
                            Beli {tier.minQty}+ pcs
                          </span>
                          <span className="tabular-nums font-semibold text-[#0F5E83]">
                            {formatRupiah(tierPrice)} / pcs
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Pemilih Jumlah Produk */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-200 pt-5">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-[#04202E]">
                    Jumlah
                  </span>
                  <div className="inline-flex items-center overflow-hidden rounded-xl border border-neutral-300 bg-white">
                    <button
                      type="button"
                      aria-label="Kurangi jumlah"
                      disabled={isSoldOut || quantity <= 1}
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="px-3 py-2 text-[#04202E] hover:bg-[#F8FAFC] disabled:opacity-40"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-12 text-center tabular-nums text-sm font-bold text-[#04202E]">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      aria-label="Tambah jumlah"
                      disabled={isSoldOut}
                      onClick={() => setQuantity((q) => q + 1)}
                      className="px-3 py-2 text-[#04202E] hover:bg-[#F8FAFC] disabled:opacity-40"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="text-right">
                  <span className="block text-xs text-[#04202E]/65">
                    Total ({quantity} pcs)
                  </span>
                  <span className="tabular-nums text-lg font-extrabold text-[#04202E]">
                    {formatRupiah(totalPrice)}
                  </span>
                </div>
              </div>

              {/* Tombol Aksi */}
              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                <button
                  type="button"
                  onClick={handleOpenShare}
                  className="interactive-btn inline-flex items-center justify-center gap-2 rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm font-semibold text-[#04202E] hover:border-[#1786B4] hover:text-[#1786B4] sm:rounded-lg"
                >
                  <Share2 className="h-4 w-4 text-[#1786B4]" />
                  <span>Bagikan</span>
                </button>
                <button
                  type="button"
                  disabled={isSoldOut}
                  onClick={() => setConfirmModalOpen(true)}
                  className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-colors duration-150 sm:rounded-lg ${
                    isSoldOut
                      ? "cursor-not-allowed bg-neutral-300 text-neutral-600"
                      : "interactive-btn bg-[#1786B4] text-white hover:bg-[#0F5E83]"
                  }`}
                >
                  <MessageCircle className="h-4 w-4" />
                  {isSoldOut
                    ? "Habis Terjual"
                    : `Beli via WA • ${formatRupiah(totalPrice)}`}
                </button>
              </div>

              {/* Deskripsi Lengkap */}
              <div className="mt-8 border-t border-neutral-200 pt-6">
                <h2 className="text-sm font-extrabold text-[#04202E]">
                  Deskripsi Lengkap Produk
                </h2>
                <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[#2A0800]/85">
                  {fullDescription}
                </p>
              </div>

              {/* Catatan Kepatuhan / Legalitas */}
              {product.complianceNote && (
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
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Popup Konfirmasi Beli via WhatsApp */}
      {confirmModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="wa-confirm-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#04202E]/60 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2
                  id="wa-confirm-title"
                  className="text-lg font-extrabold text-[#04202E]"
                >
                  Konfirmasi Pembelian via WA
                </h2>
                <p className="mt-1 text-xs text-[#04202E]/70">
                  Periksa ringkasan pesanan Anda sebelum melanjutkan ke WhatsApp
                  Admin.
                </p>
              </div>
              <button
                type="button"
                aria-label="Tutup popup"
                onClick={() => setConfirmModalOpen(false)}
                className="rounded-lg p-1.5 text-[#04202E]/70 hover:bg-neutral-100 hover:text-[#04202E]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-2 rounded-xl border border-neutral-200 bg-[#F8FAFC] p-4 text-sm">
              <div className="flex justify-between gap-2">
                <span className="text-[#04202E]/70">Produk</span>
                <span className="text-right font-bold text-[#04202E]">
                  {product.name}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#04202E]/70">Jumlah</span>
                <span className="tabular-nums font-bold text-[#04202E]">
                  {quantity} pcs
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#04202E]/70">Harga Satuan</span>
                <span className="tabular-nums font-semibold text-[#04202E]">
                  {formatRupiah(finalUnitPrice)}
                </span>
              </div>
              <div className="flex justify-between gap-2 border-t border-neutral-200 pt-2">
                <span className="font-bold text-[#04202E]">Total Harga</span>
                <span className="tabular-nums text-base font-extrabold text-[#1786B4]">
                  {formatRupiah(totalPrice)}
                </span>
              </div>
            </div>

            <div className="mt-5 flex gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmModalOpen(false)}
                className="flex-1 rounded-xl border border-neutral-300 bg-white px-4 py-2.5 text-sm font-bold text-[#04202E] hover:bg-[#F8FAFC]"
              >
                Batal
              </button>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setConfirmModalOpen(false)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#1786B4] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#0F5E83]"
              >
                <MessageCircle className="h-4 w-4" />
                Lanjut ke WA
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