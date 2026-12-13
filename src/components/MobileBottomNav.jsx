import React, { useEffect, useRef } from "react";
import { Home, Building2, Car, ShoppingBag, Newspaper } from "lucide-react";
import gsap from "gsap";

const BOTTOM_NAV_ITEMS = [
  { id: "dashboard", label: "Beranda", icon: Home },
  { id: "profil", label: "Tentang", icon: Building2 },
  { id: "biro-jasa", label: "Jasa", icon: Car },
  { id: "produk", label: "Produk", icon: ShoppingBag },
  { id: "agenda", label: "Berita", icon: Newspaper },
];

export default function MobileBottomNav({ activePage, onNavigate }) {
  const navRef = useRef(null);

  const activeIndex = Math.max(
    0,
    BOTTOM_NAV_ITEMS.findIndex((item) => item.id === activePage)
  );

  useEffect(() => {
    const el = navRef.current;
    if (!el) return undefined;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: 36, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, ease: "power3.out", delay: 0.12 }
      );
    }, navRef);

    return () => ctx.revert();
  }, []);

  const handleSelect = (pageId) => {
    if (typeof onNavigate === "function") {
      onNavigate(pageId);
    }
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <nav
      ref={navRef}
      aria-label="Navigasi Bawah Mobile"
      className="fixed inset-x-3 bottom-3 z-40 mx-auto max-w-md lg:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      <div className="relative rounded-2xl border border-neutral-200/90 bg-white/95 p-1.5 shadow-[0_14px_34px_-8px_rgba(4,32,46,0.24)] backdrop-blur-md">
        <div className="relative grid grid-cols-5 items-center">
          {/* Indikator Kapsul Aktif yang Bergeser Mulus */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-1/5 px-0.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ transform: `translate3d(${activeIndex * 100}%, 0, 0)` }}
          >
            <div className="h-full w-full rounded-xl bg-[#04202E] shadow-xs" />
          </div>

          {BOTTOM_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;

            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? "page" : undefined}
                onClick={() => handleSelect(item.id)}
                className={`relative z-10 flex flex-col items-center justify-center gap-1 rounded-xl py-2 text-center transition-colors duration-200 active:scale-95 ${
                  isActive
                    ? "text-white"
                    : "text-[#04202E]/65 hover:text-[#04202E]"
                }`}
              >
                <Icon
                  className={`h-4 w-4 transition-transform duration-200 ${
                    isActive ? "scale-110 text-[#4FB3DA]" : ""
                  }`}
                />
                <span
                  className={`text-[11px] leading-none tracking-tight ${
                    isActive ? "font-bold" : "font-semibold"
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}