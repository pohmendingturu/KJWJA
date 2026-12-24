import React, { useCallback, useEffect, useState } from "react";
import {
  AlertCircle,
  CalendarDays,
  Car,
  CheckCircle2,
  ExternalLink,
  Image as ImageIcon,
  ImagePlus,
  LogOut,
  Megaphone,
  Package,
  Pencil,
  Plus,
  RefreshCw,
  Trash2,
  X,
} from "lucide-react";
import { supabase } from "../lib/supabaseClient";
import { uploadKjwjaImage } from "../lib/kjwjaApi";

const SECTIONS = [
  {
    key: "products",
    label: "Produk Koperasi",
    table: "products",
    icon: Package,
    fields: [
      { name: "name", label: "Nama Produk", required: true, placeholder: "Contoh: Beras Pandan Wangi 5kg" },
      { name: "category", label: "Kategori", required: true, placeholder: "Sembako & Beras / Obat & Kesehatan / Minuman / Produk Lainnya" },
      { name: "price_label", label: "Label Harga", required: true, placeholder: "Contoh: Rp 75.000" },
      { name: "stock_status", label: "Status Stok", required: true, placeholder: "Tersedia / Habis" },
      {
        name: "summary",
        label: "Deskripsi Singkat (Tampil di Kartu Depan)",
        type: "textarea",
        rows: 2,
        required: true,
        placeholder: "Contoh: Suplemen propolis alami untuk membantu menjaga daya tahan tubuh.",
      },
      {
        name: "short_desc",
        label: "Deskripsi Lengkap (Tampil di Halaman Detail Produk)",
        type: "textarea",
        rows: 5,
        required: true,
        placeholder: "Tulis manfaat lengkap, keunggulan, aturan pakai, dan informasi detail produk.",
      },
      { name: "image", label: "Foto Produk (Upload atau URL)", type: "image", placeholder: "/Produk/nama-foto.webp atau https://..." },
      { name: "is_health_product", label: "Produk Kesehatan / Herbal (BPOM)", type: "checkbox" },
      { name: "compliance_note", label: "Catatan Izin Edar / Kepatuhan", placeholder: "Opsional, misal: Terdaftar BPOM & Halal" },
    ],
  },
  {
    key: "services",
    label: "Layanan Jasa",
    table: "services",
    icon: Car,
    fields: [
      { name: "code", label: "Kode Layanan", required: true, placeholder: "Contoh: STNK / BPKB / SIM" },
      { name: "title", label: "Judul Layanan", required: true, placeholder: "Contoh: Perpanjangan STNK Tahunan" },
      { name: "category", label: "Kategori", required: true, placeholder: "Administrasi Kendaraan / Wisata & Ziarah" },
      {
        name: "summary",
        label: "Deskripsi Singkat (Tampil di Kartu Depan)",
        type: "textarea",
        rows: 2,
        required: true,
        placeholder: "Ringkasan 1 kalimat yang tampil di kartu depan layanan.",
      },
      {
        name: "short_desc",
        label: "Deskripsi Lengkap (Tampil di Halaman Detail Jasa)",
        type: "textarea",
        rows: 5,
        required: true,
        placeholder: "Penjelasan lengkap mengenai cakupan dan alur layanan jasa.",
      },
      { name: "fee_placeholder", label: "Estimasi Biaya", placeholder: "Contoh: Sesuai tarif resmi + jasa" },
      { name: "duration_placeholder", label: "Estimasi Durasi", placeholder: "Contoh: 1-2 hari kerja" },
      { name: "image", label: "Foto Layanan (Upload atau URL)", type: "image", placeholder: "/LayananJasa/nama-foto.webp" },
    ],
  },
  {
    key: "gallery_items",
    label: "Dokumentasi & Aktivitas",
    table: "gallery_items",
    icon: ImageIcon,
    fields: [
      {
        name: "section",
        label: "Posisi di Beranda",
        type: "select",
        required: true,
        options: [
          { value: "dokumentasi_layanan", label: "Carousel Dokumentasi Layanan" },
          { value: "aktivitas", label: "Galeri Aktivitas KJWJA Koperasi" },
        ],
      },
      { name: "title", label: "Judul Foto", required: true, placeholder: "Contoh: Unit Biro Jasa SIM" },
      { name: "caption", label: "Keterangan Singkat", type: "textarea", placeholder: "Keterangan singkat yang tampil di atas foto" },
      { name: "image", label: "Foto (Upload atau URL)", type: "image", required: true, placeholder: "/dokumentasi/nama-foto.webp atau https://..." },
      { name: "is_featured", label: "Jadikan Foto Utama (khusus Galeri Aktivitas)", type: "checkbox" },
    ],
  },
  {
    key: "agenda_items",
    label: "Berita & Kegiatan",
    table: "agenda_items",
    icon: CalendarDays,
    fields: [
      { name: "title", label: "Judul Berita / Kegiatan", required: true, placeholder: "Contoh: Pertemuan KJWJA DIY" },
      { name: "category", label: "Kategori", required: true, placeholder: "Berita / Agenda / Sosial" },
      { name: "event_date", label: "Tanggal", required: true, placeholder: "Contoh: 8 November 2024" },
      { name: "location", label: "Lokasi", placeholder: "Contoh: Jl. Dongkelan No. 351, Sewon, Bantul" },
      { name: "summary", label: "Ringkasan", type: "textarea", required: true, placeholder: "Ringkasan isi berita atau agenda kegiatan" },
      { name: "image", label: "Foto Dokumentasi (Upload atau URL)", type: "image", placeholder: "/dokumentasi/fotoberita1.webp" },
    ],
  },
  {
    key: "announcements",
    label: "Pengumuman",
    table: "announcements",
    icon: Megaphone,
    fields: [
      { name: "title", label: "Judul Pengumuman", required: true, placeholder: "Contoh: Jam Layanan Kantor" },
      { name: "category", label: "Kategori", required: true, placeholder: "Info Layanan / Pengumuman" },
      { name: "published_date", label: "Tanggal", required: true, placeholder: "Contoh: 24 Desember 2026" },
      { name: "summary", label: "Isi Singkat", type: "textarea", required: true, placeholder: "Teks pengumuman yang tampil di Beranda" },
    ],
  },
];

