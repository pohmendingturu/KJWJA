import { isSupabaseConfigured, supabase } from "./supabaseClient";
import {
  AGENDA_ITEMS,
  ANNOUNCEMENTS,
  KOPERASI_PRODUCTS,
  VEHICLE_SERVICES,
} from "../data/kjwjaData";

export const STORAGE_BUCKET = "kjwja-media";
export const KTP_STORAGE_BUCKET = "ktp-registrations";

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
 * Mengunggah file audio ke Supabase Storage (bucket kjwja-media)
 * dan mengembalikan URL publiknya.
 */
export async function uploadKjwjaAudio(file, folder = "audio") {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error("Konfigurasi Supabase belum aktif.");
  }
  if (!file) {
    throw new Error("Tidak ada file audio yang dipilih.");
  }
  const isAudioType =
    file.type.startsWith("audio/") ||
    /\.(mp3|wav|ogg|m4a|aac|webm)$/i.test(file.name || "");
  if (!isAudioType) {
    throw new Error("File harus berupa audio (MP3, WAV, OGG, M4A, atau AAC).");
  }
  const maxBytes = 20 * 1024 * 1024;
  if (file.size > maxBytes) {
    throw new Error("Ukuran file audio maksimal 20 MB.");
  }

  const ext = (file.name.split(".").pop() || "mp3").toLowerCase();
  const safeName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const filePath = `${folder}/${safeName}`;

  const { error: uploadError } = await supabase.storage
    .from(STORAGE_BUCKET)
    .upload(filePath, file, {
      cacheControl: "3600",
      upsert: false,
      contentType: file.type || "audio/mpeg",
    });

  if (uploadError) {
    throw new Error(uploadError.message || "Gagal mengunggah file audio.");
  }

  const { data } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(filePath);
  return data.publicUrl;
}

/**
 * Mengunggah foto KTP calon anggota ke bucket privat ktp-registrations.
 * Mengembalikan path file (bukan public URL demi privasi).
 */
