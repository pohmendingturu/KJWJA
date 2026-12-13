const ALLOWED_SHARE_TYPES = new Set(["produk", "jasa", "berita"]);

export function buildItemShareUrl(type, id) {
  const normalizedType = String(type || "").toLowerCase();
  const safeType = ALLOWED_SHARE_TYPES.has(normalizedType)
    ? normalizedType
    : "produk";
  const encodedId = encodeURIComponent(String(id || ""));
  if (typeof window === "undefined") {
    return `/share/${safeType}/${encodedId}/`;
  }
  return `${window.location.origin}/share/${safeType}/${encodedId}/`;
}

export function parseSharedTargetFromLocation(locationObj) {
  if (!locationObj) return null;

  const pathname = (locationObj.pathname || "").replace(/\/+$/, "");
  const pathMatch = pathname.match(/^\/share\/(produk|jasa|berita)\/([^/]+)$/i);
  if (pathMatch) {
    return {
      type: pathMatch[1].toLowerCase(),
      id: decodeURIComponent(pathMatch[2]),
    };
  }

  const params = new URLSearchParams(locationObj.search || "");
  const produkId = params.get("produk");
  if (produkId) {
    return { type: "produk", id: produkId };
  }

  const jasaId = params.get("jasa");
  if (jasaId) {
    return { type: "jasa", id: jasaId };
  }

  const beritaId = params.get("berita");
  if (beritaId) {
    return { type: "berita", id: beritaId };
  }

  return null;
}

export async function copyShareUrlToClipboard(text) {
  if (
    typeof navigator !== "undefined" &&
    navigator.clipboard &&
    typeof navigator.clipboard.writeText === "function"
  ) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Lanjut ke fallback textarea jika izin clipboard ditolak
    }
  }

  if (typeof document === "undefined") return false;
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  let success = false;
  try {
    success = document.execCommand("copy");
  } catch {
    success = false;
  }
  document.body.removeChild(textarea);
  return success;
}

export function buildPlatformShareLinks({ url, title, text }) {
  const safeUrl = String(url || "");
  const safeTitle = String(title || "KJWJA Koperasi Indonesia");
  const safeText = String(text || "").trim();
  const combinedMessage = safeText
    ? `${safeTitle}\n${safeText}\n${safeUrl}`
    : `${safeTitle}\n${safeUrl}`;

  return {
    whatsapp: `https://wa.me/?text=${encodeURIComponent(combinedMessage)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(safeUrl)}`,
    telegram: `https://t.me/share/url?url=${encodeURIComponent(safeUrl)}&text=${encodeURIComponent(safeTitle)}`,
    x: `https://twitter.com/intent/tweet?url=${encodeURIComponent(safeUrl)}&text=${encodeURIComponent(safeTitle)}`,
    email: `mailto:?subject=${encodeURIComponent(safeTitle)}&body=${encodeURIComponent(
      `${safeTitle}${safeText ? `\n${safeText}` : ""}\n\nLihat detail selengkapnya di:\n${safeUrl}`
    )}`,
  };
}

export async function shareCatalogItem({ type, id, title, text }) {
  const url = buildItemShareUrl(type, id);
  const shareTitle = title || "KJWJA Koperasi Indonesia";
  const shareText = text || shareTitle;

  const isTouchDevice =
    typeof window !== "undefined" &&
    (window.matchMedia?.("(pointer: coarse)")?.matches ||
      /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || ""));

  if (
    isTouchDevice &&
    typeof navigator !== "undefined" &&
    typeof navigator.share === "function"
  ) {
    try {
      await navigator.share({
        title: shareTitle,
        text: shareText,
        url,
      });
      await copyShareUrlToClipboard(url);
      return { status: "shared", url };
    } catch (err) {
      if (err && err.name === "AbortError") {
        return { status: "cancelled", url };
      }
    }
  }

  await copyShareUrlToClipboard(url);
  return { status: "copied", url };
}