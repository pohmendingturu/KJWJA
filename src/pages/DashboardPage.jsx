import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  Car,
  ChevronLeft,
  ChevronRight,
  FileCheck2,
  MessageCircle,
  Package,
  CalendarDays,
  ExternalLink,
  Share2,
} from "lucide-react";
import {
  VEHICLE_SERVICES,
  KOPERASI_PRODUCTS,
  GALLERY_HIGHLIGHTS,
  QUICK_ACCESS_LINKS,
  ANNOUNCEMENTS,
  buildWhatsAppUrl,
} from "../data/kjwjaData";
import Carousel from "../components/Carousel";
import AnimatedContent from "../components/AnimatedContent";
import ShareItemModal from "../components/ShareItemModal";

const VISIBLE_PRODUCT_COUNT = 3;

const ACTIVITY_GALLERY_ITEMS = [
  {
    label: "Unit Biro Jasa SIM",
    image: "/LayananJasa/layananjasasim.webp",
    alt: "Dokumentasi Unit Biro Jasa SIM KJWJA",
  },
  {
    label: "Unit STNK & BPKB",
    image: "/dokumentasi/layananadministrasistnk.webp",
    alt: "Dokumentasi Unit Layanan STNK dan BPKB KJWJA",
  },
  {
    label: "Produksi Pangan",
    image: "/dokumentasi/sembako.webp",
    alt: "Dokumentasi Produksi Pangan dan Sembako KJWJA",
  },
  {
    label: "Produk Kesehatan",
    image: "/Produk/bpred.webp",
    alt: "Dokumentasi Produk Kesehatan British Propolis KJWJA",
  },
];

