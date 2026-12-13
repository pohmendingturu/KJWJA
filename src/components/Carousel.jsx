import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import "./Carousel.css";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const DEFAULT_ITEMS = [
  {
    title: "Dokumentasi Layanan",
    description: "Pendampingan administrasi kendaraan bermotor.",
  },
  {
    title: "Sorotan Produk",
    description: "Produk unggulan unit usaha KJWJA Koperasi Indonesia.",
  },
];

const THEMES = {
  dark: {
    "--carousel-ink": "#ffffff",
    "--carousel-muted": "rgba(255, 255, 255, 0.72)",
    "--carousel-soft": "rgba(255, 255, 255, 0.42)",
    "--carousel-faint": "rgba(255, 255, 255, 0.22)",
    "--carousel-badge": "rgba(255, 255, 255, 0.12)",
    "--carousel-tile": "#18181b",
    "--carousel-tile-edge": "rgba(255, 255, 255, 0.12)",
    "--carousel-tile-highlight": "rgba(255, 255, 255, 0.08)",
    "--carousel-tile-shadow": "0 12px 32px rgba(0, 0, 0, 0.35)",
    "--carousel-frame": "rgba(24, 24, 27, 0.72)",
    "--carousel-frame-edge": "rgba(255, 255, 255, 0.14)",
    "--carousel-frame-highlight": "rgba(255, 255, 255, 0.08)",
    "--carousel-frame-shadow": "0 18px 44px rgba(0, 0, 0, 0.4)",
    "--carousel-hover": "brightness(1.06)",
    "--carousel-press": "brightness(0.95)",
  },
  light: {
    "--carousel-ink": "#04202E",
    "--carousel-muted": "rgba(4, 32, 46, 0.7)",
    "--carousel-soft": "rgba(4, 32, 46, 0.45)",
    "--carousel-faint": "rgba(4, 32, 46, 0.22)",
    "--carousel-badge": "rgba(23, 134, 180, 0.12)",
    "--carousel-tile": "#ffffff",
    "--carousel-tile-edge": "rgba(4, 32, 46, 0.12)",
    "--carousel-tile-highlight": "rgba(255, 255, 255, 0.9)",
    "--carousel-tile-shadow": "0 8px 24px rgba(4, 32, 46, 0.12)",
    "--carousel-frame": "rgba(248, 250, 252, 0.85)",
    "--carousel-frame-edge": "rgba(4, 32, 46, 0.1)",
    "--carousel-frame-highlight": "rgba(255, 255, 255, 0.95)",
    "--carousel-frame-shadow": "0 12px 32px rgba(4, 32, 46, 0.1)",
    "--carousel-hover": "brightness(0.98)",
    "--carousel-press": "brightness(0.94)",
  },
};

const EFFECTS = new Set(["tilt", "slide", "scale", "fade"]);
const STIFFNESS = 150;
const DAMPING = 24;

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function wrap(i, n) {
  return ((i % n) + n) % n;
}

function nearest(pos, target, n) {
  const half = n / 2;
  let d = (((target - pos) % n) + n) % n;
  if (d > half) d -= n;
  return pos + d;
}

function smootherstep(t) {
  const x = clamp(t, 0, 1);
  return x * x * x * (x * (x * 6 - 15) + 10);
}

function edgeMask(t) {
  const s = smootherstep(t);
  return 1 - Math.pow(1 - s, 2.2);
}

function band(v, start, end) {
  return clamp((v - start) / (end - start), 0, 1);
}

