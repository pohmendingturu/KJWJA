import React, { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX, X } from "lucide-react";
import { fetchMusicTracks } from "../lib/kjwjaApi";

function CassetteDisc({ isPlaying, sizeClass = "h-8 w-8" }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={`${sizeClass} kjwja-cassette-spin`}
      style={{ animationPlayState: isPlaying ? "running" : "paused" }}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="30" fill="#04202E" />
      <circle
        cx="32"
        cy="32"
        r="26"
        fill="none"
        stroke="#1786B4"
        strokeWidth="1.5"
        strokeOpacity="0.45"
      />
      <circle
        cx="32"
        cy="32"
        r="20"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1"
        strokeOpacity="0.18"
      />
      <circle cx="32" cy="32" r="14" fill="#1786B4" />
      <circle cx="32" cy="32" r="5" fill="#F8FAFC" />
      <rect
        x="30.5"
        y="9"
        width="3"
        height="6"
        rx="1.5"
        fill="#E1F2FA"
        fillOpacity="0.85"
      />
    </svg>
  );
}

export default function MusicPlayer({ compact = false }) {
  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [panelOpen, setPanelOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.45);
  const [isMuted, setIsMuted] = useState(false);
  const [notice, setNotice] = useState("");

  const audioRef = useRef(null);
  const wrapperRef = useRef(null);

  const currentTrack = tracks[activeIndex] || null;

  useEffect(() => {
    let isMounted = true;
    fetchMusicTracks()
      .then((list) => {
        if (!isMounted) return;
        setTracks(Array.isArray(list) ? list : []);
        setLoading(false);
      })
      .catch(() => {
        if (!isMounted) return;
        setTracks([]);
        setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = isMuted ? 0 : volume;
  }, [volume, isMuted]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack?.src) return;

    audio.load();
    if (isPlaying) {
      audio
        .play()
        .then(() => setNotice(""))
        .catch(() => {
          setIsPlaying(false);
          setNotice("Browser menahan pemutaran. Klik Play lagi.");
        });
    }
  }, [activeIndex, currentTrack?.src]);

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      if (audio) audio.pause();
    };
  }, []);

  useEffect(() => {
    if (!panelOpen) return undefined;

    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setPanelOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setPanelOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [panelOpen]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio || !currentTrack?.src) {
      setPanelOpen(true);
      setNotice("");
      return;
    }

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      setNotice("");
      return;
    }

    audio
      .play()
      .then(() => {
        setIsPlaying(true);
        setNotice("");
      })
      .catch(() => {
        setIsPlaying(false);
        setNotice("Gagal memutar audio.");
      });
  };

  const handleSelectTrack = (index) => {
    const nextTrack = tracks[index];
    if (!nextTrack?.src) return;
    setActiveIndex(index);
    setNotice("");
    setIsPlaying(true);
  };

  return (
    <div ref={wrapperRef} className="relative flex select-none items-center">
      <audio
        ref={audioRef}
        src={currentTrack?.src || undefined}
        loop
        preload="none"
      />

      {compact ? (
        <button
          type="button"
          onClick={() => setPanelOpen((prev) => !prev)}
          aria-label="Buka pemutar musik latar"
          title={currentTrack ? currentTrack.title : "Musik Latar"}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-200 bg-white transition-colors duration-150 hover:bg-[#F8FAFC] active:scale-95"
        >
          <CassetteDisc isPlaying={isPlaying} sizeClass="h-7 w-7" />
        </button>
      ) : (
        <div className="flex items-center gap-2 rounded-full border border-neutral-200 bg-[#F8FAFC] py-1 pl-1 pr-3 shadow-xs">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={
              isPlaying ? "Matikan musik latar" : "Nyalakan musik latar"
            }
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform duration-150 ease-out active:scale-95"
          >
            <CassetteDisc isPlaying={isPlaying} sizeClass="h-8 w-8" />
          </button>

          <button
            type="button"
            onClick={() => setPanelOpen((prev) => !prev)}
            aria-label="Buka pilihan musik"
            className="min-w-0 text-left"
          >
            <span className="block max-w-[125px] truncate text-xs font-extrabold leading-tight text-[#04202E]">
              {currentTrack ? currentTrack.title : "Musik Latar"}
            </span>
            <span className="block text-[11px] font-medium leading-tight text-[#1786B4]">
              {currentTrack
                ? isPlaying
                  ? "Putar • Pilih lagu"
                  : "Mati • Klik kaset"
                : loading
                ? "Memuat..."
                : "Belum ada musik"}
            </span>
          </button>
        </div>
      )}

      {panelOpen && (
        <div
          role="dialog"
          aria-label="Pemutar musik instrumental"
          className="absolute right-0 top-full z-50 mt-2 w-[calc(100vw-2rem)] max-w-xs overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-xl"
        >
          <div className="flex items-center justify-between border-b border-neutral-200 bg-[#F8FAFC] px-4 py-3">
            <div className="min-w-0">
              <h3 className="text-sm font-extrabold text-[#04202E]">
                Musik Latar
              </h3>
              <p className="truncate text-xs text-[#04202E]/65">
                {currentTrack
                  ? isPlaying
                    ? `Memutar: ${currentTrack.title}`
                    : "Musik berhenti"
                  : loading
                  ? "Memuat daftar musik..."
                  : "Belum ada musik"}
              </p>
            </div>
            <button
              type="button"
              aria-label="Tutup panel musik"
              onClick={() => setPanelOpen(false)}
              className="rounded-lg p-1.5 text-[#04202E]/65 hover:bg-neutral-200/60 hover:text-[#04202E]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="max-h-60 space-y-1.5 overflow-y-auto p-3">
            {loading ? (
              <p className="px-2 py-4 text-center text-xs text-[#04202E]/65">
                Memuat daftar musik...
              </p>
            ) : tracks.length === 0 ? (
              <p className="px-2 py-4 text-center text-xs text-[#04202E]/65">
                Belum ada musik tersedia.
              </p>
            ) : (
              tracks.map((track, index) => {
                const active = index === activeIndex;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => handleSelectTrack(index)}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors duration-150 ${
                      active
                        ? "bg-[#E1F2FA] text-[#04202E]"
                        : "bg-transparent text-[#04202E]/80 hover:bg-[#F8FAFC]"
                    }`}
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-xs font-bold">
                        {track.title}
                      </span>
                      {track.subtitle && (
                        <span className="block truncate text-[11px] text-[#04202E]/65">
                          {track.subtitle}
                        </span>
                      )}
                    </span>
                    <span className="ml-2 shrink-0 text-[11px] font-bold text-[#1786B4]">
                      {active && isPlaying ? "Aktif" : "Pilih"}
                    </span>
                  </button>
                );
              })
            )}
          </div>

          {notice && (
            <p className="mx-3 mb-2 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800">
              {notice}
            </p>
          )}

          <div className="flex items-center gap-2 border-t border-neutral-100 px-4 py-3">
            <button
              type="button"
              onClick={togglePlay}
              disabled={!currentTrack}
              aria-label={isPlaying ? "Matikan musik" : "Nyalakan musik"}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1786B4] text-white transition-colors duration-150 hover:bg-[#0F5E83] disabled:opacity-50"
            >
              {isPlaying ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4 pl-0.5" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsMuted((prev) => !prev)}
              aria-label={isMuted ? "Aktifkan suara" : "Bisukan suara"}
              className="rounded-lg p-1.5 text-[#04202E]/70 hover:bg-neutral-100"
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="h-4 w-4" />
              ) : (
                <Volume2 className="h-4 w-4" />
              )}
            </button>

            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={isMuted ? 0 : volume}
              onChange={(e) => {
                const next = Number(e.target.value);
                setVolume(next);
                if (next > 0 && isMuted) setIsMuted(false);
              }}
              aria-label="Volume musik"
              className="h-1.5 w-full cursor-pointer accent-[#1786B4]"
            />
          </div>
        </div>
      )}
    </div>
  );
}