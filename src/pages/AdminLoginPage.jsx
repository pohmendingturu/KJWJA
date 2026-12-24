import React, { useState } from "react";
import { ArrowLeft, Eye, EyeOff, Lock, ShieldCheck } from "lucide-react";
import Dither from "../components/Dither";
import ShinyText from "../components/ShinyText";

export default function AdminLoginPage({ onBackToPublic }) {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    setErrorMessage("");

    const trimmedId = identifier.trim();
    if (!trimmedId || !password) {
      setErrorMessage("Email/username dan kata sandi wajib diisi.");
      return;
    }

    setIsSubmitting(true);

    // Sengaja tidak menyimpan atau memeriksa password di sisi frontend.
    // Sambungkan ke endpoint backend POST /api/admin/login saat backend siap.
    window.setTimeout(() => {
      setIsSubmitting(false);
      setErrorMessage(
        "Antarmuka login sudah siap, tetapi autentikasi backend belum terhubung."
      );
    }, 450);
  };

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-white px-4 py-10 text-[#04202E]">
      {/* Latar Belakang Interaktif Dither (React Bits) */}
      <div className="pointer-events-auto absolute inset-0 z-0">
        <Dither
          waveColor="#06b6d4"
          backgroundColor="#ffffff"
          ditherMode="bayer"
          colorNum={6}
          pixelSize={2}
          waveSpeed={0.05}
          waveFrequency={3}
          waveAmplitude={0.3}
          mouseEffect="erase"
          mouseRadius={0.3}
        />
      </div>

      {/* Kartu Login Admin */}
      <div className="relative z-10 w-full max-w-md rounded-2xl border border-neutral-200/80 bg-white/95 p-6 shadow-xl backdrop-blur-sm sm:p-8">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="logo-sheen shrink-0">
              <img
                src="/logo.svg"
                alt="Logo KJWJA Koperasi Indonesia"
                className="h-11 w-auto object-contain"
              />
            </span>
            <div className="flex flex-col justify-center gap-0.5">
              <h1 className="leading-none">
                <ShinyText
                  text="Admin KJWJA"
                  color="#04202E"
                  shineColor="#4FB3DA"
                  speed={2.2}
                  delay={1.2}
                  shineWidth={45}
                  softness={0.85}
                  direction="right"
                  trigger="loop"
                  className="text-lg font-extrabold leading-tight tracking-tight"
                />
              </h1>
              <p className="leading-none">
                <ShinyText
                  text="Portal Pengelolaan Internal"
                  color="#4A2C24"
                  shineColor="#1786B4"
                  speed={2.2}
                  delay={1.2}
                  shineWidth={45}
                  softness={0.85}
                  direction="right"
                  trigger="loop"
                  className="text-xs font-medium leading-tight"
                />
              </p>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E1F2FA] text-[#1786B4]"
          >
            <ShieldCheck className="h-5 w-5" />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-7 space-y-4" noValidate>
          <div>
            <label
              htmlFor="admin-identifier"
              className="block text-xs font-bold text-[#04202E]"
            >
              Email atau Username Admin
            </label>
            <input
              id="admin-identifier"
              name="identifier"
              type="text"
              autoComplete="username"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="admin@kjwja.id"
              className="mt-1.5 w-full rounded-xl border border-neutral-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#04202E] outline-none transition-colors duration-150 focus:border-[#1786B4] focus:bg-white focus:ring-2 focus:ring-[#1786B4]/20"
              required
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-bold text-[#04202E]"
            >
              Kata Sandi
            </label>
            <div className="relative mt-1.5">
              <input
                id="admin-password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan kata sandi"
                className="w-full rounded-xl border border-neutral-300 bg-[#F8FAFC] py-2.5 pl-3.5 pr-11 text-sm text-[#04202E] outline-none transition-colors duration-150 focus:border-[#1786B4] focus:bg-white focus:ring-2 focus:ring-[#1786B4]/20"
                required
              />
              <button
                type="button"
                aria-label={
                  showPassword ? "Sembunyikan kata sandi" : "Lihat kata sandi"
                }
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute inset-y-0 right-0 flex w-10 items-center justify-center text-[#04202E]/60 transition-colors duration-150 hover:text-[#1786B4]"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {errorMessage && (
            <div
              role="alert"
              className="rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs font-medium leading-relaxed text-amber-900"
            >
              {errorMessage}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1786B4] px-4 py-2.5 text-sm font-bold text-white transition-colors duration-150 hover:bg-[#0F5E83] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Lock className="h-4 w-4" />
            {isSubmitting ? "Memeriksa..." : "Masuk ke Dashboard Admin"}
          </button>
        </form>

        <div className="mt-6 border-t border-neutral-200 pt-4 text-center">
          <button
            type="button"
            onClick={onBackToPublic}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F5E83] transition-colors duration-150 hover:text-[#1786B4]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali ke Beranda Publik
          </button>
        </div>
      </div>

      <p className="relative z-10 mt-6 max-w-md text-center text-xs font-medium text-[#04202E]/75">
        Akses khusus pengelola resmi Koperasi Jasa Wisata Jogja Amanah (KJWJA).
      </p>
    </main>
  );
}