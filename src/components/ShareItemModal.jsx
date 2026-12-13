import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Check,
  Copy,
  Link2,
  Mail,
  Package,
  Share2,
  X,
} from "lucide-react";
import {
  buildItemShareUrl,
  buildPlatformShareLinks,
  copyShareUrlToClipboard,
} from "../utils/shareLink";

function WhatsAppIcon({ className = "h-5 w-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.95L0 24l6.33-1.66a11.86 11.86 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.84 9.84 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.46-4.44 9.89-9.89 9.89Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}

function FacebookIcon({ className = "h-5 w-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.41 0 12.07c0 6.02 4.39 11.01 10.13 11.92v-8.43H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.96h-1.51c-1.49 0-1.95.93-1.95 1.88v2.27h3.33l-.53 3.49h-2.8v8.43C19.61 23.08 24 18.09 24 12.07Z" />
    </svg>
  );
}

function TelegramIcon({ className = "h-5 w-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M11.94 0A12 12 0 1 0 24 12 12.01 12.01 0 0 0 11.94 0Zm5.68 8.21-1.9 8.95c-.14.64-.52.79-1.05.49l-2.9-2.14-1.4 1.35c-.15.15-.29.29-.59.29l.21-2.96 5.38-4.86c.23-.21-.05-.32-.36-.12l-6.65 4.19-2.87-.9c-.62-.19-.64-.62.13-.92l11.21-4.32c.52-.19.97.13.79.95Z" />
    </svg>
  );
}

function XSocialIcon({ className = "h-5 w-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z" />
    </svg>
  );
}

export default function ShareItemModal({ item, onClose }) {
  const [isCopied, setIsCopied] = useState(false);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    setIsCopied(false);
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, [item]);

  useEffect(() => {
    if (!item) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose?.();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [item, onClose]);

  const shareUrl = useMemo(() => {
    if (!item) return "";
    return buildItemShareUrl(item.type, item.id);
  }, [item]);

  const shareTitle = useMemo(() => {
    if (!item) return "";
    return item.priceOrBadge
      ? `${item.title} (${item.priceOrBadge}) - KJWJA Koperasi Indonesia`
      : `${item.title} - KJWJA Koperasi Indonesia`;
  }, [item]);

  const platformLinks = useMemo(() => {
    if (!item) return null;
    return buildPlatformShareLinks({
      url: shareUrl,
      title: shareTitle,
      text: item.description || "",
    });
  }, [item, shareUrl, shareTitle]);

  if (!item || !platformLinks) return null;

  const canUseNativeShare =
    typeof navigator !== "undefined" && typeof navigator.share === "function";

  const handleCopyUrl = async () => {
    const copied = await copyShareUrlToClipboard(shareUrl);
    if (copied) {
      setIsCopied(true);
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = setTimeout(() => {
        setIsCopied(false);
      }, 2400);
    }
  };

  const handleNativeShare = async () => {
    if (!canUseNativeShare) return;
    try {
      await navigator.share({
        title: shareTitle,
        text: item.description || shareTitle,
        url: shareUrl,
      });
    } catch {
      // Pengguna membatalkan dialog bagikan sistem
    }
  };

  const platformOptions = [
    {
      id: "whatsapp",
      label: "WhatsApp",
      href: platformLinks.whatsapp,
      icon: WhatsAppIcon,
      iconBg: "bg-[#25D366]/15 text-[#15803D]",
    },
    {
      id: "facebook",
      label: "Facebook",
      href: platformLinks.facebook,
      icon: FacebookIcon,
      iconBg: "bg-[#1877F2]/15 text-[#1877F2]",
    },
    {
      id: "telegram",
      label: "Telegram",
      href: platformLinks.telegram,
      icon: TelegramIcon,
      iconBg: "bg-[#229ED9]/15 text-[#0F5E83]",
    },
    {
      id: "x",
      label: "X (Twitter)",
      href: platformLinks.x,
      icon: XSocialIcon,
      iconBg: "bg-[#04202E]/10 text-[#04202E]",
    },
    {
      id: "email",
      label: "Email",
      href: platformLinks.email,
      icon: Mail,
      iconBg: "bg-[#E1F2FA] text-[#1786B4]",
    },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#04202E]/65 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-neutral-200 bg-white p-5 shadow-xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Modal Bagikan */}
        <div className="flex items-center justify-between gap-3 border-b border-neutral-200 pb-4">
          <div className="flex items-center gap-2.5">
            <img
              src="/logo.svg"
              alt="Logo KJWJA Koperasi Indonesia"
              className="h-8 w-8 rounded-lg border border-neutral-200 bg-white object-contain p-1"
            />
            <div>
              <h2
                id="share-modal-title"
                className="text-base font-extrabold text-[#04202E] sm:text-lg"
              >
                Bagikan Tautan
              </h2>
              <p className="text-xs text-[#04202E]/70">
                Pilih platform tujuan atau salin tautan langsung
              </p>
            </div>
          </div>

          <button
            type="button"
            aria-label="Tutup pilihan bagikan"
            onClick={onClose}
            className="rounded-lg border border-neutral-200 p-2 text-[#04202E] transition-colors duration-150 hover:bg-[#F8FAFC]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Kartu Pratinjau Item + Logo KJWJA */}
        <div className="mt-4 flex items-center gap-3.5 rounded-xl border border-neutral-200 bg-[#F8FAFC] p-3">
          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-neutral-200 bg-white">
            {item.image ? (
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover object-center"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-[#E1F2FA] text-[#1786B4]">
                <Package className="h-6 w-6" />
              </div>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-bold text-[#1786B4]">
              {item.subtitle || "KJWJA Koperasi Indonesia"}
            </p>
            <p className="mt-0.5 truncate text-sm font-extrabold text-[#04202E]">
              {item.title}
            </p>
            {item.priceOrBadge && (
              <p className="mt-0.5 tabular-nums text-xs font-semibold text-[#04202E]/75">
                {item.priceOrBadge}
              </p>
            )}
          </div>
        </div>

        {/* Pilihan Platform Berbagi */}
        <div className="mt-5">
          <p className="text-xs font-bold text-[#04202E]">
            Bagikan ke Platform:
          </p>
          <div className="mt-2.5 grid grid-cols-3 gap-2.5">
            {platformOptions.map((platform) => {
              const IconComponent = platform.icon;
              return (
                <a
                  key={platform.id}
                  href={platform.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center gap-2 rounded-xl border border-neutral-200 bg-white px-2.5 py-3 text-center transition-colors duration-150 hover:border-[#1786B4] hover:bg-[#F8FAFC]"
                >
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-full ${platform.iconBg}`}
                  >
                    <IconComponent className="h-5 w-5" />
                  </span>
                  <span className="text-xs font-bold text-[#04202E]">
                    {platform.label}
                  </span>
                </a>
              );
            })}

            {canUseNativeShare && (
              <button
                type="button"
                onClick={handleNativeShare}
                className="flex flex-col items-center justify-center gap-2 rounded-xl border border-neutral-200 bg-white px-2.5 py-3 text-center transition-colors duration-150 hover:border-[#1786B4] hover:bg-[#F8FAFC]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E1F2FA] text-[#0F5E83]">
                  <Share2 className="h-5 w-5" />
                </span>
                <span className="text-xs font-bold text-[#04202E]">
                  Opsi Lainnya
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Salin Link Manual */}
        <div className="mt-5 border-t border-neutral-200 pt-4">
          <label
            htmlFor="share-item-url-input"
            className="flex items-center gap-1.5 text-xs font-bold text-[#04202E]"
          >
            <Link2 className="h-3.5 w-3.5 text-[#1786B4]" />
            Atau Salin Tautan:
          </label>

          <div className="mt-2 flex flex-col gap-2 sm:flex-row">
            <input
              id="share-item-url-input"
              type="text"
              readOnly
              value={shareUrl}
              onFocus={(e) => e.target.select()}
              className="min-w-0 flex-1 rounded-lg border border-neutral-300 bg-[#F8FAFC] px-3 py-2.5 text-xs font-medium text-[#04202E] focus:border-[#1786B4] focus:outline-none"
            />
            <button
              type="button"
              onClick={handleCopyUrl}
              className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg px-4 py-2.5 text-xs font-bold text-white transition-colors duration-150 ${
                isCopied
                  ? "bg-[#0F5E83]"
                  : "bg-[#1786B4] hover:bg-[#0F5E83]"
              }`}
            >
              {isCopied ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Link Tersalin</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>Salin Link</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}