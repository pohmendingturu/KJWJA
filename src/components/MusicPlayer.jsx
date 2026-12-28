import React, { useCallback, useEffect, useRef, useState } from "react";
import { EyeOff, Music, Pause, Play, Volume2, VolumeX, X } from "lucide-react";
import { fetchMusicTracks } from "../lib/kjwjaApi";

const HOLD_DELAY_MS = 220;
const EDGE_MARGIN = 12;

function CassetteDisc({ isPlaying }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className="h-10 w-10 kjwja-cassette-spin"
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

export default function MusicPlayer() {
  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [panelOpen, setPanelOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.45);
  const [isMuted, setIsMuted] = useState(false);
  const [notice, setNotice] = useState("");
  const [position, setPosition] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const audioRef = useRef(null);
  const containerRef = useRef(null);
  const holdTimerRef = useRef(null);
  const dragStateRef = useRef({
    active: false,
    moved: false,
    pointerType: null,
    startX: 0,
    startY: 0,
    originLeft: 0,
    originTop: 0,
  });
  const suppressClickRef = useRef(false);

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

  const clampPosition = useCallback((left, top) => {
    const el = containerRef.current;
    const width = el ? el.offsetWidth : 220;
    const height = el ? el.offsetHeight : 56;
    const maxLeft = Math.max(EDGE_MARGIN, window.innerWidth - width - EDGE_MARGIN);
    const maxTop = Math.max(EDGE_MARGIN, window.innerHeight - height - EDGE_MARGIN);

    return {
      left: Math.min(Math.max(EDGE_MARGIN, left), maxLeft),
      top: Math.min(Math.max(EDGE_MARGIN, top), maxTop),
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setPosition((prev) => {
        if (!prev) return prev;
        return clampPosition(prev.left, prev.top);
      });
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [clampPosition]);

  const stopDragging = useCallback(() => {
    if (holdTimerRef.current) {
      clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }

    if (dragStateRef.current.active) {
      if (dragStateRef.current.moved) {
        suppressClickRef.current = true;
        window.setTimeout(() => {
          suppressClickRef.current = false;
        }, 120);
      }
      dragStateRef.current.active = false;
      dragStateRef.current.moved = false;
      dragStateRef.current.pointerType = null;
      setIsDragging(false);
    }
  }, []);

  const startDragSession = useCallback((clientX, clientY, pointerType) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();

    dragStateRef.current = {
      active: true,
      moved: false,
      pointerType,
      startX: clientX,
      startY: clientY,
      originLeft: rect.left,
      originTop: rect.top,
    };
    setPosition({ left: rect.left, top: rect.top });
    setIsDragging(true);
  }, []);

  useEffect(() => {
    const handleMouseMove = (event) => {
      const state = dragStateRef.current;
      if (!state.active || state.pointerType !== "mouse") return;
      event.preventDefault();

      const dx = event.clientX - state.startX;
      const dy = event.clientY - state.startY;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
        state.moved = true;
      }
      setPosition(clampPosition(state.originLeft + dx, state.originTop + dy));
    };

    const handleMouseUp = (event) => {
      if (dragStateRef.current.pointerType === "mouse" && event.button === 2) {
        stopDragging();
      } else if (dragStateRef.current.pointerType === "mouse") {
        stopDragging();
      }
    };

    const handleTouchMove = (event) => {
      const touch = event.touches?.[0];
      if (!touch) return;

      const state = dragStateRef.current;
      if (!state.active) {
        if (holdTimerRef.current) {
          const dx = touch.clientX - state.startX;
          const dy = touch.clientY - state.startY;
          if (Math.abs(dx) > 8 || Math.abs(dy) > 8) {
            clearTimeout(holdTimerRef.current);
            holdTimerRef.current = null;
          }
        }
        return;
      }

      if (state.pointerType !== "touch") return;
      event.preventDefault();

      const dx = touch.clientX - state.startX;
      const dy = touch.clientY - state.startY;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
        state.moved = true;
      }
      setPosition(clampPosition(state.originLeft + dx, state.originTop + dy));
    };

    const handleTouchEnd = () => {
      stopDragging();
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("touchmove", handleTouchMove, { passive: false });
    window.addEventListener("touchend", handleTouchEnd);
    window.addEventListener("touchcancel", handleTouchEnd);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
      window.removeEventListener("touchcancel", handleTouchEnd);
      if (holdTimerRef.current) {
        clearTimeout(holdTimerRef.current);
        holdTimerRef.current = null;
      }
    };
  }, [clampPosition, stopDragging]);

  const handleMouseDown = (event) => {
    if (event.button !== 2) return;
    event.preventDefault();
    startDragSession(event.clientX, event.clientY, "mouse");
  };

  const handleContextMenu = (event) => {
    event.preventDefault();
  };

  const handleTouchStart = (event) => {
    const touch = event.touches?.[0];
    if (!touch) return;

    dragStateRef.current.startX = touch.clientX;
    dragStateRef.current.startY = touch.clientY;

    if (holdTimerRef.current) {
      clearTimeout(holdTimerRef.current);
    }

    const startX = touch.clientX;
    const startY = touch.clientY;
    holdTimerRef.current = window.setTimeout(() => {
      holdTimerRef.current = null;
      startDragSession(startX, startY, "touch");
    }, HOLD_DELAY_MS);
  };

  const togglePlay = () => {
    if (suppressClickRef.current) return;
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

  const handleTogglePanel = () => {
    if (suppressClickRef.current) return;
    setPanelOpen((prev) => !prev);
  };

  const handleHide = () => {
    if (suppressClickRef.current) return;
    setPanelOpen(false);
    setIsHidden(true);
  };

  const handleShow = () => {
    if (suppressClickRef.current) return;
    setIsHidden(false);
  };

  const handleSelectTrack = (index) => {
    const nextTrack = tracks[index];
    if (!nextTrack?.src) return;
    setActiveIndex(index);
    setNotice("");
    setIsPlaying(true);
  };

  const positionStyle = position
    ? { left: `${position.left}px`, top: `${position.top}px` }
    : undefined;

  return (
    <div
      ref={containerRef}
      style={positionStyle}
      onMouseDown={handleMouseDown}
      onContextMenu={handleContextMenu}
      onTouchStart={handleTouchStart}
      className={`fixed z-40 flex select-none flex-col items-start gap-2 ${
        position ? "" : "bottom-4 left-4 sm:bottom-6 sm:left-6"
      } ${isDragging ? "cursor-grabbing opacity-95" : ""}`}
    >
      <audio
        ref={audioRef}
        src={currentTrack?.src || undefined}
        loop
        preload="none"
      />

      {!isHidden && panelOpen && (
        <div
          role="dialog"
          aria-label="Pemutar musik instrumental"
          className="w-[calc(100vw-2rem)] max-w-xs overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-xl transition-transform duration-200"
        >
          <div className="flex items-center justify-between border-b border-neutral-200 bg-[#F8FAFC] px-4 py-3">
            <div>
              <h3 className="text-sm font-extrabold text-[#04202E]">
                Musik Latar
              </h3>
              <p className="text-xs text-[#04202E]/65">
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

      {isHidden ? (
        <button
          type="button"
          onClick={handleShow}
          aria-label="Tampilkan pemutar musik"
          title="Tampilkan musik (Klik kanan tahan / hold utk geser)"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-neutral-200 bg-white text-[#1786B4] shadow-lg transition-transform duration-200 hover:bg-[#F8FAFC] active:scale-95"
        >
          <Music className={`h-5 w-5 ${isPlaying ? "animate-pulse" : ""}`} />
        </button>
      ) : (
        <div
          title="Klik kanan tahan (PC) atau tekan tahan (HP) untuk menggeser"
          className="flex items-center gap-2 rounded-full border border-neutral-200 bg-white p-1.5 shadow-lg"
        >
          <button
            type="button"
            onClick={togglePlay}
            aria-label={
              isPlaying ? "Matikan musik latar" : "Nyalakan musik latar"
            }
            className="group relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-transform duration-200 ease-out active:scale-95"
          >
            <CassetteDisc isPlaying={isPlaying} />
          </button>

          <button
            type="button"
            onClick={handleTogglePanel}
            aria-label="Buka pilihan musik"
            className="min-w-0 pr-1 text-left"
          >
            <span className="block max-w-[140px] truncate text-xs font-extrabold leading-tight text-[#04202E]">
              {currentTrack ? currentTrack.title : "Musik Latar"}
            </span>
            <span className="block text-[11px] font-medium leading-tight text-[#1786B4]">
              {currentTrack
                ? isPlaying
                  ? "Putar • Klik kaset utk berhenti"
                  : "Mati • Klik kaset utk putar"
                : loading
                ? "Memuat..."
                : "Belum ada musik"}
            </span>
          </button>

          <button
            type="button"
            onClick={handleHide}
            aria-label="Sembunyikan pemutar musik"
            title="Sembunyikan"
            className="mr-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#04202E]/60 transition-colors duration-150 hover:bg-neutral-100 hover:text-[#04202E]"
          >
            <EyeOff className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}