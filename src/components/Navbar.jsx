import React, { useState } from "react";
import {
  CalendarDays,
  Car,
  Home,
  Info,
  Menu,
  MessageCircle,
  Package,
  Search,
  X,
} from "lucide-react";
import { buildWhatsAppUrl } from "../data/kjwjaData";
import ShinyText from "./ShinyText";
import PillNav from "./PillNav";
import GlobalSearchModal from "./GlobalSearchModal";

export default function Navbar({
  activePage,
  onNavigate,
  onQuickSearch,
  onSelectService,
  onSelectProduct,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const showSearchButton =
    activePage === "biro-jasa" || activePage === "produk";

  const navItems = [
    { id: "dashboard", label: "Beranda", href: "#dashboard", icon: Home },
    { id: "profil", label: "Tentang Kami", href: "#profil", icon: Info },
    { id: "biro-jasa", label: "Jasa", href: "#biro-jasa", icon: Car },
    { id: "produk", label: "Produk", href: "#produk", icon: Package },
    {
      id: "agenda",
      label: "Berita & Kegiatan",
      href: "#agenda",
      icon: CalendarDays,
    },
  ];

  // PillNav hanya menerima id, label, dan href (tanpa properti icon)
  const pillNavItems = navItems.map(({ id, label, href }) => ({
    id,
    label,
    href,
  }));

  const handleSelectPage = (pageId) => {
    setMobileOpen(false);
    setSearchOpen(false);
    onNavigate(pageId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePillNavClick = (item, _index, event) => {
    if (event) {
      event.preventDefault();
    }
    if (item?.id) {
      handleSelectPage(item.id);
    }
  };

  const handleOpenSearch = () => {
    if (!showSearchButton) return;
    setMobileOpen(false);
    setSearchOpen(true);
  };

  const adminWaLink = buildWhatsAppUrl(
    "Halo Admin KJWJA Koperasi Indonesia, saya ingin berkonsultasi mengenai layanan / produk koperasi."
  );

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white">
        <div className="flex w-full items-center justify-between py-2.5 pl-4 pr-4 sm:py-3 sm:pl-6 sm:pr-6 xl:pr-[max(1.5rem,calc((100vw-72rem)/2))]">
          {/* Identitas Brand di Pojok Kiri dengan Efek Shiny */}
          <button
            type="button"
            onClick={() => handleSelectPage("dashboard")}
            className="flex shrink-0 items-center gap-1.5 text-left focus:outline-none sm:gap-2"
          >
            <span className="logo-sheen shrink-0">
              <img
                src="/logo.svg"
                alt="Logo KJWJA Koperasi Indonesia"
                className="h-12 w-auto object-contain sm:h-14"
              />
            </span>
            <span className="flex flex-col justify-center gap-0.5">
              <ShinyText
                text="KJWJA"
                color="#04202E"
                shineColor="#4FB3DA"
                speed={2.2}
                delay={1.2}
                shineWidth={45}
                softness={0.85}
                direction="right"
                trigger="loop"
                className="text-base font-extrabold leading-none tracking-tight sm:text-lg"
              />
              <ShinyText
                text="Koperasi Indonesia"
                color="#4A2C24"
                shineColor="#1786B4"
                speed={2.2}
                delay={1.2}
                shineWidth={45}
                softness={0.85}
                direction="right"
                trigger="loop"
                className="text-xs font-semibold leading-none"
              />
            </span>
          </button>

          {/* Menu Navigasi Desktop dengan PillNav (Tanpa Logo & Tanpa Icon) */}
          <div className="hidden items-center xl:flex">
            <PillNav
              items={pillNavItems}
              activeHref={`#${activePage}`}
              onItemClick={handlePillNavClick}
              theme="light"
              surface="solid"
              itemStyle="plain"
              hoverEffect="fill"
              indicator="pill"
              size="md"
              collapse="never"
              barColor="#F8FAFC"
              textColor="#04202E"
              highlightColor="#1786B4"
              highlightTextColor="#FFFFFF"
              ariaLabel="Navigasi Utama"
              style={{
                "--pn-h": "46px",
                "--pn-pad": "4px",
                "--pn-inner": "38px",
                "--pn-x": "18px",
                "--pn-font": "15px",
                "--pn-item-gap": "10px",
                "--pn-shadow": "0 2px 10px -4px rgba(4, 32, 46, 0.12)",
              }}
            />
          </div>

          {/* Aksi Kanan Desktop */}
          <div className="hidden items-center gap-2.5 xl:flex">
            {showSearchButton && (
              <button
                type="button"
                aria-label={
                  activePage === "biro-jasa"
                    ? "Cari layanan Jasa"
                    : "Cari Produk"
                }
                onClick={handleOpenSearch}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-200 text-[#04202E] transition-colors duration-150 hover:bg-[#F8FAFC]"
              >
                <Search className="h-4 w-4" />
              </button>
            )}

            <a
              href={adminWaLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#1786B4] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0F5E83]"
            >
              <MessageCircle className="h-4 w-4" />
              Hubungi Admin
            </a>
          </div>

          {/* Tombol Menu Mobile & Tablet */}
          <div className="flex items-center gap-2 xl:hidden">
            {showSearchButton && (
              <button
                type="button"
                aria-label={
                  activePage === "biro-jasa"
                    ? "Cari layanan Jasa"
                    : "Cari Produk"
                }
                onClick={handleOpenSearch}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-200 text-[#04202E]"
              >
                <Search className="h-4 w-4" />
              </button>
            )}
            <button
              type="button"
              aria-label="Buka menu navigasi"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-200 text-[#04202E]"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Dropdown Mobile & Tablet */}
        {mobileOpen && (
          <div className="border-t border-neutral-200 bg-white px-4 py-4 xl:hidden">
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => {
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectPage(item.id)}
                    className={`rounded-lg px-3.5 py-2.5 text-left text-sm ${
                      isActive
                        ? "bg-[#E1F2FA] font-bold text-[#0F5E83]"
                        : "font-medium text-[#04202E] hover:bg-[#F8FAFC]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <a
                href={adminWaLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#1786B4] px-4 py-2.5 text-sm font-semibold text-white"
              >
                <MessageCircle className="h-4 w-4" />
                Hubungi Admin via WhatsApp
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Bottom Navigation Bar khusus Mobile & Tablet */}
      <nav
        aria-label="Navigasi Bawah"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-neutral-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xs xl:hidden"
      >
        <div className="grid h-16 grid-cols-5 items-center px-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              activePage === item.id ||
              (item.id === "produk" && activePage === "produk-detail") ||
              (item.id === "biro-jasa" && activePage === "jasa-detail");
            const shortLabel =
              item.id === "profil"
                ? "Tentang"
                : item.id === "agenda"
                ? "Berita"
                : item.label;

            return (
              <button
                key={`bottom-${item.id}`}
                type="button"
                onClick={() => handleSelectPage(item.id)}
                className={`flex flex-col items-center justify-center gap-1 py-1 text-[11px] font-semibold transition-colors duration-150 ${
                  isActive ? "text-[#1786B4]" : "text-[#04202E]/65"
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="truncate">{shortLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Modal Pencarian Terpusat (Aktif di Jasa & Produk) */}
      <GlobalSearchModal
        isOpen={showSearchButton && searchOpen}
        onClose={() => setSearchOpen(false)}
        onOpen={handleOpenSearch}
        onNavigate={onNavigate}
        onQuickSearch={onQuickSearch}
        onSelectService={onSelectService}
        onSelectProduct={onSelectProduct}
      />
    </>
  );
}