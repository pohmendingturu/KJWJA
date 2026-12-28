import React, { useCallback, useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  CalendarDays,
  Car,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Image as ImageIcon,
  ImagePlus,
  LogOut,
  Megaphone,
  Menu,
  Music,
  Package,
  PanelLeftClose,
  PanelLeftOpen,
  Pencil,
  Pin,
  Plus,
  RefreshCw,
  Star,
  Tag,
  Trash2,
  Upload,
  Users,
  X,
} from "lucide-react";
import { supabase } from "../lib/supabaseClient";
import {
  deleteMemberRegistration,
  downloadKtpImage,
  fetchMemberRegistrations,
  getKtpSignedUrl,
  updateMemberRegistrationStatus,
  uploadKjwjaAudio,
  uploadKjwjaImage,
} from "../lib/kjwjaApi";
import AdminRegistrationsBento from "../components/AdminRegistrationsBento";

const MAX_PRODUCT_IMAGES = 11;

const SECTIONS = [
  {
    key: "products",
    label: "Produk Koperasi",
    table: "products",
    icon: Package,
    fields: [
      { name: "name", label: "Nama Produk", required: true, placeholder: "Contoh: Beras Pandan Wangi 5kg" },
      {
        name: "category",
        label: "Kategori",
        type: "select",
        required: true,
        options: [
          { value: "Obat & Kesehatan", label: "Obat & Kesehatan" },
          { value: "Minuman", label: "Minuman" },
          { value: "Produk Lainnya", label: "Produk Lainnya" },
          { value: "Sembako & Beras", label: "Sembako & Beras" },
          { value: "Konveksi & Kaos", label: "Konveksi & Kaos" },
          { value: "Ritel & Lainnya", label: "Ritel & Lainnya" },
        ],
      },
      { name: "price_label", label: "Label Harga Tampil", required: true, placeholder: "Otomatis atau isi manual, misal: Rp 75.000" },
      { name: "pricing_config", label: "Harga, Diskon & Paket Bertingkat", type: "pricing_config" },
      { name: "stock_status", label: "Status Stok", required: true, placeholder: "Tersedia / Terbatas" },
      { name: "is_pinned", label: "Pin ke Sorotan Beranda (Tetap tampil meski ada produk baru)", type: "checkbox" },
      { name: "is_sold_out", label: "Tandai Produk Habis Terjual (Foto redup & tombol beli nonaktif)", type: "checkbox" },
      {
        name: "summary",
        label: "Deskripsi Singkat (Tampil di Kartu Depan)",
        type: "textarea",
        rows: 3,
        required: true,
        placeholder: "Contoh: Suplemen propolis alami untuk membantu menjaga daya tahan tubuh.",
      },
      {
        name: "short_desc",
        label: "Deskripsi Lengkap (Tampil di Halaman Detail Produk)",
        type: "textarea",
        rows: 10,
        required: true,
        placeholder: "Tulis manfaat lengkap, keunggulan, aturan pakai, dan informasi detail produk.",
      },
      {
        name: "images",
        label: `Foto Produk (Maksimal ${MAX_PRODUCT_IMAGES} Foto)`,
        type: "multi_image",
        placeholder: "https://... atau /Produk/nama-foto.webp",
      },
      { name: "is_health_product", label: "Produk Kesehatan / Herbal (BPOM)", type: "checkbox" },
      { name: "compliance_note", label: "Catatan Izin Edar / Kepatuhan", placeholder: "Opsional, misal: Terdaftar BPOM & Halal" },
    ],
  },
  {
    key: "registrations",
    label: "Pendaftar Anggota",
    table: "member_registrations",
    icon: Users,
    isCustomView: true,
    fields: [],
  },
  {
    key: "services",
    label: "Layanan Jasa",
    table: "services",
    icon: Car,
    fields: [
      { name: "code", label: "Kode Layanan", required: true, placeholder: "Contoh: STNK / BPKB / SIM" },
      { name: "title", label: "Judul Layanan", required: true, placeholder: "Contoh: Perpanjangan STNK Tahunan" },
      {
        name: "category",
        label: "Kategori",
        type: "select",
        required: true,
        options: [
          { value: "Administrasi Kendaraan", label: "Administrasi Kendaraan" },
          { value: "Wisata & Ziarah", label: "Wisata & Ziarah" },
        ],
      },
      {
        name: "summary",
        label: "Deskripsi Singkat (Tampil di Kartu Depan)",
        type: "textarea",
        rows: 3,
        required: true,
        placeholder: "Ringkasan 1 kalimat yang tampil di kartu depan layanan.",
      },
      {
        name: "short_desc",
        label: "Deskripsi Lengkap (Tampil di Halaman Detail Jasa)",
        type: "textarea",
        rows: 10,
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
      { name: "caption", label: "Keterangan Singkat", type: "textarea", rows: 4, placeholder: "Keterangan singkat yang tampil di atas foto" },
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
      {
        name: "category",
        label: "Kategori",
        type: "select",
        required: true,
        options: [
          { value: "Berita", label: "Berita" },
          { value: "Agenda", label: "Agenda" },
          { value: "Sosial", label: "Sosial" },
        ],
      },
      { name: "event_date", label: "Tanggal", required: true, placeholder: "Contoh: 8 November 2024" },
      { name: "location", label: "Lokasi", placeholder: "Contoh: Jl. Dongkelan No. 351, Sewon, Bantul" },
      { name: "summary", label: "Ringkasan", type: "textarea", rows: 8, required: true, placeholder: "Ringkasan isi berita atau agenda kegiatan" },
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
      {
        name: "category",
        label: "Kategori",
        type: "select",
        required: true,
        options: [
          { value: "Info Layanan", label: "Info Layanan" },
          { value: "Pengumuman", label: "Pengumuman" },
        ],
      },
      { name: "published_date", label: "Tanggal", required: true, placeholder: "Contoh: 24 Desember 2026" },
      { name: "summary", label: "Isi Singkat", type: "textarea", rows: 6, required: true, placeholder: "Teks pengumuman yang tampil di Beranda" },
    ],
  },
  {
    key: "music_tracks",
    label: "Musik Latar",
    table: "music_tracks",
    icon: Music,
    fields: [
      { name: "title", label: "Judul Musik", required: true, placeholder: "Contoh: Jawa Klasik" },
      { name: "subtitle", label: "Keterangan / Subjudul", placeholder: "Contoh: Gamelan & instrumen tenang" },
      {
        name: "audio_url",
        label: "File Audio (Upload MP3/WAV/OGG/M4A atau URL)",
        type: "audio",
        required: true,
        placeholder: "https://... atau /audio/nama-lagu.mp3",
      },
    ],
  },
];

function generateId(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 6)}`;
}

function formatRupiah(num) {
  const n = Math.max(0, Math.round(Number(num) || 0));
  return `Rp ${n.toLocaleString("id-ID")}`;
}

function parseDigits(value) {
  const digits = String(value || "").replace(/[^\d]/g, "");
  return digits ? Number.parseInt(digits, 10) : 0;
}

function createEmptyForm(section) {
  const initial = {};
  for (const field of section.fields) {
    if (field.type === "checkbox") {
      initial[field.name] = false;
    } else if (field.type === "select" && field.options?.length > 0) {
      initial[field.name] = field.options[0].value;
    } else if (field.type === "multi_image") {
      initial[field.name] = [];
    } else if (field.type === "pricing_config") {
      initial.original_price = "";
      initial.discount_price = "";
      initial.discount_percent = "";
      initial.bulk_tiers = [];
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
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadingAudio, setUploadingAudio] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState(() =>
    createEmptyForm(SECTIONS[0])
  );
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [imageUrlDraft, setImageUrlDraft] = useState("");

  // State khusus tab Pendaftar Anggota
  const [registrations, setRegistrations] = useState([]);
  const [regLoading, setRegLoading] = useState(false);
  const [updatingRegId, setUpdatingRegId] = useState(null);
  const [ktpPreview, setKtpPreview] = useState(null);
  const [downloadingKtp, setDownloadingKtp] = useState(false);

  const activeSection =
    SECTIONS.find((sec) => sec.key === activeKey) || SECTIONS[0];

  const fetchItems = useCallback(async () => {
    if (activeSection.key === "registrations") {
      setRegLoading(true);
      setStatusMessage(null);
      try {
        const data = await fetchMemberRegistrations();
        setRegistrations(data);
      } catch (err) {
        setStatusMessage({
          type: "error",
          text: err?.message || "Gagal memuat data pendaftar anggota.",
        });
        setRegistrations([]);
      } finally {
        setRegLoading(false);
      }
      return;
    }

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
  }, [activeSection.key, activeSection.table, activeSection.label]);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const handleSelectSection = (sectionKey) => {
    setActiveKey(sectionKey);
    setEditorOpen(false);
    setMobileMenuOpen(false);
  };

  const handleUpdateRegistrationStatus = async (id, nextStatus) => {
    setUpdatingRegId(id);
    setStatusMessage(null);
    try {
      const updated = await updateMemberRegistrationStatus(id, nextStatus);
      setRegistrations((prev) =>
        prev.map((row) => (row.id === id ? { ...row, ...updated } : row))
      );
      setStatusMessage({
        type: "success",
        text:
          nextStatus === "approved"
            ? "Pendaftar berhasil diterima."
            : "Pendaftar berhasil ditolak.",
      });
    } catch (err) {
      setStatusMessage({
        type: "error",
        text: err?.message || "Gagal memperbarui status pendaftar.",
      });
    } finally {
      setUpdatingRegId(null);
    }
  };

  const handleDeleteRegistration = async (registration) => {
    if (!registration?.id) return;
    const label = registration.full_name || registration.id;
    const confirmed = window.confirm(
      `Yakin ingin menghapus pendaftaran "${label}" beserta foto KTP-nya?`
    );
    if (!confirmed) return;

    setUpdatingRegId(registration.id);
    setStatusMessage(null);
    try {
      await deleteMemberRegistration(
        registration.id,
        registration.ktp_path || null
      );
      setRegistrations((prev) =>
        prev.filter((row) => row.id !== registration.id)
      );
      setStatusMessage({
        type: "success",
        text: `Pendaftaran "${label}" berhasil dihapus.`,
      });
    } catch (err) {
      setStatusMessage({
        type: "error",
        text: err?.message || "Gagal menghapus pendaftaran anggota.",
      });
    } finally {
      setUpdatingRegId(null);
    }
  };

  const handleViewKtp = async (ktpPath, fullName = "anggota") => {
    setStatusMessage(null);
    try {
      const signedUrl = await getKtpSignedUrl(ktpPath, 300);
      setKtpPreview({
        url: signedUrl,
        ktpPath,
        fullName,
      });
    } catch (err) {
      setStatusMessage({
        type: "error",
        text: err?.message || "Gagal membuka foto KTP.",
      });
    }
  };

  const handleDownloadKtp = async (ktpPath, fullName = "anggota") => {
    if (!ktpPath) {
      setStatusMessage({
        type: "error",
        text: "Path foto KTP tidak tersedia.",
      });
      return;
    }
    setDownloadingKtp(true);
    setStatusMessage(null);
    try {
      const fileName = await downloadKtpImage(ktpPath, fullName);
      setStatusMessage({
        type: "success",
        text: `Foto KTP berhasil diunduh (${fileName}).`,
      });
    } catch (err) {
      setStatusMessage({
        type: "error",
        text: err?.message || "Gagal mengunduh foto KTP.",
      });
    } finally {
      setDownloadingKtp(false);
    }
  };

  const handleOpenCreate = () => {
    setEditingItem(null);
    setFormData(createEmptyForm(activeSection));
    setActiveSlideIndex(0);
    setImageUrlDraft("");
    setStatusMessage(null);
    setEditorOpen(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenEdit = (item) => {
    setEditingItem(item);
    const nextForm = {};
    for (const field of activeSection.fields) {
      if (field.type === "checkbox") {
        nextForm[field.name] = Boolean(item[field.name]);
      } else if (field.type === "select" && field.options?.length > 0) {
        nextForm[field.name] = item[field.name] || field.options[0].value;
      } else if (field.type === "multi_image") {
        const list = Array.isArray(item.images)
          ? item.images.filter(Boolean)
          : [];
        if (list.length > 0) {
          nextForm[field.name] = list.slice(0, MAX_PRODUCT_IMAGES);
        } else if (item.image) {
          nextForm[field.name] = [item.image];
        } else {
          nextForm[field.name] = [];
        }
      } else if (field.type === "pricing_config") {
        const orig =
          item.original_price != null && Number(item.original_price) > 0
            ? String(item.original_price)
            : "";
        const discPrice =
          item.discount_price != null && Number(item.discount_price) > 0
            ? String(item.discount_price)
            : "";
        const discPct =
          item.discount_percent != null && Number(item.discount_percent) > 0
            ? String(item.discount_percent)
            : "";
        nextForm.original_price = orig;
        nextForm.discount_price = discPrice;
        nextForm.discount_percent = discPct;
        nextForm.bulk_tiers = Array.isArray(item.bulk_tiers)
          ? item.bulk_tiers.map((t) => ({
              id: generateId("tier"),
              minQty: String(t.minQty ?? ""),
              type: t.type || "fixed",
              value: String(t.value ?? ""),
            }))
          : [];
      } else {
        nextForm[field.name] = item[field.name] ?? "";
      }
    }
    setFormData(nextForm);
    setActiveSlideIndex(0);
    setImageUrlDraft("");
    setStatusMessage(null);
    setEditorOpen(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCloseEditor = () => {
    setEditorOpen(false);
    setEditingItem(null);
    setActiveSlideIndex(0);
    setImageUrlDraft("");
  };

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field.name]: value,
    }));
  };

  const handleOriginalPriceChange = (rawVal) => {
    const clean = rawVal.replace(/[^\d]/g, "");
    const origNum = clean ? Number.parseInt(clean, 10) : 0;
    setFormData((prev) => {
      const next = { ...prev, original_price: clean };
      const pctNum = parseDigits(prev.discount_percent);
      if (origNum > 0 && pctNum > 0 && pctNum < 100) {
        const calcDisc = Math.round(origNum * (1 - pctNum / 100));
        next.discount_price = String(calcDisc);
        next.price_label = formatRupiah(calcDisc);
      } else if (origNum > 0 && !prev.discount_price) {
        next.price_label = formatRupiah(origNum);
      }
      return next;
    });
  };

  const handleDiscountPriceChange = (rawVal) => {
    const clean = rawVal.replace(/[^\d]/g, "");
    const discNum = clean ? Number.parseInt(clean, 10) : 0;
    setFormData((prev) => {
      const origNum = parseDigits(prev.original_price);
      const next = { ...prev, discount_price: clean };
      if (origNum > 0 && discNum > 0 && discNum < origNum) {
        next.discount_percent = String(
          Math.round(((origNum - discNum) / origNum) * 100)
        );
        next.price_label = formatRupiah(discNum);
      } else if (!clean) {
        next.discount_percent = "";
        if (origNum > 0) next.price_label = formatRupiah(origNum);
      }
      return next;
    });
  };

  const handleDiscountPercentChange = (rawVal) => {
    const clean = rawVal.replace(/[^\d]/g, "");
    const pctNum = clean ? Math.min(99, Number.parseInt(clean, 10)) : 0;
    setFormData((prev) => {
      const origNum = parseDigits(prev.original_price);
      const next = {
        ...prev,
        discount_percent: clean ? String(pctNum) : "",
      };
      if (origNum > 0 && pctNum > 0) {
        const calcDisc = Math.round(origNum * (1 - pctNum / 100));
        next.discount_price = String(calcDisc);
        next.price_label = formatRupiah(calcDisc);
      } else if (!clean) {
        next.discount_price = "";
        if (origNum > 0) next.price_label = formatRupiah(origNum);
      }
      return next;
    });
  };

  const handleAddBulkTier = () => {
    setFormData((prev) => ({
      ...prev,
      bulk_tiers: [
        ...(Array.isArray(prev.bulk_tiers) ? prev.bulk_tiers : []),
        { id: generateId("tier"), minQty: "", type: "fixed", value: "" },
      ],
    }));
  };

  const handleUpdateBulkTier = (tierId, key, val) => {
    setFormData((prev) => ({
      ...prev,
      bulk_tiers: (Array.isArray(prev.bulk_tiers) ? prev.bulk_tiers : []).map(
        (tier) => (tier.id === tierId ? { ...tier, [key]: val } : tier)
      ),
    }));
  };

  const handleRemoveBulkTier = (tierId) => {
    setFormData((prev) => ({
      ...prev,
      bulk_tiers: (Array.isArray(prev.bulk_tiers) ? prev.bulk_tiers : []).filter(
        (tier) => tier.id !== tierId
      ),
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

  const handleAudioUpload = async (field, event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploadingAudio(true);
    setStatusMessage(null);
    try {
      const publicUrl = await uploadKjwjaAudio(file, "audio");
      handleFieldChange(field, publicUrl);
      setStatusMessage({
        type: "success",
        text: "File audio berhasil diunggah ke Supabase Storage.",
      });
    } catch (err) {
      setStatusMessage({
        type: "error",
        text: err.message || "Gagal mengunggah file audio.",
      });
    } finally {
      setUploadingAudio(false);
      event.target.value = "";
    }
  };

  const handleMultiImageUpload = async (field, event) => {
    const files = Array.from(event.target.files || []);
    if (files.length === 0) return;

    const currentImages = Array.isArray(formData[field.name])
      ? formData[field.name]
      : [];
    const remainingSlots = MAX_PRODUCT_IMAGES - currentImages.length;

    if (remainingSlots <= 0) {
      setStatusMessage({
        type: "error",
        text: `Maksimal ${MAX_PRODUCT_IMAGES} foto per produk.`,
      });
      event.target.value = "";
      return;
    }

    const filesToUpload = files.slice(0, remainingSlots);
    setUploadingImage(true);
    setStatusMessage(null);

    try {
      const uploadedUrls = [];
      for (const file of filesToUpload) {
        const publicUrl = await uploadKjwjaImage(file, activeSection.key);
        uploadedUrls.push(publicUrl);
      }
      const nextImages = [...currentImages, ...uploadedUrls];
      handleFieldChange(field, nextImages);
      setActiveSlideIndex(currentImages.length);
      setStatusMessage({
        type: "success",
        text:
          files.length > remainingSlots
            ? `${uploadedUrls.length} foto berhasil diunggah (batas maksimal ${MAX_PRODUCT_IMAGES} foto).`
            : `${uploadedUrls.length} foto berhasil diunggah.`,
      });
    } catch (err) {
      setStatusMessage({
        type: "error",
        text: err.message || "Gagal mengunggah beberapa foto.",
      });
    } finally {
      setUploadingImage(false);
      event.target.value = "";
    }
  };

  const handleAddImageUrl = (field) => {
    const trimmed = imageUrlDraft.trim();
    if (!trimmed) return;
    const currentImages = Array.isArray(formData[field.name])
      ? formData[field.name]
      : [];
    if (currentImages.length >= MAX_PRODUCT_IMAGES) {
      setStatusMessage({
        type: "error",
        text: `Maksimal ${MAX_PRODUCT_IMAGES} foto per produk.`,
      });
      return;
    }
    const nextImages = [...currentImages, trimmed];
    handleFieldChange(field, nextImages);
    setActiveSlideIndex(nextImages.length - 1);
    setImageUrlDraft("");
  };

  const handleSetPrimaryImage = (field, index) => {
    const currentImages = Array.isArray(formData[field.name])
      ? [...formData[field.name]]
      : [];
    if (index <= 0 || index >= currentImages.length) return;
    const [selected] = currentImages.splice(index, 1);
    currentImages.unshift(selected);
    handleFieldChange(field, currentImages);
    setActiveSlideIndex(0);
    setStatusMessage({
      type: "success",
      text: "Foto berhasil dijadikan Foto Utama (tampil di kartu depan).",
    });
  };

  const handleRemoveMultiImage = (field, index) => {
    const currentImages = Array.isArray(formData[field.name])
      ? [...formData[field.name]]
      : [];
    currentImages.splice(index, 1);
    handleFieldChange(field, currentImages);
    setActiveSlideIndex((prev) =>
      currentImages.length === 0 ? 0 : Math.min(prev, currentImages.length - 1)
    );
  };

  const handleTogglePin = async (item) => {
    if (!supabase) return;
    const nextPinned = !Boolean(item.is_pinned);
    const label = item.name || item.title || item.id;

    setStatusMessage(null);
    const { error } = await supabase
      .from(activeSection.table)
      .update({ is_pinned: nextPinned })
      .eq("id", item.id);

    if (error) {
      setStatusMessage({
        type: "error",
        text: `Gagal mengubah status pin "${label}": ${error.message}`,
      });
      return;
    }

    setItems((prev) =>
      prev.map((row) =>
        row.id === item.id ? { ...row, is_pinned: nextPinned } : row
      )
    );
    setStatusMessage({
      type: "success",
      text: nextPinned
        ? `"${label}" dipin ke Sorotan Beranda.`
        : `Pin "${label}" dilepas dari Sorotan Beranda.`,
    });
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
      } else if (field.type === "multi_image") {
        const list = Array.isArray(formData[field.name])
          ? formData[field.name].filter(Boolean).slice(0, MAX_PRODUCT_IMAGES)
          : [];
        payload.images = list;
        payload.image = list[0] || "";
      } else if (field.type === "pricing_config") {
        const orig = parseDigits(formData.original_price);
        const disc = parseDigits(formData.discount_price);
        const pct = parseDigits(formData.discount_percent);

        payload.original_price = orig > 0 ? orig : null;
        payload.discount_price = disc > 0 ? disc : null;
        payload.discount_percent = pct > 0 ? pct : null;

        const cleanTiers = (
          Array.isArray(formData.bulk_tiers) ? formData.bulk_tiers : []
        )
          .map((t) => ({
            minQty: Number.parseInt(t.minQty, 10) || 0,
            type:
              t.type === "percent" || t.type === "nominal" || t.type === "fixed"
                ? t.type
                : "fixed",
            value: Number(t.value) || 0,
          }))
          .filter((t) => t.minQty > 0 && t.value > 0)
          .sort((a, b) => a.minQty - b.minQty);

        payload.bulk_tiers = cleanTiers;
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

    setEditorOpen(false);
    setEditingItem(null);
    setStatusMessage({
      type: "success",
      text: editingItem
        ? `${activeSection.label} berhasil diperbarui.`
        : `${activeSection.label} baru berhasil ditambahkan.`,
    });
    fetchItems();
    window.scrollTo({ top: 0, behavior: "smooth" });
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

  const primaryFields = activeSection.fields.filter(
    (f) =>
      f.type !== "image" &&
      f.type !== "multi_image" &&
      f.type !== "audio" &&
      f.type !== "checkbox" &&
      f.name !== "compliance_note"
  );
  const sideFields = activeSection.fields.filter(
    (f) =>
      f.type === "image" ||
      f.type === "multi_image" ||
      f.type === "audio" ||
      f.type === "checkbox" ||
      f.name === "compliance_note"
  );

  const renderField = (field) => {
    if (field.type === "pricing_config") {
      const tiers = Array.isArray(formData.bulk_tiers)
        ? formData.bulk_tiers
        : [];
      return (
        <div
          key={field.name}
          className="space-y-4 rounded-xl border border-neutral-200 bg-[#F8FAFC] p-4"
        >
          <div>
            <h3 className="flex items-center gap-2 text-sm font-extrabold text-[#04202E]">
              <Tag className="h-4 w-4 text-[#1786B4]" />
              {field.label}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#04202E]/70">
              Isi harga normal (angka saja), lalu opsional isi harga diskon atau
              persentase diskon—keduanya saling menghitung otomatis.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-bold text-[#04202E]">
                Harga Normal (Rp)
              </label>
              <input
                type="text"
                inputMode="numeric"
                value={formData.original_price ?? ""}
                onChange={(e) => handleOriginalPriceChange(e.target.value)}
                placeholder="250000"
                className="mt-1 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 tabular-nums text-sm text-[#04202E] outline-none focus:border-[#1786B4]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#04202E]">
                Harga Diskon (Rp)
              </label>
              <input
                type="text"
                inputMode="numeric"
                value={formData.discount_price ?? ""}
                onChange={(e) => handleDiscountPriceChange(e.target.value)}
                placeholder="Opsional"
                className="mt-1 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 tabular-nums text-sm text-[#04202E] outline-none focus:border-[#1786B4]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#04202E]">
                Diskon (%)
              </label>
              <input
                type="text"
                inputMode="numeric"
                value={formData.discount_percent ?? ""}
                onChange={(e) => handleDiscountPercentChange(e.target.value)}
                placeholder="Opsional"
                className="mt-1 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 tabular-nums text-sm text-[#04202E] outline-none focus:border-[#1786B4]"
              />
            </div>
          </div>

          <div className="border-t border-neutral-200 pt-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-extrabold text-[#04202E]">
                  Paket Bertingkat / Grosir (Opsional)
                </p>
                <p className="text-xs text-[#04202E]/65">
                  Atur jumlah minimal beli bebas dan pilih mode diskon persen,
                  potongan nominal, atau harga jadi langsung.
                </p>
              </div>
              <button
                type="button"
                onClick={handleAddBulkTier}
                className="inline-flex items-center gap-1 rounded-lg bg-[#1786B4] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#0F5E83]"
              >
                <Plus className="h-3.5 w-3.5" />
                Tambah Aturan
              </button>
            </div>

            {tiers.length > 0 && (
              <div className="mt-3 space-y-2.5">
                {tiers.map((tier) => (
                  <div
                    key={tier.id}
                    className="grid items-end gap-2 rounded-lg border border-neutral-200 bg-white p-3 sm:grid-cols-12"
                  >
                    <div className="sm:col-span-3">
                      <label className="block text-[11px] font-bold text-[#04202E]/75">
                        Min. Beli (pcs)
                      </label>
                      <input
                        type="number"
                        min="2"
                        value={tier.minQty}
                        onChange={(e) =>
                          handleUpdateBulkTier(tier.id, "minQty", e.target.value)
                        }
                        placeholder="Misal: 3"
                        className="mt-1 w-full rounded-lg border border-neutral-300 px-2.5 py-1.5 tabular-nums text-xs text-[#04202E] outline-none focus:border-[#1786B4]"
                      />
                    </div>

                    <div className="sm:col-span-4">
                      <label className="block text-[11px] font-bold text-[#04202E]/75">
                        Jenis Aturan
                      </label>
                      <select
                        value={tier.type}
                        onChange={(e) =>
                          handleUpdateBulkTier(tier.id, "type", e.target.value)
                        }
                        className="mt-1 w-full rounded-lg border border-neutral-300 px-2.5 py-1.5 text-xs text-[#04202E] outline-none focus:border-[#1786B4]"
                      >
                        <option value="fixed">Harga Jadi / pcs (Rp)</option>
                        <option value="nominal">Potongan Harga / pcs (Rp)</option>
                        <option value="percent">Diskon Persen (%)</option>
                      </select>
                    </div>

                    <div className="sm:col-span-4">
                      <label className="block text-[11px] font-bold text-[#04202E]/75">
                        {tier.type === "percent"
                          ? "Nilai Diskon (%)"
                          : tier.type === "nominal"
                          ? "Nominal Potongan (Rp)"
                          : "Harga Jadi / pcs (Rp)"}
                      </label>
                      <input
                        type="number"
                        min="1"
                        value={tier.value}
                        onChange={(e) =>
                          handleUpdateBulkTier(tier.id, "value", e.target.value)
                        }
                        placeholder={
                          tier.type === "percent" ? "Misal: 10" : "Misal: 50000"
                        }
                        className="mt-1 w-full rounded-lg border border-neutral-300 px-2.5 py-1.5 tabular-nums text-xs text-[#04202E] outline-none focus:border-[#1786B4]"
                      />
                    </div>

                    <div className="flex justify-end sm:col-span-1">
                      <button
                        type="button"
                        aria-label="Hapus aturan paket"
                        onClick={() => handleRemoveBulkTier(tier.id)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-red-200 bg-red-50 text-red-700 hover:bg-red-100"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      );
    }

    if (field.type === "checkbox") {
      return (
        <label
          key={field.name}
          className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 py-3 text-sm font-bold text-[#04202E]"
        >
          <input
            type="checkbox"
            checked={Boolean(formData[field.name])}
            onChange={(e) => handleFieldChange(field, e.target.checked)}
            className="h-4 w-4 rounded border-neutral-300 text-[#1786B4] focus:ring-[#1786B4]"
          />
          {field.label}
        </label>
      );
    }

    if (field.type === "select") {
      const currentValue = formData[field.name] ?? "";
      const options = field.options || [];
      const hasCurrentOption = options.some((opt) => opt.value === currentValue);

      return (
        <div key={field.name}>
          <label className="block text-sm font-bold text-[#04202E]">
            {field.label}
            {field.required && <span className="ml-0.5 text-red-600">*</span>}
          </label>
          <select
            required={Boolean(field.required)}
            value={currentValue}
            onChange={(e) => handleFieldChange(field, e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-neutral-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#04202E] outline-none transition-colors duration-150 focus:border-[#1786B4] focus:bg-white"
          >
            {currentValue && !hasCurrentOption && (
              <option value={currentValue}>
                {currentValue} (nilai lama)
              </option>
            )}
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      );
    }

    if (field.type === "multi_image") {
      const images = Array.isArray(formData[field.name])
        ? formData[field.name]
        : [];
      const safeIndex =
        images.length === 0 ? 0 : Math.min(activeSlideIndex, images.length - 1);
      const currentImage = images[safeIndex];

      return (
        <div key={field.name} className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="block text-sm font-bold text-[#04202E]">
              {field.label}
            </label>
            <span className="tabular-nums text-xs font-bold text-[#0F5E83]">
              {images.length}/{MAX_PRODUCT_IMAGES}
            </span>
          </div>

          <p className="text-xs leading-relaxed text-[#04202E]/70">
            Foto urutan pertama (<strong>Utama</strong>) akan otomatis muncul di
            kartu depan produk.
          </p>

          {images.length > 0 ? (
            <div className="space-y-2.5">
              <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-neutral-200 bg-[#F8FAFC]">
                <img
                  src={currentImage}
                  alt={`Pratinjau foto ${safeIndex + 1}`}
                  className="h-full w-full object-cover"
                />

                {safeIndex === 0 && (
                  <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-lg bg-[#04202E]/85 px-2.5 py-1 text-xs font-bold text-white">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    Foto Utama
                  </span>
                )}

                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Foto sebelumnya"
                      onClick={() =>
                        setActiveSlideIndex(
                          (safeIndex - 1 + images.length) % images.length
                        )
                      }
                      className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-1.5 text-[#04202E] shadow-sm transition-colors duration-150 hover:bg-white"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Foto berikutnya"
                      onClick={() =>
                        setActiveSlideIndex((safeIndex + 1) % images.length)
                      }
                      className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-1.5 text-[#04202E] shadow-sm transition-colors duration-150 hover:bg-white"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}

                <span className="tabular-nums absolute bottom-2.5 right-2.5 rounded-lg bg-[#04202E]/75 px-2 py-0.5 text-xs font-bold text-white">
                  {safeIndex + 1} / {images.length}
                </span>
              </div>

              <div className="flex items-center justify-between gap-2">
                {safeIndex > 0 ? (
                  <button
                    type="button"
                    onClick={() => handleSetPrimaryImage(field, safeIndex)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#1786B4] bg-[#E1F2FA] px-3 py-1.5 text-xs font-bold text-[#0F5E83] transition-colors duration-150 hover:bg-[#1786B4] hover:text-white"
                  >
                    <Star className="h-3.5 w-3.5" />
                    Jadikan Utama
                  </button>
                ) : (
                  <span className="text-xs font-semibold text-emerald-700">
                    Sedang dipakai di depan
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => handleRemoveMultiImage(field, safeIndex)}
                  className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-bold text-red-700 transition-colors duration-150 hover:bg-red-100"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Hapus
                </button>
              </div>

              <div className="flex gap-2 overflow-x-auto pb-1">
                {images.map((url, idx) => (
                  <button
                    key={`${url}-${idx}`}
                    type="button"
                    onClick={() => setActiveSlideIndex(idx)}
                    aria-label={`Pilih foto ${idx + 1}`}
                    className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border-2 transition-colors duration-150 ${
                      idx === safeIndex
                        ? "border-[#1786B4]"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={url}
                      alt={`Thumbnail ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                    {idx === 0 && (
                      <span className="absolute inset-x-0 bottom-0 bg-[#04202E]/80 py-0.5 text-center text-[10px] font-bold text-white">
                        Utama
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex aspect-video w-full items-center justify-center rounded-xl border border-dashed border-neutral-300 bg-[#F8FAFC] text-sm font-medium text-[#04202E]/50">
              Belum ada foto produk
            </div>
          )}

          <label
            className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#1786B4] bg-[#E1F2FA] px-4 py-2.5 text-sm font-bold text-[#0F5E83] transition-colors duration-150 hover:bg-[#1786B4] hover:text-white ${
              images.length >= MAX_PRODUCT_IMAGES
                ? "pointer-events-none opacity-50"
                : ""
            }`}
          >
            <ImagePlus className="h-4 w-4" />
            {uploadingImage
              ? "Mengunggah..."
              : images.length >= MAX_PRODUCT_IMAGES
              ? "Batas 11 Foto Tercapai"
              : "Tambah Foto (Bisa Pilih Banyak)"}
            <input
              type="file"
              accept="image/*"
              multiple
              disabled={uploadingImage || images.length >= MAX_PRODUCT_IMAGES}
              onChange={(e) => handleMultiImageUpload(field, e)}
              className="hidden"
            />
          </label>

          <div className="flex gap-2">
            <input
              type="text"
              value={imageUrlDraft}
              onChange={(e) => setImageUrlDraft(e.target.value)}
              placeholder={field.placeholder || "Tempel URL foto..."}
              disabled={images.length >= MAX_PRODUCT_IMAGES}
              className="min-w-0 flex-1 rounded-xl border border-neutral-300 bg-[#F8FAFC] px-3 py-2 text-xs text-[#04202E] outline-none transition-colors duration-150 focus:border-[#1786B4] focus:bg-white disabled:opacity-50"
            />
            <button
              type="button"
              onClick={() => handleAddImageUrl(field)}
              disabled={
                !imageUrlDraft.trim() || images.length >= MAX_PRODUCT_IMAGES
              }
              className="shrink-0 rounded-xl border border-neutral-300 bg-white px-3 py-2 text-xs font-bold text-[#04202E] hover:border-[#1786B4] hover:text-[#1786B4] disabled:opacity-50"
            >
              Tambah
            </button>
          </div>
        </div>
      );
    }

    if (field.type === "audio") {
      return (
        <div key={field.name}>
          <label className="block text-sm font-bold text-[#04202E]">
            {field.label}
            {field.required && <span className="ml-0.5 text-red-600">*</span>}
          </label>
          <div className="mt-2 flex flex-col gap-3">
            {formData[field.name] ? (
              <div className="rounded-xl border border-neutral-200 bg-[#F8FAFC] p-3">
                <audio
                  controls
                  src={formData[field.name]}
                  className="w-full"
                />
              </div>
            ) : (
              <div className="flex h-20 w-full items-center justify-center rounded-xl border border-dashed border-neutral-300 bg-[#F8FAFC] text-sm font-medium text-[#04202E]/50">
                Belum ada file audio dipilih
              </div>
            )}

            <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#1786B4] bg-[#E1F2FA] px-4 py-2.5 text-sm font-bold text-[#0F5E83] transition-colors duration-150 hover:bg-[#1786B4] hover:text-white">
              <Upload className="h-4 w-4" />
              {uploadingAudio ? "Mengunggah Audio..." : "Pilih File Audio (Maks. 20 MB)"}
              <input
                type="file"
                accept="audio/*,.mp3,.wav,.ogg,.m4a,.aac"
                disabled={uploadingAudio}
                onChange={(e) => handleAudioUpload(field, e)}
                className="hidden"
              />
            </label>

            <input
              type="text"
              required={Boolean(field.required)}
              value={formData[field.name] ?? ""}
              onChange={(e) => handleFieldChange(field, e.target.value)}
              placeholder={field.placeholder || ""}
              className="w-full rounded-xl border border-neutral-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#04202E] outline-none transition-colors duration-150 focus:border-[#1786B4] focus:bg-white"
            />
          </div>
        </div>
      );
    }

    if (field.type === "image") {
      return (
        <div key={field.name}>
          <label className="block text-sm font-bold text-[#04202E]">
            {field.label}
            {field.required && <span className="ml-0.5 text-red-600">*</span>}
          </label>
          <div className="mt-2 flex flex-col gap-3">
            {formData[field.name] ? (
              <div className="overflow-hidden rounded-xl border border-neutral-200 bg-[#F8FAFC]">
                <img
                  src={formData[field.name]}
                  alt="Pratinjau foto"
                  className="aspect-video w-full object-cover"
                />
              </div>
            ) : (
              <div className="flex aspect-video w-full items-center justify-center rounded-xl border border-dashed border-neutral-300 bg-[#F8FAFC] text-sm font-medium text-[#04202E]/50">
                Belum ada foto dipilih
              </div>
            )}

            <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#1786B4] bg-[#E1F2FA] px-4 py-2.5 text-sm font-bold text-[#0F5E83] transition-colors duration-150 hover:bg-[#1786B4] hover:text-white">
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

            <input
              type="text"
              required={Boolean(field.required)}
              value={formData[field.name] ?? ""}
              onChange={(e) => handleFieldChange(field, e.target.value)}
              placeholder={field.placeholder || ""}
              className="w-full rounded-xl border border-neutral-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#04202E] outline-none transition-colors duration-150 focus:border-[#1786B4] focus:bg-white"
            />
          </div>
        </div>
      );
    }

    return (
      <div key={field.name}>
        <label className="block text-sm font-bold text-[#04202E]">
          {field.label}
          {field.required && <span className="ml-0.5 text-red-600">*</span>}
        </label>
        {field.type === "textarea" ? (
          <textarea
            rows={field.rows || 4}
            required={Boolean(field.required)}
            value={formData[field.name] ?? ""}
            onChange={(e) => handleFieldChange(field, e.target.value)}
            placeholder={field.placeholder || ""}
            className="mt-1.5 w-full resize-y rounded-xl border border-neutral-300 bg-[#F8FAFC] px-4 py-3 text-sm leading-relaxed text-[#04202E] outline-none transition-colors duration-150 focus:border-[#1786B4] focus:bg-white"
          />
        ) : (
          <input
            type="text"
            required={Boolean(field.required)}
            value={formData[field.name] ?? ""}
            onChange={(e) => handleFieldChange(field, e.target.value)}
            placeholder={field.placeholder || ""}
            className="mt-1.5 w-full rounded-xl border border-neutral-300 bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#04202E] outline-none transition-colors duration-150 focus:border-[#1786B4] focus:bg-white"
          />
        )}
      </div>
    );
  };

  return (
    <div className="flex min-h-screen bg-[#F8FAFC] text-[#04202E]">
      {/* Backdrop Mobile Sidebar */}
      {mobileMenuOpen && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-30 bg-[#04202E]/50 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* SIDEBAR KIRI (Collapsible di Desktop, Drawer di Mobile) */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex flex-col border-r border-neutral-200 bg-white transition-all duration-200 ease-out lg:sticky lg:top-0 lg:h-screen lg:shrink-0 ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        } ${sidebarOpen ? "w-64" : "lg:w-0 lg:overflow-hidden lg:border-r-0"}`}
      >
        <div className="flex h-full w-64 flex-col">
          {/* Header Sidebar: Logo + Tombol Hide */}
          <div className="flex items-center justify-between border-b border-neutral-100 px-4 py-4">
            <div className="flex min-w-0 items-center gap-2.5">
              <img
                src="/logo.svg"
                alt="Logo KJWJA"
                className="h-8 w-auto shrink-0 object-contain"
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-extrabold leading-tight text-[#04202E]">
                  Admin KJWJA
                </p>
                <p className="truncate text-[11px] text-[#04202E]/60">
                  Panel Pengelolaan
                </p>
              </div>
            </div>

            {/* Tutup Sidebar Desktop */}
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              title="Sembunyikan menu"
              aria-label="Sembunyikan menu"
              className="hidden rounded-lg p-1.5 text-slate-500 transition-colors duration-150 hover:bg-slate-100 hover:text-[#04202E] lg:inline-flex"
            >
              <PanelLeftClose className="h-4 w-4" />
            </button>

            {/* Tutup Drawer Mobile */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              title="Tutup menu"
              aria-label="Tutup menu"
              className="inline-flex rounded-lg p-1.5 text-slate-500 transition-colors duration-150 hover:bg-slate-100 hover:text-[#04202E] lg:hidden"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Daftar Menu Vertikal */}
          <nav
            aria-label="Menu Dashboard Admin"
            className="flex-1 space-y-1 overflow-y-auto px-3 py-4"
          >
            <p className="px-3 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Menu Kelola
            </p>
            {SECTIONS.map((section) => {
              const Icon = section.icon;
              const isActive = section.key === activeKey;
              return (
                <button
                  key={section.key}
                  type="button"
                  onClick={() => handleSelectSection(section.key)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition-colors duration-150 ${
                    isActive
                      ? "bg-[#E1F2FA] text-[#0F5E83]"
                      : "text-slate-600 hover:bg-slate-100 hover:text-[#04202E]"
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      isActive ? "text-[#1786B4]" : "text-slate-400"
                    }`}
                  />
                  <span className="truncate">{section.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Bagian Bawah Sidebar: Info Akun & Aksi */}
          <div className="border-t border-neutral-100 p-3">
            <div className="mb-2 rounded-xl bg-[#F8FAFC] px-3 py-2.5">
              <p className="truncate text-xs font-bold text-[#04202E]">
                Pengurus Aktif
              </p>
              <p className="truncate text-[11px] text-[#04202E]/65">
                {session?.user?.email || "admin@kjwja"}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={onBackToPublic}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-neutral-200 bg-white px-2.5 py-2 text-xs font-bold text-[#04202E] transition-colors duration-150 hover:bg-slate-50"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Website
              </button>
              <button
                type="button"
                onClick={onLogout}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#04202E] px-2.5 py-2 text-xs font-bold text-white transition-colors duration-150 hover:bg-[#0F5E83]"
              >
                <LogOut className="h-3.5 w-3.5" />
                Keluar
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* AREA KONTEN KANAN */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Header Atas Minimalis dengan Tombol Munculkan Sidebar */}
        <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-neutral-200 bg-white/95 px-4 py-3 backdrop-blur-xs sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            {/* Tombol Buka Menu Mobile */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Buka menu navigasi"
              className="inline-flex shrink-0 items-center justify-center rounded-xl border border-neutral-200 p-2 text-[#04202E] hover:bg-slate-100 lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>

            {/* Tombol Munculkan Sidebar Desktop saat disembunyikan */}
            {!sidebarOpen && (
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                title="Tampilkan menu"
                aria-label="Tampilkan menu"
                className="hidden shrink-0 items-center justify-center rounded-xl border border-neutral-200 p-2 text-[#04202E] hover:bg-slate-100 lg:inline-flex"
              >
                <PanelLeftOpen className="h-4 w-4" />
              </button>
            )}

            <div className="min-w-0">
              <h1 className="truncate text-base font-extrabold leading-tight text-[#04202E] sm:text-lg">
                {activeSection.label}
              </h1>
              <p className="hidden text-xs text-[#04202E]/60 sm:block">
                Dashboard Admin KJWJA
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onBackToPublic}
              className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-200 bg-white px-3 py-2 text-xs font-bold text-[#04202E] transition-colors duration-150 hover:bg-slate-50"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Lihat Website</span>
            </button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
          {statusMessage && (
            <div
              role="status"
              className={`mb-5 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm font-medium leading-relaxed ${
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

          {editorOpen && !activeSection.isCustomView ? (
            <section
              aria-label={`Form ${editingItem ? "Edit" : "Tambah"} ${activeSection.label}`}
            >
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCloseEditor}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-300 bg-white px-3.5 py-2 text-sm font-bold text-[#04202E] transition-colors duration-150 hover:border-[#1786B4] hover:text-[#1786B4]"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Kembali ke Daftar
                  </button>
                  <div>
                    <h2 className="text-xl font-extrabold text-[#04202E]">
                      {editingItem ? "Edit" : "Tambah"} {activeSection.label}
                    </h2>
                    {editingItem && (
                      <p className="text-xs text-[#04202E]/65">
                        ID Data:{" "}
                        <span className="tabular-nums">{editingItem.id}</span>
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <form
                onSubmit={handleSave}
                className={`grid gap-6 ${
                  sideFields.length > 0 ? "lg:grid-cols-12" : "max-w-3xl"
                }`}
              >
                <div
                  className={`space-y-5 rounded-2xl border border-neutral-200 bg-white p-5 sm:p-7 ${
                    sideFields.length > 0 ? "lg:col-span-7" : ""
                  }`}
                >
                  {primaryFields.map((field) => renderField(field))}
                </div>

                {sideFields.length > 0 && (
                  <div className="space-y-5 lg:col-span-5">
                    <div className="space-y-5 rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6">
                      {sideFields.map((field) => renderField(field))}
                    </div>
                  </div>
                )}

                <div
                  className={`flex flex-wrap items-center justify-end gap-3 rounded-2xl border border-neutral-200 bg-white px-5 py-4 sm:px-7 ${
                    sideFields.length > 0 ? "lg:col-span-12" : ""
                  }`}
                >
                  <button
                    type="button"
                    onClick={handleCloseEditor}
                    className="rounded-xl border border-neutral-300 bg-white px-5 py-2.5 text-sm font-bold text-[#04202E] transition-colors duration-150 hover:bg-[#F8FAFC]"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={saving || uploadingImage || uploadingAudio}
                    className="rounded-xl bg-[#1786B4] px-6 py-2.5 text-sm font-bold text-white transition-colors duration-150 hover:bg-[#0F5E83] disabled:opacity-60"
                  >
                    {saving ? "Menyimpan..." : "Simpan Data"}
                  </button>
                </div>
              </form>
            </section>
          ) : activeSection.key === "registrations" ? (
            <AdminRegistrationsBento
              registrations={registrations}
              loading={regLoading}
              updatingId={updatingRegId}
              onRefresh={fetchItems}
              onUpdateStatus={handleUpdateRegistrationStatus}
              onViewKtp={handleViewKtp}
              onDelete={handleDeleteRegistration}
              onDownloadKtp={handleDownloadKtp}
            />
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3">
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
                        item.summary ||
                        item.short_desc ||
                        item.caption ||
                        item.subtitle ||
                        "";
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
                      const thumb =
                        (Array.isArray(item.images) && item.images[0]) ||
                        item.image;
                      const photoCount = Array.isArray(item.images)
                        ? item.images.filter(Boolean).length
                        : item.image
                        ? 1
                        : 0;
                      const isPinned = Boolean(item.is_pinned);

                      return (
                        <div
                          key={item.id}
                          className="flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center sm:p-5"
                        >
                          <div className="flex min-w-0 flex-1 items-start gap-3.5">
                            {activeSection.key === "music_tracks" ? (
                              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E1F2FA] text-[#0F5E83]">
                                <Music className="h-5 w-5" />
                              </span>
                            ) : (
                              thumb && (
                                <div className="relative shrink-0">
                                  <img
                                    src={thumb}
                                    alt={title}
                                    className={`h-14 w-14 rounded-xl border border-neutral-200 object-cover ${
                                      item.is_sold_out ? "opacity-50 grayscale" : ""
                                    }`}
                                  />
                                  {activeSection.key === "products" &&
                                    photoCount > 1 && (
                                      <span className="tabular-nums absolute -bottom-1 -right-1 rounded-md bg-[#04202E] px-1.5 py-0.5 text-[10px] font-bold text-white">
                                        {photoCount}
                                      </span>
                                    )}
                                </div>
                              )
                            )}

                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-2 text-xs">
                                {item.category && (
                                  <span className="rounded bg-[#E1F2FA] px-2 py-0.5 font-bold text-[#0F5E83]">
                                    {item.category}
                                  </span>
                                )}
                                {activeSection.key === "products" && isPinned && (
                                  <span className="inline-flex items-center gap-1 rounded bg-[#1786B4] px-2 py-0.5 font-bold text-white">
                                    <Pin className="h-3 w-3" />
                                    Dipin di Sorotan
                                  </span>
                                )}
                                {meta && (
                                  <span className="tabular-nums font-semibold text-[#04202E]/70">
                                    {meta}
                                  </span>
                                )}
                                {item.is_sold_out ? (
                                  <span className="rounded bg-red-100 px-2 py-0.5 font-bold text-red-700">
                                    Habis Terjual
                                  </span>
                                ) : (
                                  item.stock_status && (
                                    <span className="font-medium text-[#04202E]/65">
                                      • Stok: {item.stock_status}
                                    </span>
                                  )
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

                              {activeSection.key === "music_tracks" &&
                                item.audio_url && (
                                  <audio
                                    controls
                                    src={item.audio_url}
                                    className="mt-2 h-8 w-full max-w-xs"
                                  />
                                )}
                            </div>
                          </div>

                          <div className="flex shrink-0 items-center gap-2">
                            {activeSection.key === "products" && (
                              <button
                                type="button"
                                onClick={() => handleTogglePin(item)}
                                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-bold transition-colors duration-150 ${
                                  isPinned
                                    ? "border-[#1786B4] bg-[#E1F2FA] text-[#0F5E83] hover:bg-[#1786B4] hover:text-white"
                                    : "border-neutral-300 bg-white text-[#04202E] hover:border-[#1786B4] hover:text-[#1786B4]"
                                }`}
                              >
                                <Pin className="h-3.5 w-3.5" />
                                {isPinned ? "Lepas Pin" : "Pin"}
                              </button>
                            )}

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
            </>
          )}
        </main>
      </div>

      {/* Modal Pratinjau KTP Privat */}
      {ktpPreview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Pratinjau Foto KTP Pendaftar"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#04202E]/75 p-4 backdrop-blur-xs"
          onClick={() => setKtpPreview(null)}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 px-5 py-3.5">
              <h3 className="text-sm font-extrabold text-[#04202E]">
                Pratinjau Foto KTP (Akses Privat Admin)
              </h3>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={downloadingKtp}
                  onClick={() =>
                    handleDownloadKtp(
                      ktpPreview.ktpPath,
                      ktpPreview.fullName
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#1786B4] px-3 py-1.5 text-xs font-bold text-white transition-colors duration-150 hover:bg-[#0F5E83] disabled:opacity-60"
                >
                  <Download className="h-3.5 w-3.5" />
                  {downloadingKtp ? "Mengunduh..." : "Download KTP"}
                </button>
                <button
                  type="button"
                  aria-label="Tutup pratinjau KTP"
                  onClick={() => setKtpPreview(null)}
                  className="rounded-lg border border-neutral-200 p-1.5 text-[#04202E] hover:bg-[#F8FAFC]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="bg-[#04202E]/5 p-4">
              <img
                src={ktpPreview.url}
                alt="Foto KTP Pendaftar"
                className="mx-auto max-h-[70vh] w-auto rounded-xl object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}