function pose(offset, effect, stride, width, round) {
  const abs = Math.abs(offset);
  const ease = smootherstep(Math.min(abs, 1));

  if (effect === "fade") {
    const visible = abs < 1;
    const opacity = visible ? 1 - ease : 0;
    const shift = offset * 18;
    const scale = 1 - 0.03 * ease;
    return {
      transform: `translate3d(${shift.toFixed(2)}px, 0, 0) scale(${scale.toFixed(4)})`,
      opacity: opacity.toFixed(4),
      zIndex: abs < 0.5 ? 2 : 1,
      pointerEvents: abs < 0.35 ? "auto" : "none",
      shade: 0,
      focus: 1 - ease,
    };
  }

  if (effect === "scale") {
    const x = offset * stride;
    const scale = 1 - 0.14 * ease;
    const opacity = abs > 1.35 ? clamp(1 - (abs - 1.35) * 2, 0, 1) : 1;
    return {
      transform: `translate3d(${x.toFixed(2)}px, 0, 0) scale(${scale.toFixed(4)})`,
      opacity: opacity.toFixed(4),
      zIndex: Math.round(20 - abs * 5),
      pointerEvents: abs < 0.6 ? "auto" : "none",
      shade: 0.16 * ease,
      focus: 1 - ease,
    };
  }

  if (effect === "tilt") {
    const x = offset * stride;
    const rotY = clamp(-offset * 22, -28, 28);
    const scale = 1 - 0.08 * ease;
    const opacity = abs > 1.4 ? clamp(1 - (abs - 1.4) * 2.2, 0, 1) : 1;
    return {
      transform: `perspective(900px) translate3d(${x.toFixed(2)}px, 0, 0) rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(4)})`,
      opacity: opacity.toFixed(4),
      zIndex: Math.round(20 - abs * 5),
      pointerEvents: abs < 0.6 ? "auto" : "none",
      shade: round ? 0 : 0.18 * ease,
      focus: 1 - ease,
    };
  }

  const x = offset * stride;
  const opacity = abs > 1.5 ? clamp(1 - (abs - 1.5) * 2, 0, 1) : 1;
  return {
    transform: `translate3d(${x.toFixed(2)}px, 0, 0)`,
    opacity: opacity.toFixed(4),
    zIndex: Math.round(20 - abs * 5),
    pointerEvents: abs < 0.6 ? "auto" : "none",
    shade: 0,
    focus: 1 - ease,
  };
}

function keyOf(item, index) {
  if (item && typeof item === "object" && !React.isValidElement(item)) {
    if (item.id != null) return String(item.id);
    if (item.title) return `${item.title}-${index}`;
  }
  return `slide-${index}`;
}

function Chevron({ dir }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {dir < 0 ? (
        <polyline points="15 18 9 12 15 6" />
      ) : (
        <polyline points="9 18 15 12 9 6" />
      )}
    </svg>
  );
}

function Card({ item, round }) {
  if (React.isValidElement(item)) {
    return (
      <div className={`carousel-card is-custom${round ? " is-round" : ""}`}>
        {item}
      </div>
    );
  }

  if (typeof item === "string") {
    return (
      <div className={`carousel-card${round ? " is-round" : ""}`}>
        <div className="carousel-text">
          <div className="carousel-title">{item}</div>
        </div>
        <div className="carousel-card-rim" />
      </div>
    );
  }

  const hasImage = Boolean(item?.image);

  return (
    <div
      className={`carousel-card${hasImage ? " has-image" : ""}${round ? " is-round" : ""}`}
    >
      {hasImage && (
        <>
          <img
            src={item.image}
            alt={item.title || ""}
            draggable={false}
            className="carousel-image"
          />
          <div className="carousel-scrim" />
        </>
      )}

      {item?.icon && <div className="carousel-icon">{item.icon}</div>}

      <div className="carousel-text">
        {item?.title && <div className="carousel-title">{item.title}</div>}
        {item?.description && (
          <p className="carousel-description">{item.description}</p>
        )}
      </div>

      <div className="carousel-card-rim" />
    </div>
  );
}

