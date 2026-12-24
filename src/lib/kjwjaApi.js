import { isSupabaseConfigured, supabase } from "./supabaseClient";
import {
  AGENDA_ITEMS,
  ANNOUNCEMENTS,
  KOPERASI_PRODUCTS,
  VEHICLE_SERVICES,
} from "../data/kjwjaData";

export const STORAGE_BUCKET = "kjwja-media";

/**
 * Mengunggah file gambar ke Supabase Storage (bucket kjwja-media)
 * dan mengembalikan URL publiknya.
 */
export async function uploadKjwjaImage(file, folder = "general") {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error("Konfigurasi Supabase belum aktif.");
  }
  if (!file) {
    throw new Error("Tidak ada file gambar yang dipilih.");
  }
  if (!file.type.startsWith("image/")) {
    throw new Error("File harus berupa gambar (JPG, PNG, atau WebP).");
  }
  const maxBytes = 5 * 1024 * 1024;
  if (file.size > maxBytes) {
    throw new Error("Ukuran gambar maksimal 5 MB.");
  }

  const ext = (file.name.split(".").pop() || "webp").toLowerCase();
  const safeName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const filePath = `${folder}/${safeName}`;

  const { error: uploadError } = await supabase.storage
    .from(STORAGE_BUCKET)
    .upload(filePath, file, {
      cacheControl: "3600",
      upsert: false,
      contentType: file.type,
    });

  if (uploadError) {
    throw new Error(uploadError.message || "Gagal mengunggah gambar.");
  }

  const { data } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(filePath);
  return data.publicUrl;
}

/**
 * Membaca daftar Produk Koperasi dari Supabase.
 * Jika tabel kosong atau offline, otomatis memakai fallback KOPERASI_PRODUCTS.
 */
export async function fetchProducts() {
  if (!isSupabaseConfigured || !supabase) return KOPERASI_PRODUCTS;
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  if (error || !data || data.length === 0) return KOPERASI_PRODUCTS;

  return data.map((row) => ({
    id: row.id,
    name: row.name,
    category: row.category,
    priceLabel: row.price_label,
    stockStatus: row.stock_status,
    summary: row.summary || "",
    shortDesc: row.short_desc || "",
    image: row.image || "",
    isHealthProduct: Boolean(row.is_health_product),
    complianceNote: row.compliance_note || "",
  }));
}

/**
 * Membaca daftar Layanan Jasa dari Supabase.
 * Fallback ke VEHICLE_SERVICES jika tabel kosong atau offline.
 */
export async function fetchServices() {
  if (!isSupabaseConfigured || !supabase) return VEHICLE_SERVICES;
  const { data, error } = await supabase
    .from("services")
    .select("*")
    .order("created_at", { ascending: false });

  if (error || !data || data.length === 0) return VEHICLE_SERVICES;

  return data.map((row) => ({
    id: row.id,
    code: row.code,
    title: row.title,
    category: row.category,
    summary: row.summary || "",
    shortDesc: row.short_desc || "",
    feePlaceholder: row.fee_placeholder || "",
    durationPlaceholder: row.duration_placeholder || "",
    image: row.image || "",
    variants: Array.isArray(row.variants) ? row.variants : [],
  }));
}

/**
 * Membaca daftar Berita & Kegiatan dari Supabase.
 * Fallback ke AGENDA_ITEMS jika tabel kosong atau offline.
 */
export async function fetchAgendaItems() {
  if (!isSupabaseConfigured || !supabase) return AGENDA_ITEMS;
  const { data, error } = await supabase
    .from("agenda_items")
    .select("*")
    .order("created_at", { ascending: false });

  if (error || !data || data.length === 0) return AGENDA_ITEMS;

  return data.map((row) => ({
    id: row.id,
    title: row.title,
    category: row.category,
    dateLabel: row.event_date,
    location: row.location || "",
    summary: row.summary,
    photoUrl: row.image || "",
    photoCaption: row.title,
    content: [row.summary],
  }));
}

/**
 * Membaca daftar Pengumuman dari Supabase.
 * Fallback ke ANNOUNCEMENTS jika tabel kosong atau offline.
 */
export async function fetchAnnouncements() {
  if (!isSupabaseConfigured || !supabase) return ANNOUNCEMENTS;
  const { data, error } = await supabase
    .from("announcements")
    .select("*")
    .order("created_at", { ascending: false });

  if (error || !data || data.length === 0) return ANNOUNCEMENTS;

  return data.map((row) => ({
    id: row.id,
    title: row.title,
    category: row.category,
    date: row.published_date,
    summary: row.summary,
  }));
}

/**
 * Membaca daftar foto Dokumentasi Layanan & Aktivitas KJWJA dari Supabase.
 */
export async function fetchGalleryItems() {
  if (!isSupabaseConfigured || !supabase) return [];
  const { data, error } = await supabase
    .from("gallery_items")
    .select("*")
    .order("created_at", { ascending: false });

  if (error || !data) return [];

  return data.map((row) => ({
    id: row.id,
    section: row.section || "aktivitas",
    title: row.title,
    caption: row.caption || "",
    image: row.image || "",
    isFeatured: Boolean(row.is_featured),
  }));
}