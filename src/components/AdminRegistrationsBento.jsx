import { useMemo, useState } from "react";
import {
  CheckCircle2,
  Download,
  Eye,
  FileDown,
  Loader2,
  Trash2,
  XCircle,
} from "lucide-react";
import AnimatedContent from "./AnimatedContent";
import CountUp from "./CountUp";
import ShinyText from "./ShinyText";
import SpotlightCard from "./SpotlightCard";
import {
  exportRecapRegistrationsPdf,
  exportSingleRegistrationPdf,
} from "../lib/registrationPdf";

const FILTERS = [
  { key: "all", label: "Semua" },
  { key: "pending", label: "Menunggu" },
  { key: "approved", label: "Diterima" },
  { key: "rejected", label: "Ditolak" },
];

const STATUS_STYLE = {
  pending: "bg-amber-50 text-amber-700 border border-amber-200",
  approved: "bg-emerald-50 text-emerald-700 border border-emerald-200",
  rejected: "bg-rose-50 text-rose-700 border border-rose-200",
};

const STATUS_TEXT = {
  pending: "Menunggu",
  approved: "Diterima",
  rejected: "Ditolak",
};

function formatRupiah(amount) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);
}

export default function AdminRegistrationsBento({
  registrations = [],
  loading = false,
  updatingId = null,
  onUpdateStatus,
  onViewKtp,
  onDownloadKtp,
  onDelete,
}) {
  const [activeFilter, setActiveFilter] = useState("all");

  const stats = useMemo(() => {
    const total = registrations.length;
    const pending = registrations.filter((r) => r.status === "pending").length;
    const approved = registrations.filter((r) => r.status === "approved").length;
    const rejected = registrations.filter((r) => r.status === "rejected").length;
    return { total, pending, approved, rejected };
  }, [registrations]);

  const filteredList = useMemo(() => {
    if (activeFilter === "all") return registrations;
    return registrations.filter((item) => item.status === activeFilter);
  }, [registrations, activeFilter]);

  const currentFilterLabel =
    FILTERS.find((f) => f.key === activeFilter)?.label || "Semua";

  return (
    <AnimatedContent
      distance={24}
      duration={0.55}
      trigger="mount"
      className="space-y-5"
    >
      {/* Baris Bento Ringkasan Angka */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <SpotlightCard
          theme="light"
          intensity={0.1}
          spotlightColor="#1786b4"
          className="rounded-2xl p-4"
        >
          <p className="text-xs font-medium text-slate-500">Total Pendaftar</p>
          <div className="mt-1 text-2xl font-bold text-[#04202E] tabular-nums">
            <CountUp to={stats.total} duration={0.9} trigger="load" />
          </div>
        </SpotlightCard>

        <SpotlightCard
          theme="light"
          intensity={0.1}
          spotlightColor="#f59e0b"
          className="rounded-2xl p-4"
        >
          <p className="text-xs font-medium text-slate-500">
            Menunggu Konfirmasi
          </p>
          <div className="mt-1 text-2xl font-bold text-amber-600 tabular-nums">
            <CountUp to={stats.pending} duration={0.9} trigger="load" />
          </div>
        </SpotlightCard>

        <SpotlightCard
          theme="light"
          intensity={0.1}
          spotlightColor="#10b981"
          className="rounded-2xl p-4"
        >
          <p className="text-xs font-medium text-slate-500">Diterima</p>
          <div className="mt-1 text-2xl font-bold text-emerald-600 tabular-nums">
            <CountUp to={stats.approved} duration={0.9} trigger="load" />
          </div>
        </SpotlightCard>

        <SpotlightCard
          theme="light"
          intensity={0.1}
          spotlightColor="#f43f5e"
          className="rounded-2xl p-4"
        >
          <p className="text-xs font-medium text-slate-500">Ditolak</p>
          <div className="mt-1 text-2xl font-bold text-rose-600 tabular-nums">
            <CountUp to={stats.rejected} duration={0.9} trigger="load" />
          </div>
        </SpotlightCard>
      </div>

      {/* Kartu Bento Utama (Tabel Pendaftar Tanpa Foto Profil) */}
      <SpotlightCard
        theme="light"
        intensity={0.08}
        spotlightColor="#1786b4"
        className="overflow-hidden rounded-3xl p-4 sm:p-6"
      >
        {/* Toolbar Filter + Tombol Export Rekap PDF */}
        <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="tablist"
            aria-label="Filter status pendaftar"
          >
            {FILTERS.map((tab) => {
              const isActive = activeFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.key)}
                  className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-[background-color,color] duration-200 ${
                    isActive
                      ? "bg-[#04202E] text-white"
                      : "text-slate-600 hover:bg-slate-100 hover:text-[#04202E]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            disabled={filteredList.length === 0}
            onClick={() =>
              exportRecapRegistrationsPdf(filteredList, currentFilterLabel)
            }
            className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-[#04202E] transition-[background-color,border-color] duration-200 hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Export Rekap PDF</span>
          </button>
        </div>

        {/* Tabel Data */}
        <div className="mt-2 overflow-x-auto">
          {loading ? (
            <div className="flex items-center justify-center gap-2 py-12 text-sm text-slate-500">
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Memuat data pendaftar...</span>
            </div>
          ) : filteredList.length === 0 ? (
            <div className="py-12 text-center text-sm text-slate-500">
              Belum ada data pendaftar pada kategori{" "}
              <span className="font-medium text-slate-700">
                {currentFilterLabel}
              </span>
              .
            </div>
          ) : (
            <table className="w-full min-w-[820px] text-left">
              <thead>
                <tr className="border-b border-slate-100 text-xs font-semibold uppercase tracking-wide text-slate-400">
                  <th className="py-3 pr-4">Pendaftar</th>
                  <th className="py-3 px-4">Simpanan</th>
                  <th className="py-3 px-4 text-right">Total</th>
                  <th className="py-3 px-4 text-center">Status</th>
                  <th className="py-3 pl-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredList.map((item) => {
                  const isBusy = updatingId === item.id;
                  const statusClass =
                    STATUS_STYLE[item.status] || STATUS_STYLE.pending;
                  const statusLabel =
                    STATUS_TEXT[item.status] || STATUS_TEXT.pending;

                  return (
                    <tr
                      key={item.id}
                      className="transition-[background-color] duration-150 hover:bg-slate-50/70"
                    >
                      {/* Tanpa foto profil */}
                      <td className="py-3.5 pr-4">
                        <div className="font-semibold text-[#04202E]">
                          {item.full_name}
                        </div>
                        <div className="text-xs text-slate-500">
                          WA: {item.whatsapp} • NIK: {item.nik}
                        </div>
                      </td>

                      <td className="py-3.5 px-4 text-slate-700">
                        {item.mandatory_plan === "tahunan"
                          ? "Tahunan"
                          : "Bulanan"}
                        {Number(item.voluntary_amount) > 0 && (
                          <div className="text-xs text-slate-500">
                            + Sukarela {formatRupiah(item.voluntary_amount)}
                          </div>
                        )}
                      </td>

                      <td className="py-3.5 px-4 text-right font-semibold text-[#04202E] tabular-nums">
                        {formatRupiah(item.total_amount)}
                      </td>

                      <td className="py-3.5 px-4 text-center">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusClass}`}
                        >
                          {statusLabel}
                        </span>
                      </td>

                      <td className="py-3.5 pl-4">
                        <div className="flex items-center justify-end gap-1.5">
                          {/* Tombol Terima */}
                          <button
                            type="button"
                            disabled={isBusy || item.status === "approved"}
                            onClick={() => onUpdateStatus?.(item.id, "approved")}
                            title="Terima Pendaftar"
                            aria-label={`Terima ${item.full_name}`}
                            className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1.5 text-xs font-medium text-emerald-700 transition-[background-color] duration-150 hover:bg-emerald-100 disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            <span>Terima</span>
                          </button>

                          {/* Tombol Tolak */}
                          <button
                            type="button"
                            disabled={isBusy || item.status === "rejected"}
                            onClick={() => onUpdateStatus?.(item.id, "rejected")}
                            title="Tolak Pendaftar"
                            aria-label={`Tolak ${item.full_name}`}
                            className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-1.5 text-xs font-medium text-rose-700 transition-[background-color] duration-150 hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            <XCircle className="h-3.5 w-3.5" />
                            <span>Tolak</span>
                          </button>

                          {/* Lihat Foto KTP */}
                          {item.ktp_path && (
                            <button
                              type="button"
                              onClick={() =>
                                onViewKtp?.(item.ktp_path, item.full_name)
                              }
                              title="Lihat Foto KTP"
                              aria-label={`Lihat KTP ${item.full_name}`}
                              className="inline-flex items-center justify-center rounded-full border border-slate-200 p-1.5 text-slate-600 transition-[background-color,color] duration-150 hover:bg-slate-100 hover:text-[#04202E]"
                            >
                              <Eye className="h-3.5 w-3.5" />
                            </button>
                          )}

                          {/* Download Foto KTP */}
                          {item.ktp_path && (
                            <button
                              type="button"
                              onClick={() =>
                                onDownloadKtp?.(item.ktp_path, item.full_name)
                              }
                              title="Download Foto KTP"
                              aria-label={`Download KTP ${item.full_name}`}
                              className="inline-flex items-center justify-center rounded-full border border-slate-200 p-1.5 text-[#1786b4] transition-[background-color] duration-150 hover:bg-sky-50"
                            >
                              <Download className="h-3.5 w-3.5" />
                            </button>
                          )}

                          {/* Tombol PDF Per Pendaftar (Terpisah dari Rekap) */}
                          <button
                            type="button"
                            onClick={() => exportSingleRegistrationPdf(item)}
                            title="Download PDF Pendaftar"
                            aria-label={`Download PDF ${item.full_name}`}
                            className="inline-flex items-center justify-center rounded-full border border-slate-200 p-1.5 text-[#1786b4] transition-[background-color] duration-150 hover:bg-sky-50"
                          >
                            <FileDown className="h-3.5 w-3.5" />
                          </button>

                          {/* Tombol Hapus Pendaftaran */}
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => onDelete?.(item)}
                            title="Hapus Pendaftaran"
                            aria-label={`Hapus pendaftaran ${item.full_name}`}
                            className="inline-flex items-center justify-center rounded-full border border-rose-200 bg-rose-50 p-1.5 text-rose-700 transition-[background-color] duration-150 hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>

        {/* Footer keterangan Bento */}
        <div className="mt-5 border-t border-slate-100 pt-4">
          <h3 className="text-lg font-bold text-[#04202E]">
            <ShinyText
              text="Kelola Pendaftar Anggota"
              color="#04202E"
              shineColor="#1786b4"
              speed={3}
              trigger="hover"
            />
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Filter status pendaftar, terima atau tolak pengajuan, tinjau atau
            unduh foto KTP secara aman, hapus data pendaftar, serta unduh rekap
            atau formulir PDF masing-masing anggota.
          </p>
        </div>
      </SpotlightCard>
    </AnimatedContent>
  );
}