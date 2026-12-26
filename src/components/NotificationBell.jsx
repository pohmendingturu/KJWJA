import React, { useEffect, useMemo, useRef, useState } from "react";
import { CalendarDays, Car, Megaphone, Package, X } from "lucide-react";
import BellToggle from "./BellToggle";
import {
  fetchAgendaItems,
  fetchAnnouncements,
  fetchProducts,
  fetchServices,
} from "../lib/kjwjaApi";
import { isPushSupported, subscribeToWebPush } from "../lib/pushNotifications";

const STORAGE_KEY = "kjwja_notif_last_seen";
const MAX_NOTIFICATIONS = 8;

function getItemTimestamp(item) {
  const raw =
    item?.createdAt ||
    item?.created_at ||
    item?.updatedAt ||
    item?.updated_at ||
    item?.dateLabel ||
    item?.date ||
    "";
  const parsed = Date.parse(raw);
  return Number.isNaN(parsed) ? 0 : parsed;
}

function getTypeMeta(type) {
  switch (type) {
    case "produk":
      return {
        label: "Produk",
        icon: Package,
        badgeClass: "bg-[#E1F2FA] text-[#0F5E83]",
      };
    case "jasa":
      return {
        label: "Layanan Jasa",
        icon: Car,
        badgeClass: "bg-emerald-50 text-emerald-700",
      };
    case "berita":
      return {
        label: "Berita",
        icon: CalendarDays,
        badgeClass: "bg-amber-50 text-amber-800",
      };
    case "pengumuman":
    default:
      return {
        label: "Pengumuman",
        icon: Megaphone,
        badgeClass: "bg-slate-100 text-slate-700",
      };
  }
}