export default function Carousel({
  items = DEFAULT_ITEMS,
  baseWidth = 300,
  aspectRatio = 1.25,
  peek = 0,
  gap = 16,
  radius = 12,
  frame = true,
  bleed = true,
  effect = "tilt",
  indicator = "dots",
  arrows = false,
  autoplay = false,
  autoplayDelay = 3000,
  pauseOnHover = false,
  loop = false,
  draggable = true,
  round = false,
  initialIndex = 0,
  activeIndex,
  theme = "dark",
  onChange,
  className = "",
  style,
}) {
  const safeItems = Array.isArray(items) && items.length > 0 ? items : DEFAULT_ITEMS;
  const count = safeItems.length;
  const mode = EFFECTS.has(effect) ? effect : "tilt";

  const isControlled = typeof activeIndex === "number";
  const [internalIndex, setInternalIndex] = useState(() =>
    clamp(initialIndex, 0, count - 1)
  );
  const currentIndex = isControlled
    ? clamp(activeIndex, 0, count - 1)
    : clamp(internalIndex, 0, count - 1);

  const containerRef = useRef(null);
  const viewportRef = useRef(null);
  const slideRefs = useRef([]);
  const shadeRefs = useRef([]);
  const barFillRefs = useRef([]);

  const [measuredWidth, setMeasuredWidth] = useState(
    typeof baseWidth === "number" ? baseWidth : 360
  );
  const [autoHeight, setAutoHeight] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  const posRef = useRef(currentIndex);
  const targetRef = useRef(currentIndex);
  const velRef = useRef(0);
  const rafRef = useRef(null);
  const lastTimeRef = useRef(null);
  const dragRef = useRef({
    active: false,
    pointerId: null,
    startX: 0,
    startPos: 0,
    lastX: 0,
    lastT: 0,
    velocity: 0,
    moved: false,
  });
  const autoplayStartRef = useRef(performance.now());
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return undefined;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useIsomorphicLayoutEffect(() => {
    const el = viewportRef.current;
    if (!el) return undefined;

    const updateSize = () => {
      const w = el.clientWidth;
      if (w > 0) setMeasuredWidth(w);
    };
    updateSize();

    if (typeof ResizeObserver === "undefined") return undefined;
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, [baseWidth]);

  useIsomorphicLayoutEffect(() => {
    if (aspectRatio !== "auto") {
      setAutoHeight(null);
      return undefined;
    }
    const activeSlide = slideRefs.current[currentIndex];
    if (!activeSlide) return undefined;

    const measure = () => {
      const h = activeSlide.scrollHeight || activeSlide.offsetHeight;
      if (h > 0) setAutoHeight(h);
    };
    measure();

    if (typeof ResizeObserver === "undefined") return undefined;
    const ro = new ResizeObserver(measure);
    ro.observe(activeSlide);
    return () => ro.disconnect();
  }, [aspectRatio, currentIndex, measuredWidth, safeItems]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        setIsInView(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const pad = frame ? 0 : bleed ? 48 : 0;
  const innerWidth = Math.max(120, measuredWidth - pad * 2);
  const cardWidth = round
    ? innerWidth
    : Math.max(80, innerWidth - peek * 2);
  const cardHeight = round
    ? cardWidth
    : aspectRatio === "auto"
      ? autoHeight || 320
      : Math.max(80, cardWidth / (Number(aspectRatio) || 1.25));
  const stride = mode === "fade" ? cardWidth : cardWidth + gap;

  const renderAt = useCallback(
    (pos) => {
      for (let i = 0; i < count; i += 1) {
        const slideEl = slideRefs.current[i];
        if (!slideEl) continue;

        let offset = i - pos;
        if (loop && count > 1) {
          offset = ((((offset + count / 2) % count) + count) % count) - count / 2;
        }

        const p = pose(offset, mode, stride, cardWidth, round);
        slideEl.style.transform = p.transform;
        slideEl.style.opacity = p.opacity;
        slideEl.style.zIndex = String(p.zIndex);
        slideEl.style.pointerEvents = p.pointerEvents;
        slideEl.style.setProperty("--carousel-focus", String(p.focus));

        const shadeEl = shadeRefs.current[i];
        if (shadeEl) {
          shadeEl.style.opacity = String(p.shade);
        }
      }
    },
    [count, loop, mode, stride, cardWidth, round]
  );

  const startLoop = useCallback(() => {
    if (rafRef.current != null) return;
    lastTimeRef.current = performance.now();

    const tick = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTimeRef.current) / 1000));
      lastTimeRef.current = now;

      if (!dragRef.current.active) {
        if (reducedMotion) {
          posRef.current = targetRef.current;
          velRef.current = 0;
        } else {
          const disp = targetRef.current - posRef.current;
          const acc = disp * STIFFNESS - velRef.current * DAMPING;
          velRef.current += acc * dt;
          posRef.current += velRef.current * dt;

          if (Math.abs(disp) < 0.0008 && Math.abs(velRef.current) < 0.002) {
            posRef.current = targetRef.current;
            velRef.current = 0;
          }
        }
      }

      renderAt(posRef.current);

      const settled =
        !dragRef.current.active &&
        Math.abs(targetRef.current - posRef.current) < 0.0008 &&
        Math.abs(velRef.current) < 0.002;

      if (settled) {
        rafRef.current = null;
      } else {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [reducedMotion, renderAt]);

  useIsomorphicLayoutEffect(() => {
    renderAt(posRef.current);
  }, [renderAt]);

  useEffect(() => {
    const nextTarget = loop
      ? nearest(posRef.current, currentIndex, count)
      : currentIndex;
    if (Math.abs(nextTarget - targetRef.current) > 0.0001) {
      targetRef.current = nextTarget;
      autoplayStartRef.current = performance.now();
      startLoop();
    }
  }, [currentIndex, loop, count, startLoop]);

  useEffect(() => {
    return () => {
      if (rafRef.current != null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, []);

  const goTo = useCallback(
    (nextRaw) => {
      if (count <= 0) return;
      const nextIdx = loop
        ? wrap(nextRaw, count)
        : clamp(nextRaw, 0, count - 1);

      const nextTarget = loop
        ? nearest(posRef.current, nextIdx, count)
        : nextIdx;
      targetRef.current = nextTarget;
      autoplayStartRef.current = performance.now();
      startLoop();

      if (!isControlled) {
        setInternalIndex(nextIdx);
      }
      if (nextIdx !== currentIndex) {
        onChangeRef.current?.(nextIdx);
      }
    },
    [count, loop, isControlled, currentIndex, startLoop]
  );

  useEffect(() => {
    if (!autoplay || count <= 1 || isDragging || !isInView) return undefined;
    if (pauseOnHover && isHovered) return undefined;

    autoplayStartRef.current = performance.now();
    let barRaf = null;

    if (indicator === "bars") {
      const updateBars = (now) => {
        const elapsed = now - autoplayStartRef.current;
        const progress = clamp(elapsed / autoplayDelay, 0, 1);
        for (let i = 0; i < count; i += 1) {
          const fill = barFillRefs.current[i];
          if (!fill) continue;
          const scaleX = i === currentIndex ? progress : i < currentIndex ? 1 : 0;
          fill.style.transform = `scaleX(${scaleX})`;
        }
        barRaf = requestAnimationFrame(updateBars);
      };
      barRaf = requestAnimationFrame(updateBars);
    }

    const timer = window.setInterval(() => {
      if (!loop && currentIndex >= count - 1) {
        goTo(0);
      } else {
        goTo(currentIndex + 1);
      }
    }, autoplayDelay);

    return () => {
      window.clearInterval(timer);
      if (barRaf != null) cancelAnimationFrame(barRaf);
    };
  }, [
    autoplay,
    autoplayDelay,
    count,
    currentIndex,
    goTo,
    indicator,
    isDragging,
    isHovered,
    isInView,
    loop,
    pauseOnHover,
  ]);

  const handlePointerDown = (e) => {
    if (!draggable || count <= 1) return;
    if (e.button !== undefined && e.button !== 0) return;
    if (e.target.closest("button, a, input, select, textarea")) return;

    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startPos: posRef.current,
      lastX: e.clientX,
      lastT: performance.now(),
      velocity: 0,
      moved: false,
    };
    velRef.current = 0;
    setIsDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
    startLoop();
  };

  const handlePointerMove = (e) => {
    const d = dragRef.current;
    if (!d.active || d.pointerId !== e.pointerId) return;

    const dx = e.clientX - d.startX;
    if (Math.abs(dx) > 4) d.moved = true;

    const now = performance.now();
    const dt = Math.max(1, now - d.lastT);
    d.velocity = ((e.clientX - d.lastX) / dt) * 1000;
    d.lastX = e.clientX;
    d.lastT = now;

    let rawPos = d.startPos - dx / Math.max(1, stride);
    if (!loop) {
      if (rawPos < 0) rawPos *= 0.35;
      if (rawPos > count - 1) {
        rawPos = count - 1 + (rawPos - (count - 1)) * 0.35;
      }
    }
    posRef.current = rawPos;
    targetRef.current = rawPos;
  };

  const endDrag = (e) => {
    const d = dragRef.current;
    if (!d.active || d.pointerId !== e.pointerId) return;

    d.active = false;
    setIsDragging(false);

    const projected =
      posRef.current - (d.velocity * 0.14) / Math.max(1, stride);
    const snapped = Math.round(projected);
    velRef.current = -d.velocity / Math.max(1, stride);
    goTo(snapped);
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(currentIndex - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(currentIndex + 1);
    }
  };

  const themeVars = THEMES[theme] || THEMES.dark;
  const scaleFactor = clamp(cardWidth / 300, 0.78, 1.15);
  const clipFlush = !frame && !bleed;

  const maskValue = useMemo(() => {
    if (frame || !bleed || pad <= 0) return undefined;
    const stop = Math.min(20, Math.round((pad / Math.max(1, measuredWidth)) * 100));
    const mid = Math.round(stop * 0.5);
    const a1 = edgeMask(0.35).toFixed(2);
    const a2 = edgeMask(0.75).toFixed(2);
    return `linear-gradient(to right, transparent 0%, rgba(0,0,0,${a1}) ${mid}%, rgba(0,0,0,${a2}) ${stop}%, #000 ${stop + 4}%, #000 ${100 - stop - 4}%, rgba(0,0,0,${a2}) ${100 - stop}%, rgba(0,0,0,${a1}) ${100 - mid}%, transparent 100%)`;
  }, [frame, bleed, pad, measuredWidth]);

  const containerStyle = {
    width: typeof baseWidth === "number" ? `${baseWidth}px` : baseWidth,
    "--carousel-radius": round ? "50%" : `${radius}px`,
    "--carousel-scale": String(scaleFactor),
    ...themeVars,
    ...style,
  };

  const viewportStyle = {
    height: `${cardHeight}px`,
    marginInline: pad > 0 ? `-${pad}px` : undefined,
    overflow: clipFlush ? "clip" : undefined,
    borderRadius: clipFlush ? (round ? "50%" : `${radius}px`) : undefined,
    maskImage: maskValue,
    WebkitMaskImage: maskValue,
  };

  const slideLeft = pad + (innerWidth - cardWidth) / 2;

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Sorotan konten"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`carousel-container${frame ? " has-frame" : ""}${round ? " is-round" : ""}${className ? ` ${className}` : ""}`}
      style={containerStyle}
    >
      <div className="carousel-stage">
        <div
          ref={viewportRef}
          data-draggable={draggable && count > 1 ? "true" : "false"}
          data-dragging={isDragging ? "true" : "false"}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          className="carousel-viewport"
          style={viewportStyle}
        >
          {safeItems.map((item, idx) => {
            const isCurrent = idx === currentIndex;
            return (
              <div
                key={keyOf(item, idx)}
                ref={(el) => {
                  slideRefs.current[idx] = el;
                }}
                data-current={isCurrent ? "true" : undefined}
                onClick={() => {
                  if (!dragRef.current.moved && !isCurrent) {
                    goTo(idx);
                  }
                }}
                className="carousel-slide"
                style={{
                  left: `${slideLeft}px`,
                  width: `${cardWidth}px`,
                  height: aspectRatio === "auto" ? "auto" : `${cardHeight}px`,
                }}
              >
                <Card item={item} round={round} />
                <div
                  ref={(el) => {
                    shadeRefs.current[idx] = el;
                  }}
                  className="carousel-shade"
                />
              </div>
            );
          })}
        </div>

        {frame && <div className="carousel-frame-rim" />}
      </div>

      {(arrows || indicator !== "none") && count > 1 && (
        <div className="carousel-controls">
          {arrows && (
            <button
              type="button"
              aria-label="Slide sebelumnya"
              onClick={() => goTo(currentIndex - 1)}
              disabled={!loop && currentIndex === 0}
              className="carousel-arrow"
            >
              <Chevron dir={-1} />
            </button>
          )}

          {indicator === "dots" && (
            <div className="carousel-dots" role="tablist">
              {safeItems.map((item, idx) => (
                <button
                  key={keyOf(item, idx)}
                  type="button"
                  role="tab"
                  aria-selected={idx === currentIndex}
                  aria-label={`Slide ${idx + 1}`}
                  onClick={() => goTo(idx)}
                  className={`carousel-dot${idx === currentIndex ? " is-active" : ""}`}
                >
                  <span className="carousel-dot-mark" />
                </button>
              ))}
            </div>
          )}

          {indicator === "bars" && (
            <div className="carousel-bars" role="tablist">
              {safeItems.map((item, idx) => (
                <button
                  key={keyOf(item, idx)}
                  type="button"
                  role="tab"
                  aria-selected={idx === currentIndex}
                  aria-label={`Slide ${idx + 1}`}
                  onClick={() => goTo(idx)}
                  className="carousel-bar"
                >
                  <span className="carousel-bar-track">
                    <span
                      ref={(el) => {
                        barFillRefs.current[idx] = el;
                      }}
                      className="carousel-bar-fill"
                      style={{
                        transform: `scaleX(${idx <= currentIndex ? 1 : 0})`,
                      }}
                    />
                  </span>
                </button>
              ))}
            </div>
          )}

          {indicator === "counter" && (
            <div className="carousel-counter">
              <span className="carousel-counter-current">{currentIndex + 1}</span>
              <span>/</span>
              <span>{count}</span>
            </div>
          )}

          {arrows && (
            <button
              type="button"
              aria-label="Slide berikutnya"
              onClick={() => goTo(currentIndex + 1)}
              disabled={!loop && currentIndex >= count - 1}
              className="carousel-arrow"
            >
              <Chevron dir={1} />
            </button>
          )}
        </div>
      )}
    </div>
  );
}