function generateId(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 6)}`;
}

function createEmptyForm(section) {
  const initial = {};
  for (const field of section.fields) {
    if (field.type === "checkbox") {
      initial[field.name] = false;
    } else if (field.type === "select" && field.options?.length > 0) {
      initial[field.name] = field.options[0].value;
    } else {
      initial[field.name] = "";
    }
  }
  return initial;
}

export default function AdminDashboardPage({
  session,
  onLogout,
  onBackToPublic,
}) {
  const [activeKey, setActiveKey] = useState("products");
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState(() =>
    createEmptyForm(SECTIONS[0])
  );

  const activeSection =
    SECTIONS.find((sec) => sec.key === activeKey) || SECTIONS[0];

  const fetchItems = useCallback(async () => {
    if (!supabase) return;
    setLoading(true);
    setStatusMessage(null);

    const { data, error } = await supabase
      .from(activeSection.table)
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setStatusMessage({
        type: "error",
        text: `Gagal memuat ${activeSection.label}: ${error.message}`,
      });
      setItems([]);
    } else {
      setItems(data || []);
    }

    setLoading(false);
  }, [activeSection.table, activeSection.label]);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const handleOpenCreate = () => {
    setEditingItem(null);
    setFormData(createEmptyForm(activeSection));
    setStatusMessage(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (item) => {
    setEditingItem(item);
    const nextForm = {};
    for (const field of activeSection.fields) {
      if (field.type === "checkbox") {
        nextForm[field.name] = Boolean(item[field.name]);
      } else if (field.type === "select" && field.options?.length > 0) {
        nextForm[field.name] = item[field.name] || field.options[0].value;
      } else {
        nextForm[field.name] = item[field.name] ?? "";
      }
    }
    setFormData(nextForm);
    setStatusMessage(null);
    setModalOpen(true);
  };

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field.name]: value,
    }));
  };

  const handleImageUpload = async (field, event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    setStatusMessage(null);
    try {
      const publicUrl = await uploadKjwjaImage(file, activeSection.key);
      handleFieldChange(field, publicUrl);
      setStatusMessage({
        type: "success",
        text: "Foto berhasil diunggah ke Supabase Storage.",
      });
    } catch (err) {
      setStatusMessage({
        type: "error",
        text: err.message || "Gagal mengunggah foto.",
      });
    } finally {
      setUploadingImage(false);
      event.target.value = "";
    }
  };

  const handleSave = async (event) => {
    event.preventDefault();
    if (!supabase) return;

    setSaving(true);
    setStatusMessage(null);

    const payload = {};
    for (const field of activeSection.fields) {
      if (field.type === "checkbox") {
        payload[field.name] = Boolean(formData[field.name]);
      } else {
        payload[field.name] = String(formData[field.name] || "").trim();
      }
    }

    let error;
    if (editingItem) {
      const res = await supabase
        .from(activeSection.table)
        .update(payload)
        .eq("id", editingItem.id);
      error = res.error;
    } else {
      payload.id = generateId(activeSection.key.slice(0, 3));
      const res = await supabase.from(activeSection.table).insert([payload]);
      error = res.error;
    }

    setSaving(false);

    if (error) {
      setStatusMessage({
        type: "error",
        text: `Gagal menyimpan data: ${error.message}`,
      });
      return;
    }

    setModalOpen(false);
    setEditingItem(null);
    setStatusMessage({
      type: "success",
      text: editingItem
        ? `${activeSection.label} berhasil diperbarui.`
        : `${activeSection.label} baru berhasil ditambahkan.`,
    });
    fetchItems();
  };

  const handleDelete = async (item) => {
    if (!supabase) return;
    const label = item.name || item.title || item.id;
    const confirmed = window.confirm(
      `Yakin ingin menghapus "${label}" dari ${activeSection.label}?`
    );
    if (!confirmed) return;

    setStatusMessage(null);
    const { error } = await supabase
      .from(activeSection.table)
      .delete()
      .eq("id", item.id);

    if (error) {
      setStatusMessage({
        type: "error",
        text: `Gagal menghapus data: ${error.message}`,
      });
      return;
    }

    setStatusMessage({
      type: "success",
      text: `"${label}" berhasil dihapus.`,
    });
    fetchItems();
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#04202E]">
      {/* Header Atas Dashboard */}
      <header className="sticky top-0 z-20 border-b border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <img
              src="/logo.svg"
              alt="Logo KJWJA"
              className="h-9 w-auto object-contain"
            />
            <div>
              <h1 className="text-base font-extrabold leading-tight text-[#04202E]">
                Dashboard Admin KJWJA
              </h1>
              <p className="text-xs text-[#04202E]/65">
                {session?.user?.email || "Pengurus Aktif"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onBackToPublic}
              className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-300 bg-white px-3.5 py-2 text-xs font-bold text-[#04202E] transition-colors duration-150 hover:bg-[#F8FAFC]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Lihat Website</span>
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#04202E] px-3.5 py-2 text-xs font-bold text-white transition-colors duration-150 hover:bg-[#0F5E83]"
            >
              <LogOut className="h-3.5 w-3.5" />
              Keluar
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
        {/* Tab Navigasi 5 Modul Data */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {SECTIONS.map((section) => {
            const Icon = section.icon;
            const isActive = section.key === activeKey;
            return (
              <button
                key={section.key}
                type="button"
                onClick={() => setActiveKey(section.key)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors duration-150 ${
                  isActive
                    ? "bg-[#1786B4] text-white"
                    : "border border-neutral-200 bg-white text-[#04202E] hover:border-[#1786B4] hover:text-[#1786B4]"
                }`}
              >
                <Icon className="h-4 w-4" />
                {section.label}
              </button>
            );
          })}
        </div>

        {/* Baris Judul & Tombol Aksi */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold text-[#04202E]">
              Kelola {activeSection.label}
            </h2>
            <p className="mt-0.5 text-xs text-[#04202E]/65">
              Total data tersimpan:{" "}
              <strong className="tabular-nums text-[#04202E]">
                {items.length}
              </strong>
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={fetchItems}
              disabled={loading}
              aria-label="Muat ulang data"
              className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-xs font-bold text-[#04202E] transition-colors duration-150 hover:bg-[#F8FAFC] disabled:opacity-60"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              Refresh
            </button>

            <button
              type="button"
              onClick={handleOpenCreate}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#1786B4] px-4 py-2.5 text-xs font-bold text-white transition-colors duration-150 hover:bg-[#0F5E83]"
            >
              <Plus className="h-4 w-4" />
              Tambah Baru
            </button>
          </div>
        </div>

        {/* Notifikasi Sukses / Error */}
        {statusMessage && (
          <div
            role="status"
            className={`mt-4 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs font-medium leading-relaxed ${
              statusMessage.type === "success"
                ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                : "border-red-200 bg-red-50 text-red-900"
            }`}
          >
            {statusMessage.type === "success" ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
            ) : (
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
            )}
            <span>{statusMessage.text}</span>
          </div>
        )}

        {/* Daftar Data */}
        <div className="mt-5 overflow-hidden rounded-2xl border border-neutral-200 bg-white">
          {loading ? (
            <div className="px-6 py-12 text-center text-sm font-medium text-[#04202E]/65">
              Memuat data dari Supabase...
            </div>
          ) : items.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <p className="text-sm font-bold text-[#04202E]">
                Belum ada data di {activeSection.label}
              </p>
              <p className="mt-1 text-xs text-[#04202E]/65">
                Klik tombol <strong>Tambah Baru</strong> di atas untuk
                menambahkan data pertama.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-neutral-200">
              {items.map((item) => {
                const title = item.name || item.title || item.id;
                const desc =
                  item.summary || item.short_desc || item.caption || "";
                const meta =
                  item.price_label ||
                  item.event_date ||
                  item.published_date ||
                  item.code ||
                  (item.section === "dokumentasi_layanan"
                    ? "Dokumentasi Layanan"
                    : item.section === "aktivitas"
                    ? item.is_featured
                      ? "Aktivitas (Utama)"
                      : "Aktivitas"
                    : "");

                return (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center sm:p-5"
                  >
                    <div className="flex min-w-0 flex-1 items-start gap-3.5">
                      {item.image && (
                        <img
                          src={item.image}
                          alt={title}
                          className="h-14 w-14 shrink-0 rounded-xl border border-neutral-200 object-cover"
                        />
                      )}

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          {item.category && (
                            <span className="rounded bg-[#E1F2FA] px-2 py-0.5 font-bold text-[#0F5E83]">
                              {item.category}
                            </span>
                          )}
                          {meta && (
                            <span className="tabular-nums font-semibold text-[#04202E]/70">
                              {meta}
                            </span>
                          )}
                          {item.stock_status && (
                            <span className="font-medium text-[#04202E]/65">
                              • Stok: {item.stock_status}
                            </span>
                          )}
                        </div>

                        <h3 className="mt-1.5 text-sm font-extrabold text-[#04202E]">
                          {title}
                        </h3>

                        {desc && (
                          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#04202E]/75">
                            {desc}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleOpenEdit(item)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-3 py-2 text-xs font-bold text-[#04202E] transition-colors duration-150 hover:border-[#1786B4] hover:text-[#1786B4]"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(item)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-bold text-red-700 transition-colors duration-150 hover:bg-red-100"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Hapus
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>

      {/* Modal Form Tambah / Edit */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#04202E]/60 p-4"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-neutral-200 pb-3.5">
              <h3 className="text-base font-extrabold text-[#04202E]">
                {editingItem ? "Edit" : "Tambah"} {activeSection.label}
              </h3>
              <button
                type="button"
                aria-label="Tutup form"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-[#04202E]/65 hover:bg-[#F8FAFC] hover:text-[#04202E]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-4 space-y-3.5">
              {activeSection.fields.map((field) => (
                <div key={field.name}>
                  {field.type === "checkbox" ? (
                    <label className="flex items-center gap-2.5 text-xs font-bold text-[#04202E]">
                      <input
                        type="checkbox"
                        checked={Boolean(formData[field.name])}
                        onChange={(e) =>
                          handleFieldChange(field, e.target.checked)
                        }
                        className="h-4 w-4 rounded border-neutral-300 text-[#1786B4] focus:ring-[#1786B4]"
                      />
                      {field.label}
                    </label>
                  ) : field.type === "select" ? (
                    <>
                      <label className="block text-xs font-bold text-[#04202E]">
                        {field.label}
                        {field.required && (
                          <span className="ml-0.5 text-red-600">*</span>
                        )}
                      </label>
                      <select
                        required={Boolean(field.required)}
                        value={formData[field.name] ?? ""}
                        onChange={(e) =>
                          handleFieldChange(field, e.target.value)
                        }
                        className="mt-1 w-full rounded-xl border border-neutral-300 bg-[#F8FAFC] px-3.5 py-2 text-sm text-[#04202E] outline-none transition-colors duration-150 focus:border-[#1786B4] focus:bg-white"
                      >
                        {(field.options || []).map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </>
                  ) : field.type === "image" ? (
                    <div>
                      <label className="block text-xs font-bold text-[#04202E]">
                        {field.label}
                        {field.required && (
                          <span className="ml-0.5 text-red-600">*</span>
                        )}
                      </label>
                      <div className="mt-1.5 flex flex-wrap items-center gap-3">
                        {formData[field.name] && (
                          <img
                            src={formData[field.name]}
                            alt="Pratinjau foto"
                            className="h-16 w-16 rounded-xl border border-neutral-200 object-cover"
                          />
                        )}
                        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#1786B4] bg-[#E1F2FA] px-3.5 py-2 text-xs font-bold text-[#0F5E83] transition-colors duration-150 hover:bg-[#1786B4] hover:text-white">
                          <ImagePlus className="h-4 w-4" />
                          {uploadingImage ? "Mengunggah..." : "Pilih Foto dari Perangkat"}
                          <input
                            type="file"
                            accept="image/*"
                            disabled={uploadingImage}
                            onChange={(e) => handleImageUpload(field, e)}
                            className="hidden"
                          />
                        </label>
                      </div>
                      <input
                        type="text"
                        required={Boolean(field.required)}
                        value={formData[field.name] ?? ""}
                        onChange={(e) =>
                          handleFieldChange(field, e.target.value)
                        }
                        placeholder={field.placeholder || ""}
                        className="mt-2 w-full rounded-xl border border-neutral-300 bg-[#F8FAFC] px-3.5 py-2 text-xs text-[#04202E] outline-none transition-colors duration-150 focus:border-[#1786B4] focus:bg-white"
                      />
                    </div>
                  ) : (
                    <>
                      <label className="block text-xs font-bold text-[#04202E]">
                        {field.label}
                        {field.required && (
                          <span className="ml-0.5 text-red-600">*</span>
                        )}
                      </label>
                      {field.type === "textarea" ? (
                        <textarea
                          rows={field.rows || 3}
                          required={Boolean(field.required)}
                          value={formData[field.name] ?? ""}
                          onChange={(e) =>
                            handleFieldChange(field, e.target.value)
                          }
                          placeholder={field.placeholder || ""}
                          className="mt-1 w-full rounded-xl border border-neutral-300 bg-[#F8FAFC] px-3.5 py-2 text-sm text-[#04202E] outline-none transition-colors duration-150 focus:border-[#1786B4] focus:bg-white"
                        />
                      ) : (
                        <input
                          type="text"
                          required={Boolean(field.required)}
                          value={formData[field.name] ?? ""}
                          onChange={(e) =>
                            handleFieldChange(field, e.target.value)
                          }
                          placeholder={field.placeholder || ""}
                          className="mt-1 w-full rounded-xl border border-neutral-300 bg-[#F8FAFC] px-3.5 py-2 text-sm text-[#04202E] outline-none transition-colors duration-150 focus:border-[#1786B4] focus:bg-white"
                        />
                      )}
                    </>
                  )}
                </div>
              ))}

              <div className="flex items-center justify-end gap-2 border-t border-neutral-200 pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-neutral-300 px-4 py-2 text-xs font-bold text-[#04202E] hover:bg-[#F8FAFC]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving || uploadingImage}
                  className="rounded-xl bg-[#1786B4] px-5 py-2 text-xs font-bold text-white transition-colors duration-150 hover:bg-[#0F5E83] disabled:opacity-60"
                >
                  {saving ? "Menyimpan..." : "Simpan Data"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}