export async function uploadKtpImage(file) {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error("Konfigurasi Supabase belum aktif.");
  }
  if (!file) {
    throw new Error("Foto KTP wajib diunggah.");
  }
  if (!file.type.startsWith("image/")) {
    throw new Error("Foto KTP harus berupa gambar (JPG, PNG, atau WebP).");
  }
  const maxBytes = 5 * 1024 * 1024;
  if (file.size > maxBytes) {
    throw new Error("Ukuran foto KTP maksimal 5 MB.");
  }

  const ext = (file.name.split(".").pop() || "jpg").toLowerCase();
  const safeName = `ktp-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const filePath = `ktp/${safeName}`;

  const { error: uploadError } = await supabase.storage
    .from(KTP_STORAGE_BUCKET)
    .upload(filePath, file, {
      cacheControl: "3600",
      upsert: false,
      contentType: file.type,
    });

  if (uploadError) {
    throw new Error(uploadError.message || "Gagal mengunggah foto KTP.");
  }

  return filePath;
}

/**
 * Menyimpan data pendaftar anggota baru ke Supabase dan memicu
 * Edge Function discord-notify (opsional, tidak menggagalkan penyimpanan jika webhook gagal).
 */
export async function submitMemberRegistration(payload) {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error("Konfigurasi Supabase belum aktif.");
  }

  const record = {
    full_name: String(payload.full_name || "").trim(),
    whatsapp: String(payload.whatsapp || "").trim(),
    address: String(payload.address || "").trim(),
    nik: String(payload.nik || "").trim(),
    ktp_path: payload.ktp_path || null,
    mandatory_plan: payload.mandatory_plan === "tahunan" ? "tahunan" : "bulanan",
    mandatory_amount: Number(payload.mandatory_amount || 0),
    voluntary_amount: Number(payload.voluntary_amount || 0),
    total_amount: Number(payload.total_amount || 0),
    notes: String(payload.notes || "").trim(),
    status: "pending",
  };

  // Tanpa .select() agar role anon tidak memicu error 403 RLS
  const { error } = await supabase
    .from("member_registrations")
    .insert([record]);

  if (error) {
    throw new Error(error.message || "Gagal menyimpan pendaftaran anggota.");
  }

  // Kirim notifikasi ke Discord lewat Edge Function (Opsi A - aman)
  try {
    await supabase.functions.invoke("discord-notify", {
      body: {
        full_name: record.full_name,
        whatsapp: record.whatsapp,
        address: record.address,
        mandatory_plan: record.mandatory_plan,
        mandatory_amount: record.mandatory_amount,
        voluntary_amount: record.voluntary_amount,
        total_amount: record.total_amount,
        notes: record.notes,
        created_at: new Date().toISOString(),
      },
    });
  } catch {
    // Jangan batalkan pendaftaran yang sudah tersimpan jika webhook Discord bermasalah
  }

  return record;
}

/**
 * Membaca daftar pendaftar anggota untuk Dashboard Admin (memerlukan sesi login).
 */
export async function fetchMemberRegistrations() {
  if (!isSupabaseConfigured || !supabase) return [];
  const { data, error } = await supabase
    .from("member_registrations")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message || "Gagal memuat data pendaftar.");
  }

  return data || [];
}

/**
 * Memperbarui status pendaftar anggota (pending / approved / rejected).
 */
export async function updateMemberRegistrationStatus(id, status) {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error("Konfigurasi Supabase belum aktif.");
  }
  const { data, error } = await supabase
    .from("member_registrations")
    .update({ status })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    throw new Error(error.message || "Gagal memperbarui status pendaftar.");
  }

  return data;
}

/**
 * Menghapus data pendaftar anggota sekaligus file foto KTP privatnya (jika ada).
 */
export async function deleteMemberRegistration(id, ktpPath = null) {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error("Konfigurasi Supabase belum aktif.");
  }
  if (!id) {
    throw new Error("ID pendaftar tidak valid.");
  }

  if (ktpPath) {
    try {
      await supabase.storage.from(KTP_STORAGE_BUCKET).remove([ktpPath]);
    } catch {
      // Tetap lanjut menghapus data tabel jika file KTP sudah tidak ada di Storage
    }
  }

  const { error } = await supabase
    .from("member_registrations")
    .delete()
    .eq("id", id);

  if (error) {
    throw new Error(error.message || "Gagal menghapus data pendaftar.");
  }

  return true;
}

/**
 * Membuat signed URL sementara (5 menit) agar Admin bisa melihat foto KTP privat.
 */
export async function getKtpSignedUrl(ktpPath, expiresInSeconds = 300) {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error("Konfigurasi Supabase belum aktif.");
  }
  if (!ktpPath) {
    throw new Error("Path foto KTP tidak tersedia.");
  }
  const { data, error } = await supabase.storage
    .from(KTP_STORAGE_BUCKET)
    .createSignedUrl(ktpPath, expiresInSeconds);

  if (error || !data?.signedUrl) {
    throw new Error(error?.message || "Gagal membuka foto KTP.");
  }

  return data.signedUrl;
}

/**
 * Mengunduh foto KTP privat dari bucket ktp-registrations ke perangkat Admin.
 */
export async function downloadKtpImage(ktpPath, fullName = "anggota") {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error("Konfigurasi Supabase belum aktif.");
  }
  if (!ktpPath) {
    throw new Error("Path foto KTP tidak tersedia.");
  }

  const { data, error } = await supabase.storage
    .from(KTP_STORAGE_BUCKET)
    .download(ktpPath);

  if (error || !data) {
    throw new Error(error?.message || "Gagal mengunduh foto KTP.");
  }

  const safeName = String(fullName || "anggota")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "anggota";
  const extFromPath = (ktpPath.split(".").pop() || "jpg").toLowerCase();
  const safeExt = /^[a-z0-9]+$/.test(extFromPath) ? extFromPath : "jpg";
  const fileName = `ktp-${safeName}.${safeExt}`;

  const blobUrl = URL.createObjectURL(data);
  const link = document.createElement("a");
  link.href = blobUrl;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);

  return fileName;
}

/**
 * Membantu menormalisasi angka rupiah dari field numerik maupun teks price_label lama.
 */
function parsePriceNumber(value) {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  const digits = String(value || "").replace(/[^\d]/g, "");
  if (!digits) return 0;
  const parsed = Number.parseInt(digits, 10);
  return Number.isFinite(parsed) ? parsed : 0;
}

/**
 * Menormalisasi array bulk_tiers agar selalu terurut dari minQty terkecil ke terbesar.
 */
function normalizeBulkTiers(raw) {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((tier) => ({
      minQty: Math.max(1, Number.parseInt(tier?.minQty, 10) || 0),
      type:
        tier?.type === "percent" || tier?.type === "nominal" || tier?.type === "fixed"
          ? tier.type
          : "fixed",
      value: Math.max(0, Number(tier?.value) || 0),
    }))
    .filter((tier) => tier.minQty > 0 && tier.value > 0)
    .sort((a, b) => a.minQty - b.minQty);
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

  return data.map((row) => {
    const rawImages = Array.isArray(row.images)
      ? row.images.filter(Boolean)
      : [];
    const mergedImages =
      rawImages.length > 0 ? rawImages : row.image ? [row.image] : [];
    const primaryImage = mergedImages[0] || row.image || "";

    const fallbackPrice = parsePriceNumber(row.price_label);
    const originalPrice =
      row.original_price != null && Number(row.original_price) > 0
        ? Number(row.original_price)
        : fallbackPrice;
    const discountPrice =
      row.discount_price != null && Number(row.discount_price) > 0
        ? Number(row.discount_price)
        : null;
    const discountPercent =
      row.discount_percent != null && Number(row.discount_percent) > 0
        ? Number(row.discount_percent)
        : originalPrice > 0 && discountPrice && discountPrice < originalPrice
        ? Math.round(((originalPrice - discountPrice) / originalPrice) * 100)
        : null;

    const isSoldOut = Boolean(row.is_sold_out);

    return {
      id: row.id,
      name: row.name,
      category: row.category,
      priceLabel: row.price_label,
      originalPrice,
      discountPrice,
      discountPercent,
      bulkTiers: normalizeBulkTiers(row.bulk_tiers),
      isSoldOut,
      isPinned: Boolean(row.is_pinned),
      createdAt: row.created_at || "",
      stockStatus: isSoldOut ? "Habis Terjual" : row.stock_status,
      summary: row.summary || "",
      shortDesc: row.short_desc || "",
      image: primaryImage,
      images: mergedImages.slice(0, 11),
      isHealthProduct: Boolean(row.is_health_product),
      complianceNote: row.compliance_note || "",
    };
  });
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

/**
 * Membaca daftar Musik Latar dari Supabase.
 * Tanpa fallback placeholder hardcoded.
 */
export async function fetchMusicTracks() {
  if (!isSupabaseConfigured || !supabase) return [];
  const { data, error } = await supabase
    .from("music_tracks")
    .select("*")
    .order("created_at", { ascending: true });

  if (error || !data) return [];

  return data
    .map((row) => ({
      id: row.id,
      title: row.title || "Musik Latar",
      subtitle: row.subtitle || "",
      src: row.audio_url || "",
    }))
    .filter((track) => Boolean(track.src));
}