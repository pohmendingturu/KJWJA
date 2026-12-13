import React, { useEffect, useState } from "react";
import {
  X,
  CheckCircle2,
  Clock,
  FileText,
  Banknote,
  MessageCircle,
  Share2,
} from "lucide-react";
import { buildWhatsAppUrl } from "../data/kjwjaData";
import ShareItemModal from "./ShareItemModal";

export default function ServiceDetailModal({ service, onClose, onShareItem }) {
  const [localShareItem, setLocalShareItem] = useState(null);

  useEffect(() => {
    if (!service) return undefined;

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
  }, [service, onClose]);

  if (!service) return null;

  const waUrl = buildWhatsAppUrl(
    `Halo Admin KJWJA, saya ingin berkonsultasi mengenai layanan ${service.title}.`
  );

  const handleOpenShare = () => {
    const payload = {
      type: "jasa",
      id: service.id,
      title: service.title,
      subtitle: service.category || "Biro Jasa Kendaraan",
      description: service.shortDesc,
      image: service.image,
      priceOrBadge: `Kode: ${service.code}`,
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
        aria-labelledby="service-modal-title"
        className="modal-backdrop-enter fixed inset-0 z-50 flex items-end justify-center bg-[#04202E]/60 p-0 backdrop-blur-xs sm:items-center sm:p-4"
        onClick={onClose}
      >
        <div
          className="modal-panel-enter max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white p-5 shadow-xl sm:rounded-2xl sm:p-8"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Indikator Geser Bottom-Sheet Khusus Mobile */}
          <div
            aria-hidden="true"
            className="mx-auto mb-3.5 h-1.5 w-12 rounded-full bg-neutral-300 sm:hidden"
          />

          {/* Header Modal */}
          <div className="flex items-start justify-between gap-4 border-b border-neutral-200 pb-4">
            <div className="flex items-start gap-3">
              <img
                src="/logo.svg"
                alt="Logo KJWJA Koperasi Indonesia"
                className="mt-0.5 h-9 w-9 shrink-0 rounded-lg border border-neutral-200 bg-white object-contain p-1"
              />
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#1786B4]">
                  KJWJA • Biro Jasa Kendaraan • {service.code}
                </span>
                <h2
                  id="service-modal-title"
                  className="mt-0.5 text-xl font-extrabold text-[#04202E] sm:text-2xl"
                >
                  {service.title}
                </h2>
              </div>
            </div>
            <button
              type="button"
              aria-label="Tutup rincian layanan"
              onClick={onClose}
              className="interactive-btn rounded-xl border border-neutral-200 p-2 text-[#04202E] hover:bg-[#F8FAFC] sm:rounded-lg"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Visual Foto Layanan + Logo KJWJA */}
          {service.image && (
            <div className="relative mt-5 h-52 overflow-hidden rounded-xl border border-neutral-200 bg-[#F8FAFC]">
              <img
                src={service.image}
                alt={service.title}
                className="h-full w-full object-cover object-center"
              />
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
          )}

          {/* Deskripsi & Cakupan */}
          <div className="mt-5 space-y-6 text-sm">
            <div>
              <p className="leading-relaxed text-[#2A0800]/85">{service.shortDesc}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {service.variants.map((variant) => (
                  <span
                    key={variant}
                    className="rounded-lg bg-[#E1F2FA] px-3 py-1 text-xs font-semibold text-[#0F5E83]"
                  >
                    {variant}
                  </span>
                ))}
              </div>
            </div>

            {/* Persyaratan Dokumen (Placeholder) */}
            <div className="rounded-xl border border-neutral-200 bg-[#F8FAFC] p-4">
              <h3 className="flex items-center gap-2 font-bold text-[#04202E]">
                <FileText className="h-4 w-4 text-[#1786B4]" />
                Persyaratan Dokumen
              </h3>
              <ul className="mt-3 space-y-2 text-[#2A0800]/80">
                {service.requirementsPlaceholder.map((req) => (
                  <li key={req} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1786B4]" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Alur Pengurusan */}
            <div>
              <h3 className="font-bold text-[#04202E]">Alur Pengurusan</h3>
              <div className="mt-2.5 space-y-2 text-[#2A0800]/85">
                {service.flowPlaceholder.map((step) => (
                  <p key={step} className="rounded-lg border border-neutral-200 px-3.5 py-2.5">
                    {step}
                  </p>
                ))}
              </div>
            </div>

            {/* Informasi Biaya & Estimasi Waktu (Placeholder) */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-neutral-200 p-4">
                <span className="flex items-center gap-1.5 text-xs font-bold text-[#0F5E83]">
                  <Banknote className="h-4 w-4" />
                  Informasi Biaya
                </span>
                <p className="mt-1.5 text-xs leading-relaxed text-[#2A0800]/80">
                  {service.feePlaceholder}
                </p>
              </div>
              <div className="rounded-xl border border-neutral-200 p-4">
                <span className="flex items-center gap-1.5 text-xs font-bold text-[#0F5E83]">
                  <Clock className="h-4 w-4" />
                  Estimasi Waktu
                </span>
                <p className="mt-1.5 text-xs leading-relaxed text-[#2A0800]/80">
                  {service.durationPlaceholder}
                </p>
              </div>
            </div>
          </div>

          {/* Tombol Aksi */}
          <div className="mt-7 flex flex-col justify-end gap-2.5 border-t border-neutral-200 pt-5 sm:flex-row">
            <button
              type="button"
              onClick={onClose}
              className="interactive-btn rounded-xl border border-neutral-300 px-4 py-2.5 text-sm font-semibold text-[#04202E] hover:bg-[#F8FAFC] sm:rounded-lg"
            >
              Tutup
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
              Konsultasi / Ajukan via WhatsApp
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