export default function NotificationBell({
  onNavigate,
  onSelectProduct,
  onSelectService,
}) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [notifications, setNotifications] = useState([]);
  const [pushStatus, setPushStatus] = useState("");
  const [lastSeenTs, setLastSeenTs] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? Number(saved) || 0 : 0;
    } catch {
      return 0;
    }
  });

  const containerRef = useRef(null);

  useEffect(() => {
    let isMounted = true;

    Promise.all([
      fetchProducts(),
      fetchServices(),
      fetchAgendaItems(),
      fetchAnnouncements(),
    ])
      .then(([products, services, agendaItems, announcements]) => {
        if (!isMounted) return;

        const mappedProducts = (products || []).slice(0, 3).map((item) => ({
          key: `produk-${item.id}`,
          type: "produk",
          title: item.name,
          summary: item.summary || item.shortDesc || item.priceLabel || "",
          dateLabel: item.priceLabel || item.category || "",
          timestamp: getItemTimestamp(item),
          raw: item,
        }));

        const mappedServices = (services || []).slice(0, 3).map((item) => ({
          key: `jasa-${item.id}`,
          type: "jasa",
          title: item.title,
          summary: item.summary || item.shortDesc || "",
          dateLabel: item.code || item.category || "",
          timestamp: getItemTimestamp(item),
          raw: item,
        }));

        const mappedAgenda = (agendaItems || []).slice(0, 3).map((item) => ({
          key: `berita-${item.id}`,
          type: "berita",
          title: item.title,
          summary: item.summary || "",
          dateLabel: item.dateLabel || "",
          timestamp: getItemTimestamp(item),
          raw: item,
        }));

        const mappedAnnouncements = (announcements || [])
          .slice(0, 3)
          .map((item) => ({
            key: `pengumuman-${item.id}`,
            type: "pengumuman",
            title: item.title,
            summary: item.summary || "",
            dateLabel: item.date || "",
            timestamp: getItemTimestamp(item),
            raw: item,
          }));

        const combined = [
          ...mappedProducts,
          ...mappedServices,
          ...mappedAgenda,
          ...mappedAnnouncements,
        ]
          .sort((a, b) => b.timestamp - a.timestamp)
          .slice(0, MAX_NOTIFICATIONS);

        setNotifications(combined);
        setLoading(false);
      })
      .catch(() => {
        if (!isMounted) return;
        setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!open) return undefined;

    const handleClickOutside = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const unreadCount = useMemo(() => {
    if (notifications.length === 0) return 0;
    if (!lastSeenTs) return notifications.length;
    return notifications.filter((item) => item.timestamp > lastSeenTs).length;
  }, [notifications, lastSeenTs]);

  const handleToggle = (nextOpen) => {
    setOpen(nextOpen);
    if (nextOpen) {
      const now = Date.now();
      setLastSeenTs(now);
      try {
        window.localStorage.setItem(STORAGE_KEY, String(now));
      } catch {
        // Abaikan jika storage penuh / diblokir browser
      }

      if (isPushSupported() && Notification.permission === "default") {
        subscribeToWebPush()
          .then((res) => {
            if (res.status === "subscribed") {
              setPushStatus("Notifikasi perangkat aktif.");
            }
          })
          .catch(() => {});
      }
    }
  };

  const handleEnablePushClick = async () => {
    setPushStatus("Mengaktifkan notifikasi...");
    try {
      const res = await subscribeToWebPush();
      setPushStatus(res.message);
    } catch (err) {
      const detail = err?.message ? ` (${err.message})` : "";
      setPushStatus(`Gagal mengaktifkan notifikasi${detail}`);
    }
  };

  const handleItemClick = (item) => {
    setOpen(false);
    if (item.type === "produk") {
      if (typeof onSelectProduct === "function") onSelectProduct(item.raw);
      else if (typeof onNavigate === "function") onNavigate("produk");
      return;
    }
    if (item.type === "jasa") {
      if (typeof onSelectService === "function") onSelectService(item.raw);
      else if (typeof onNavigate === "function") onNavigate("biro-jasa");
      return;
    }
    if (typeof onNavigate === "function") onNavigate("profil");
  };

  return (
    <div ref={containerRef} className="relative inline-flex items-center">
      <BellToggle
        offLabel="Notifikasi"
        onLabel="Notifikasi"
        color="#ffffff"
        background="#1786B4"
        onColor="#04202E"
        onBackground="#E1F2FA"
        size="sm"
        radius={12}
        count={unreadCount}
        badge
        badgeColor="#ef4444"
        waves
        clapper={false}
        pressed={open}
        onChange={handleToggle}
      />

      {open && (
        <div
          role="dialog"
          aria-label="Daftar notifikasi terbaru"
          className="fixed inset-x-4 top-[72px] z-50 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-xl sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-2 sm:w-96"
        >
          <div className="flex items-center justify-between border-b border-neutral-200 bg-[#F8FAFC] px-4 py-3">
            <div>
              <h3 className="text-sm font-extrabold text-[#04202E]">
                Pembaruan Terbaru
              </h3>
              <p className="text-xs text-[#04202E]/65">
                Produk, layanan jasa, berita, dan pengumuman
              </p>
            </div>
            <button
              type="button"
              aria-label="Tutup notifikasi"
              onClick={() => setOpen(false)}
              className="rounded-lg p-1.5 text-[#04202E]/65 hover:bg-neutral-200/60 hover:text-[#04202E]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {isPushSupported() && (
            <div className="flex items-center justify-between gap-2 border-b border-neutral-100 bg-[#E1F2FA]/45 px-4 py-2 text-xs">
              <span className="font-medium text-[#04202E]">
                {pushStatus || "Terima notif di HP/laptop meski web ditutup"}
              </span>
              <button
                type="button"
                onClick={handleEnablePushClick}
                className="shrink-0 rounded-lg bg-[#1786B4] px-2.5 py-1 font-bold text-white hover:bg-[#0F5E83]"
              >
                Aktifkan
              </button>
            </div>
          )}

          <div className="max-h-[65vh] divide-y divide-neutral-100 overflow-y-auto sm:max-h-96">
            {loading ? (
              <div className="px-4 py-8 text-center text-xs font-medium text-[#04202E]/65">
                Memuat notifikasi terbaru...
              </div>
            ) : notifications.length === 0 ? (
              <div className="px-4 py-8 text-center text-xs font-medium text-[#04202E]/65">
                Belum ada pembaruan terbaru.
              </div>
            ) : (
              notifications.map((item) => {
                const meta = getTypeMeta(item.type);
                const Icon = meta.icon;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => handleItemClick(item)}
                    className="flex w-full items-start gap-3 px-4 py-3 text-left transition-colors duration-150 hover:bg-[#F8FAFC]"
                  >
                    <span
                      className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${meta.badgeClass}`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-2 text-[11px]">
                        <span className="font-bold text-[#1786B4]">
                          {meta.label}
                        </span>
                        {item.dateLabel && (
                          <span className="tabular-nums text-[#04202E]/55">
                            {item.dateLabel}
                          </span>
                        )}
                      </span>
                      <span className="mt-0.5 block truncate text-xs font-bold text-[#04202E]">
                        {item.title}
                      </span>
                      {item.summary && (
                        <span className="mt-0.5 line-clamp-2 block text-xs leading-relaxed text-[#04202E]/70">
                          {item.summary}
                        </span>
                      )}
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}