export default function DashboardPage({
  onNavigate,
  onSelectService,
  onSelectProduct,
  onShareItem,
}) {
  const [productPageIndex, setProductPageIndex] = useState(0);
  const [localShareItem, setLocalShareItem] = useState(null);

  const openShareDialog = (payload) => {
    if (typeof onShareItem === "function") {
      onShareItem(payload);
    } else {
      setLocalShareItem(payload);
    }
  };

  const totalProductPages = Math.max(
    1,
    Math.ceil(KOPERASI_PRODUCTS.length / VISIBLE_PRODUCT_COUNT)
  );
  const maxProductPageIndex = totalProductPages - 1;
  const safeProductPageIndex = Math.min(productPageIndex, maxProductPageIndex);

  const pageStartIndex = safeProductPageIndex * VISIBLE_PRODUCT_COUNT;
  const visibleProducts = KOPERASI_PRODUCTS.slice(
    pageStartIndex,
    pageStartIndex + VISIBLE_PRODUCT_COUNT
  );

  const handlePrevProducts = () => {
    setProductPageIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNextProducts = () => {
    setProductPageIndex((prev) => Math.min(maxProductPageIndex, prev + 1));
  };

  const hasCarousel = totalProductPages > 1;
  const rangeStart = KOPERASI_PRODUCTS.length === 0 ? 0 : pageStartIndex + 1;
  const rangeEnd = Math.min(
    pageStartIndex + VISIBLE_PRODUCT_COUNT,
    KOPERASI_PRODUCTS.length
  );

  const adminWaUrl = buildWhatsAppUrl(
    "Halo Admin KJWJA Koperasi Indonesia, saya ingin menanyakan layanan biro jasa kendaraan atau produk koperasi."
  );

  // Menyusun slide Dokumentasi Layanan & Sorotan Produk dengan gambar penuh & overlay teks transparan
  const highlightCarousels = useMemo(() => {
    const serviceGallery = GALLERY_HIGHLIGHTS[0];
    const productGallery = GALLERY_HIGHLIGHTS[1];
    const simService = VEHICLE_SERVICES.find(
      (srv) => srv.id === "srv-sim" || srv.id === "sim"
    );

    const serviceSlides = [
      <div
        key="gal-srv-utama"
        className="relative h-full w-full overflow-hidden rounded-2xl border border-neutral-200 bg-[#04202E] text-white"
      >
        <img
          src="/LayananJasa/dokumentasilayananjasa.webp"
          alt={serviceGallery.title}
          draggable={false}
          className="h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04202E]/90 via-[#04202E]/35 to-transparent"
        />
        <div className="absolute inset-x-0 bottom-0 p-5">
          <h3 className="text-base font-bold text-white drop-shadow-xs">
            {serviceGallery.title}
          </h3>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/90 drop-shadow-xs">
            {serviceGallery.caption}
          </p>
        </div>
      </div>,
      <div
        key="gal-srv-sim"
        className="relative h-full w-full overflow-hidden rounded-2xl border border-neutral-200 bg-[#04202E] text-white"
      >
        <img
          src="/LayananJasa/layananjasasim.webp"
          alt={simService?.title || "Konsultasi & Pengurusan SIM"}
          draggable={false}
          className="h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04202E]/90 via-[#04202E]/35 to-transparent"
        />
        <div className="absolute inset-x-0 bottom-0 p-5">
          <h3 className="text-base font-bold text-white drop-shadow-xs">
            {simService?.title || "Konsultasi & Pengurusan SIM"}
          </h3>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/90 drop-shadow-xs">
            {simService?.shortDesc ||
              "Pendampingan informasi persyaratan, jadwal layanan, dan alur administrasi pengurusan Surat Izin Mengemudi."}
          </p>
        </div>
      </div>,
    ];

    const productsWithImages = KOPERASI_PRODUCTS.filter((prd) =>
      Boolean(prd.image)
    );
    const productSlides = (
      productsWithImages.length > 0 ? productsWithImages : KOPERASI_PRODUCTS
    ).map((prd) => (
      <div
        key={`gal-${prd.id}`}
        className="relative h-full w-full overflow-hidden rounded-2xl border border-neutral-200 bg-[#04202E] text-white"
      >
        {prd.image ? (
          <img
            src={prd.image}
            alt={prd.name}
            draggable={false}
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[#0F5E83]/35 text-center">
            <Package className="h-10 w-10 text-[#4FB3DA]" />
            <p className="mt-2 text-xs text-white/80">[Foto {prd.name}]</p>
          </div>
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04202E]/90 via-[#04202E]/35 to-transparent"
        />
        <div className="absolute inset-x-0 bottom-0 p-5">
          <h3 className="text-base font-bold text-white drop-shadow-xs">
            {prd.name} • {prd.priceLabel}
          </h3>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/90 drop-shadow-xs">
            {prd.shortDesc}
          </p>
        </div>
      </div>
    ));

    return [
      {
        id: serviceGallery.id,
        tag: serviceGallery.tag,
        slides: serviceSlides,
      },
      {
        id: productGallery.id,
        tag: productGallery.tag,
        slides: productSlides,
      },
    ];
  }, []);

  return (
    <main className="bg-white text-[#04202E]">
      {/* 1. HERO SECTION (/hero.webp JERNIH + TEKS DI KIRI AGAK KE ATAS & TOMBOL DI BAWAHNYA) */}
      <section className="bg-[#04202E] text-white">
        <div className="relative mx-auto w-full max-w-[1440px] overflow-hidden">
          {/* Gambar Utama Hero */}
          <div className="relative aspect-video max-h-[620px] w-full">
            <img
              src="/hero.webp"
              alt="KJWJA Koperasi Indonesia"
              className="h-full w-full object-cover object-center"
            />
            {/* Gradasi halus khusus pojok kiri bawah agar gambar tetap jernih & teks terbaca */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 hidden bg-gradient-to-tr from-[#04202E]/90 via-[#04202E]/35 to-transparent md:block"
            />
          </div>

          {/* Konten Pojok Kiri */}
          <div className="px-4 pb-8 pt-6 sm:px-6 md:absolute md:inset-0 md:flex md:items-end md:px-10 md:pb-12 md:pt-0 lg:px-12 lg:pb-16">
            <AnimatedContent
              trigger="mount"
              distance={32}
              duration={0.75}
              className="w-full max-w-md lg:max-w-lg"
            >
              <p className="text-sm font-semibold text-white/95 drop-shadow-xs">
                KJWJA Koperasi Indonesia
              </p>
              <h1 className="mt-2 text-lg font-extrabold leading-snug tracking-tight text-white drop-shadow-xs sm:text-xl lg:text-[22px]">
                Koperasi yang berbasis di wilayah Yogyakarta dengan fokus pada wisata religi dan ziarah, disertai perdagangan bersama dan program ekonomi masyarakat.
              </h1>
              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => onNavigate("biro-jasa")}
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-xs font-bold text-[#04202E] shadow-sm transition-colors duration-150 hover:bg-[#E1F2FA] sm:text-sm"
                >
                  Jelajahi Layanan KJWJA
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </AnimatedContent>
          </div>
        </div>

        {/* Pita Info Operasional (Strip Tipis Biru Muda) */}
        <div className="bg-[#E1F2FA] text-[#04202E]">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-xs sm:px-6">
            <div className="flex items-center gap-3">
              <span className="rounded bg-[#1786B4] px-2.5 py-0.5 font-bold text-white">
                INFO LAYANAN
              </span>
              <span className="font-medium text-[#04202E]">
                Konsultasi dokumen biro jasa kendaraan dan pemesanan produk koperasi dilayani langsung melalui WhatsApp Admin.
              </span>
            </div>
            <span className="font-semibold text-[#0F5E83]">
              [Placeholder Jam Layanan Kantor]
            </span>
          </div>
        </div>
      </section>

      {/* 2. KATALOG PRODUK KOPERASI (PER HALAMAN 3 PRODUK: KIRI, TENGAH, KANAN) */}
      <section className="mx-auto max-w-6xl px-4 pb-10 pt-12 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-[#04202E]">
              KATALOG <span className="text-[#1786B4]">PRODUK KOPERASI</span>
            </h2>
            <p className="mt-1 text-sm text-[#2A0800]/75">
              Produk buatan unit usaha KJWJA lintas kategori. Klik pesan untuk terhubung ke WhatsApp Admin.
            </p>
          </div>

          {/* Count Page Tetap di Posisi Pojok Kanan Atas */}
          {hasCarousel && (
            <span className="tabular-nums text-xs font-semibold text-[#04202E]/70">
              {rangeStart}–{rangeEnd} dari {KOPERASI_PRODUCTS.length}
            </span>
          )}
        </div>

        {/* Baris Grid 3 Kartu Produk dengan Tombol Geser di Samping Kiri dan Kanan */}
        <div className="mt-7 sm:flex sm:items-center sm:gap-3">
          {/* Tombol Geser Kiri (Samping Kiri Produk pada layar sm+) */}
          {hasCarousel && (
            <button
              type="button"
              aria-label="Produk sebelumnya"
              onClick={handlePrevProducts}
              disabled={safeProductPageIndex === 0}
              className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-neutral-300 bg-white text-[#04202E] shadow-xs transition-colors duration-150 hover:border-[#1786B4] hover:bg-[#E1F2FA]/50 hover:text-[#1786B4] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-neutral-300 disabled:hover:bg-white disabled:hover:text-[#04202E] sm:inline-flex"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          )}

          {/* Grid 3 Kolom Langsung (Tampilan 1: 3 produk, Tampilan 2: mulai dari kolom kiri) */}
          <div className="min-w-0 flex-1">
            <AnimatedContent
              key={safeProductPageIndex}
              stagger={0.08}
              distance={28}
              duration={0.55}
              className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {visibleProducts.map((product) => {
                const productWaUrl = buildWhatsAppUrl(
                  `Halo Admin KJWJA, saya ingin memesan produk "${product.name}" (${product.category}).`
                );

                return (
                  <article
                    key={product.id}
                    className="flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-5 shadow-xs transition-shadow duration-150 hover:shadow-md"
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="group relative flex h-44 w-full flex-col items-center justify-center overflow-hidden rounded-lg border border-neutral-200 bg-[#F8FAFC] text-center transition-colors duration-150 hover:border-[#1786B4]"
                      >
                        {product.image ? (
                          <img
                            src={product.image}
                            alt={product.name}
                            loading="lazy"
                            draggable={false}
                            className="h-full w-full object-cover object-center transition-transform duration-200 group-hover:scale-105"
                          />
                        ) : (
                          <>
                            <Package className="h-8 w-8 text-[#1786B4]" />
                            <span className="mt-1.5 text-xs font-medium text-[#2A0800]/65">
                              [Foto Produk]
                            </span>
                          </>
                        )}
                      </button>

                      <div className="mt-3.5 flex items-center justify-between text-xs">
                        <span className="font-bold text-[#1786B4]">
                          {product.category}
                        </span>
                        <span className="font-medium text-[#04202E]/70">
                          Stok: {product.stockStatus}
                        </span>
                      </div>

                      <h3 className="mt-1.5 text-base font-bold leading-snug text-[#04202E]">
                        {product.name}
                      </h3>

                      <p className="mt-1.5 text-xs leading-relaxed text-[#2A0800]/75">
                        {product.shortDesc}
                      </p>

                      {product.isHealthProduct && (
                        <p className="mt-2 rounded bg-[#E1F2FA]/70 px-2.5 py-1.5 text-xs font-medium text-[#0F5E83]">
                          {product.complianceNote}
                        </p>
                      )}

                      <p className="mt-3 tabular-nums text-sm font-extrabold text-[#04202E]">
                        {product.priceLabel}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center gap-2 border-t border-neutral-100 pt-3.5">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="flex-1 rounded-lg border border-neutral-300 py-2 text-xs font-semibold text-[#04202E] transition-colors duration-150 hover:bg-[#F8FAFC]"
                      >
                        Detail
                      </button>
                      <button
                        type="button"
                        aria-label={`Bagikan link ${product.name}`}
                        onClick={() =>
                          openShareDialog({
                            type: "produk",
                            id: product.id,
                            title: product.name,
                            subtitle: product.category,
                            description: product.shortDesc,
                            image: product.image,
                            priceOrBadge: product.priceLabel,
                          })
                        }
                        className="inline-flex items-center justify-center gap-1 rounded-lg border border-neutral-300 px-2.5 py-2 text-xs font-semibold text-[#04202E] transition-colors duration-150 hover:border-[#1786B4] hover:text-[#1786B4]"
                      >
                        <Share2 className="h-3.5 w-3.5 text-[#1786B4]" />
                        <span>Bagikan</span>
                      </button>
                      <a
                        href={productWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#1786B4] py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#0F5E83]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        Beli (WA)
                      </a>
                    </div>
                  </article>
                );
              })}
            </AnimatedContent>
          </div>

          {/* Tombol Geser Kanan (Samping Kanan Produk pada layar sm+) */}
          {hasCarousel && (
            <button
              type="button"
              aria-label="Produk berikutnya"
              onClick={handleNextProducts}
              disabled={safeProductPageIndex >= maxProductPageIndex}
              className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-neutral-300 bg-white text-[#04202E] shadow-xs transition-colors duration-150 hover:border-[#1786B4] hover:bg-[#E1F2FA]/50 hover:text-[#1786B4] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-neutral-300 disabled:hover:bg-white disabled:hover:text-[#04202E] sm:inline-flex"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Tombol Geser Khusus Mobile (< 640px) */}
        {hasCarousel && (
          <div className="mt-4 flex items-center justify-center gap-3 sm:hidden">
            <button
              type="button"
              aria-label="Produk sebelumnya"
              onClick={handlePrevProducts}
              disabled={safeProductPageIndex === 0}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 bg-white text-[#04202E] shadow-xs transition-colors duration-150 hover:border-[#1786B4] hover:text-[#1786B4] disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Produk berikutnya"
              onClick={handleNextProducts}
              disabled={safeProductPageIndex >= maxProductPageIndex}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 bg-white text-[#04202E] shadow-xs transition-colors duration-150 hover:border-[#1786B4] hover:text-[#1786B4] disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        )}

        {/* Tombol Tengah Bawah */}
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => onNavigate("produk")}
            className="inline-flex items-center gap-2 rounded-lg bg-[#04202E] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1786B4]"
          >
            Lihat Semua Produk
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* 3. BIRO JASA PENGURUSAN KENDARAAN */}
      <section className="border-y border-neutral-200 bg-[#F8FAFC] py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-[#04202E]">
                BIRO JASA <span className="text-[#1786B4]">KENDARAAN</span>
              </h2>
              <p className="mt-1 text-sm text-[#2A0800]/75">
                Layanan Konsultasi &amp; Pengurusan SIM serta Pengurusan STNK &amp; BPKB (R2 &amp; R4).
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("biro-jasa")}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#1786B4] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0F5E83]"
            >
              Semua Layanan
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <AnimatedContent
            stagger={0.07}
            distance={36}
            duration={0.65}
            className="mt-7 grid gap-5 lg:grid-cols-3"
          >
            {/* Kartu 1: Panduan Konsultasi */}
            <div className="flex flex-col justify-between rounded-xl bg-[#04202E] p-6 text-white">
              <div>
                <FileCheck2 className="h-8 w-8 text-[#4FB3DA]" />
                <h3 className="mt-4 text-lg font-extrabold leading-snug">
                  Cek Syarat Berkas Sebelum Pengajuan
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-white/80">
                  Pastikan dokumen kendaraan Anda lengkap agar proses pengurusan SIM maupun STNK &amp; BPKB (R2 &amp; R4) berjalan lancar.
                </p>
              </div>
              <a
                href={adminWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#1786B4] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0F5E83]"
              >
                Konsultasi Berkas
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Kartu Layanan Kendaraan (SIM & STNK/BPKB) */}
            {VEHICLE_SERVICES.map((service) => (
              <div
                key={service.id}
                className="flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-6 transition-colors duration-150 hover:border-[#1786B4]"
              >
                <div>
                  <span className="inline-block rounded bg-[#E1F2FA] px-2.5 py-1 text-xs font-bold text-[#0F5E83]">
                    {service.code}
                  </span>
                  <h3 className="mt-3 text-base font-bold text-[#04202E]">
                    {service.title}
                  </h3>
                  <ul className="mt-2.5 space-y-1 text-xs text-[#2A0800]/75">
                    {service.variants.map((v) => (
                      <li key={v}>• {v}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-neutral-300 py-2.5 text-xs font-semibold text-[#04202E] transition-colors duration-150 hover:border-[#1786B4] hover:text-[#1786B4]"
                  >
                    Syarat &amp; Alur
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label={`Bagikan link ${service.title}`}
                    onClick={() =>
                      openShareDialog({
                        type: "jasa",
                        id: service.id,
                        title: service.title,
                        subtitle: service.category || "Biro Jasa Kendaraan",
                        description: service.shortDesc,
                        image: service.image,
                        priceOrBadge: `Kode: ${service.code}`,
                      })
                    }
                    className="inline-flex items-center justify-center gap-1 rounded-lg border border-neutral-300 px-3 py-2.5 text-xs font-semibold text-[#04202E] transition-colors duration-150 hover:border-[#1786B4] hover:text-[#1786B4]"
                  >
                    <Share2 className="h-3.5 w-3.5 text-[#1786B4]" />
                    <span>Bagikan</span>
                  </button>
                </div>
              </div>
            ))}
          </AnimatedContent>
        </div>
      </section>

      {/* 4. DOKUMENTASI LAYANAN & SOROTAN PRODUK (AUTOPLAY + TRANSISI HALUS DI DALAM KOTAK) */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-2">
          {highlightCarousels.map((gal) => (
            <div key={gal.id} className="min-w-0">
              <h2 className="text-xl font-extrabold tracking-tight text-[#04202E]">
                {gal.tag.toUpperCase()}
              </h2>
              <div className="mt-4">
                <Carousel
                  items={gal.slides}
                  baseWidth="100%"
                  aspectRatio={1.85}
                  effect="fade"
                  gap={16}
                  indicator="dots"
                  frame={false}
                  bleed={false}
                  arrows={true}
                  loop={true}
                  autoplay={true}
                  autoplayDelay={4000}
                  pauseOnHover={true}
                  theme="light"
                  radius={16}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. AKSES CEPAT LAYANAN & KATEGORI */}
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <h2 className="text-center text-xl font-extrabold tracking-tight text-[#04202E]">
          AKSES CEPAT <span className="text-[#1786B4]">LAYANAN &amp; KATEGORI</span>
        </h2>
        <AnimatedContent
          stagger={0.05}
          distance={28}
          duration={0.6}
          className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
        >
          {QUICK_ACCESS_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => {
                if (link.serviceId) {
                  const found = VEHICLE_SERVICES.find(
                    (s) => s.id === link.serviceId
                  );
                  if (found) onSelectService(found);
                } else {
                  onNavigate(link.targetPage);
                }
              }}
              className="flex flex-col items-center justify-center rounded-xl border border-neutral-200 bg-white px-3 py-4 text-center transition-colors duration-150 hover:border-[#1786B4] hover:bg-[#F8FAFC]"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E1F2FA] text-[#0F5E83]">
                {link.serviceId ? (
                  <Car className="h-4 w-4" />
                ) : (
                  <Package className="h-4 w-4" />
                )}
              </div>
              <span className="mt-2.5 text-xs font-bold text-[#04202E]">
                {link.label}
              </span>
            </button>
          ))}
        </AnimatedContent>
      </section>

      {/* 6. GALERI AKTIVITAS KJWJA & PENGUMUMAN LAYANAN */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <AnimatedContent
          stagger={0.1}
          distance={36}
          duration={0.65}
          className="grid gap-8 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <h2 className="text-xl font-extrabold tracking-tight text-[#04202E]">
              AKTIVITAS <span className="text-[#1786B4]">KJWJA KOPERASI</span>
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-12">
              <div className="relative min-h-64 overflow-hidden rounded-2xl border border-neutral-200 bg-[#04202E] text-white sm:col-span-6">
                <img
                  src="/dokumentasi/fotoberita1.webp"
                  alt="Dokumentasi Kegiatan Pelayanan dan Produksi KJWJA"
                  loading="lazy"
                  draggable={false}
                  className="h-full w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04202E]/90 via-[#04202E]/40 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-xs font-semibold text-[#4FB3DA]">
                    Dokumentasi Utama
                  </p>
                  <p className="mt-1 text-sm font-bold leading-snug text-white drop-shadow-xs">
                    Kegiatan Pelayanan &amp; Produksi KJWJA DIY
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:col-span-6">
                {ACTIVITY_GALLERY_ITEMS.map((slot) => (
                  <div
                    key={slot.label}
                    className="relative h-32 overflow-hidden rounded-xl border border-neutral-200 bg-[#04202E] sm:h-36"
                  >
                    <img
                      src={slot.image}
                      alt={slot.alt}
                      loading="lazy"
                      draggable={false}
                      className="h-full w-full object-cover object-center"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04202E]/90 via-[#04202E]/35 to-transparent"
                    />
                    <span className="absolute inset-x-0 bottom-0 p-3 text-left text-xs font-semibold leading-snug text-white drop-shadow-xs">
                      {slot.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <h2 className="text-xl font-extrabold tracking-tight text-[#04202E]">
              PENGUMUMAN
            </h2>
            <div className="mt-4 space-y-3">
              {ANNOUNCEMENTS.map((item) => (
                <article
                  key={item.id}
                  className="rounded-xl border border-neutral-200 bg-white p-4"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-[#1786B4]">
                      {item.category}
                    </span>
                    <span className="flex items-center gap-1 text-[#2A0800]/65">
                      <CalendarDays className="h-3.5 w-3.5" />
                      {item.date}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-sm font-bold text-[#04202E]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#2A0800]/75">
                    {item.summary}
                  </p>
                </article>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onNavigate("profil")}
              className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#1786B4] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#0F5E83]"
            >
              Selengkapnya
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </AnimatedContent>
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