import React from "react";
import { MapPin, MessageCircle, ExternalLink } from "lucide-react";
import { KOPERASI_PROFILE, buildWhatsAppUrl } from "../data/kjwjaData";

export default function Footer({ onNavigate }) {
  const adminWaUrl = buildWhatsAppUrl(
    "Halo Admin Koperasi Jasa Wisata Jogja Amanah (KJWJA), saya ingin menanyakan informasi layanan koperasi."
  );

  const handleNav = (pageId) => {
    if (onNavigate) {
      onNavigate(pageId);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="border-t border-neutral-200 bg-[#04202E] text-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Kolom 1: Identitas Resmi KJWJA */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <img
                src="/logo.svg"
                alt="Logo KJWJA"
                className="h-10 w-10 rounded-xl bg-white/10 p-1.5 object-contain"
              />
              <div>
                <span className="block text-base font-extrabold tracking-tight text-white">
                  Koperasi Jasa Wisata Jogja Amanah
                </span>
                <span className="block text-xs text-[#4FB3DA]">
                  KJWJA • Yogyakarta
                </span>
              </div>
            </div>
            <p className="mt-4 max-w-md text-xs leading-relaxed text-white/75 sm:text-sm">
              Koperasi berbasis komunitas keagamaan yang diprakarsai penyuluh agama Islam (KUA Mantrijeron) untuk menggerakkan ekonomi umat melalui wisata religi, perdagangan sembako, biro jasa BPKB/STNK, serta unit usaha ritel dan konveksi.
            </p>
          </div>

          {/* Kolom 2: Navigasi & Layanan */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-bold text-white">Navigasi & Layanan</h3>
            <ul className="mt-3 space-y-2.5 text-xs text-white/75 sm:text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => handleNav("dashboard")}
                  className="transition-colors duration-150 hover:text-[#4FB3DA]"
                >
                  Beranda
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav("profil")}
                  className="transition-colors duration-150 hover:text-[#4FB3DA]"
                >
                  Tentang Kami & Sejarah
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav("biro-jasa")}
                  className="transition-colors duration-150 hover:text-[#4FB3DA]"
                >
                  Jasa BPKB, STNK & SIM
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav("produk")}
                  className="transition-colors duration-150 hover:text-[#4FB3DA]"
                >
                  Produk Sembako, Konveksi & Herbal
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav("agenda")}
                  className="transition-colors duration-150 hover:text-[#4FB3DA]"
                >
                  Berita & Kegiatan
                </button>
              </li>
            </ul>
          </div>

          {/* Kolom 3: Sekretariat & Kontak */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-bold text-white">Sekretariat & Kontak</h3>
            <div className="mt-3 space-y-3 text-xs text-white/75">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#4FB3DA]" />
                <span className="leading-relaxed">
                  {KOPERASI_PROFILE.address}
                </span>
              </div>

              <div className="pt-1 flex flex-wrap gap-2">
                <a
                  href={adminWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#1786B4] px-3.5 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#0F5E83]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp Admin
                </a>

                <a
                  href={KOPERASI_PROFILE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-white/10"
                >
                  Instagram KJWJA
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-xs text-white/60 sm:flex-row">
          <p>
            © 2026 Koperasi Jasa Wisata Jogja Amanah (KJWJA). Seluruh hak cipta dilindungi.
          </p>
          <p>Sekretariat: Panggungharjo, Sewon, Bantul, DIY</p>
        </div>
      </div>
    </footer>
  );
}