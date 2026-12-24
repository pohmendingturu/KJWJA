import React, { useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  FileText,
  Banknote,
  MessageCircle,
  Share2,
} from "lucide-react";
import { buildWhatsAppUrl } from "../data/kjwjaData";
import ShareItemModal from "../components/ShareItemModal";

export default function ServiceDetailPage({ service, onBack, onShareItem }) {
  const [localShareItem, setLocalShareItem] = useState(null);

  if (!service) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
        <p className="text-base font-bold text-[#04202E]">
          Layanan jasa tidak ditemukan atau belum dipilih.
        </p>
        <button
          type="button"
          onClick={onBack}
          className="interactive-btn mt-4 inline-flex items-center gap-2 rounded-lg bg-[#1786B4] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F5E83]"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali ke Layanan Jasa
        </button>
      </main>
    );
  }

  const fullDescription = service.description || service.shortDesc || "";

  const waUrl = buildWhatsAppUrl(
    `Halo Admin KJWJA, saya ingin berkonsultasi mengenai layanan ${service.title}.`
  );

  const handleOpenShare = () => {
    const payload = {
      type: "jasa",
      id: service.id,
      title: service.title,
      subtitle: service.category || "Biro Jasa Kendaraan",
      description: service.summary || service.shortDesc,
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
        <div className="flex items-start gap-3">
          <img
            src="/logo.svg"
            alt="Logo KJWJA Koperasi Indonesia"
            className="mt-1 h-10 w-10 shrink-0 rounded-lg border border-neutral-200 bg-white object-contain p-1"
          />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#1786B4]">
              KJWJA • {service.category || "Biro Jasa Kendaraan"} • {service.code}
            </span>
            <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-[#04202E] sm:text-3xl">
              {service.title}
            </h1>
          </div>
        </div>

        {service.image && (
          <div className="relative mt-6 h-64 overflow-hidden rounded-2xl border border-neutral-200 bg-[#F8FAFC] sm:h-80">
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

        <div className="mt-8 space-y-6 text-sm">
          <div>
            <h2 className="text-base font-bold text-[#04202E]">
              Deskripsi Lengkap Layanan
            </h2>
            <p className="mt-2 whitespace-pre-line leading-relaxed text-[#2A0800]/85">
              {fullDescription}
            </p>
            {Array.isArray(service.variants) && service.variants.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {service.variants.map((variant) => (
                  <span
                    key={variant}
                    className="rounded-lg bg-[#E1F2FA] px-3 py-1 text-xs font-semibold text-[#0F5E83]"
                  >
                    {variant}
                  </span>
                ))}
              </div>
            )}
          </div>

          {Array.isArray(service.requirementsPlaceholder) &&
            service.requirementsPlaceholder.length > 0 && (
              <div className="rounded-2xl border border-neutral-200 bg-[#F8FAFC] p-5 sm:p-6">
                <h2 className="flex items-center gap-2 font-bold text-[#04202E]">
                  <FileText className="h-4 w-4 text-[#1786B4]" />
                  Persyaratan Dokumen
                </h2>
                <ul className="mt-3 space-y-2 text-[#2A0800]/80">
                  {service.requirementsPlaceholder.map((req) => (
                    <li key={req} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1786B4]" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

          {Array.isArray(service.flowPlaceholder) &&
            service.flowPlaceholder.length > 0 && (
              <div>
                <h2 className="font-bold text-[#04202E]">Alur Pengurusan</h2>
                <div className="mt-3 space-y-2.5 text-[#2A0800]/85">
                  {service.flowPlaceholder.map((step) => (
                    <p
                      key={step}
                      className="rounded-xl border border-neutral-200 px-4 py-3"
                    >
                      {step}
                    </p>
                  ))}
                </div>
              </div>
            )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-neutral-200 p-5">
              <span className="flex items-center gap-1.5 text-xs font-bold text-[#0F5E83]">
                <Banknote className="h-4 w-4" />
                Informasi Biaya
              </span>
              <p className="mt-1.5 text-xs leading-relaxed text-[#2A0800]/80">
                {service.feePlaceholder}
              </p>
            </div>
            <div className="rounded-2xl border border-neutral-200 p-5">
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

        <div className="mt-8 flex flex-col gap-2.5 border-t border-neutral-200 pt-5 sm:flex-row sm:justify-end">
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
            className="interactive-btn inline-flex items-center justify-center gap-2 rounded-xl bg-[#1786B4] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0F5E83] sm:rounded-lg"
          >
            <MessageCircle className="h-4 w-4" />
            Konsultasi / Ajukan via WhatsApp
          </a>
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