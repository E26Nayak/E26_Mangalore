import React, { useRef, useState, useLayoutEffect, useEffect } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { ArrowDown, Pause, Play, Volume2, VolumeX } from 'lucide-react';

interface HeroExpandingReelProps {
  onFullscreenChange: (isFullscreen: boolean) => void;
}

interface BoxRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export const HeroExpandingReel: React.FC<HeroExpandingReelProps> = ({
  onFullscreenChange,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const slotRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [slotRect, setSlotRect] = useState<BoxRect>({
    left: 240,
    top: 260,
    width: 345,
    height: 205,
  });
  const [viewport, setViewport] = useState({ width: 1280, height: 800 });

  const [isMini, setIsMini] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [videoProgress, setVideoProgress] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Measure the exact slot position inside the Hero layout so the box zooms from that exact spot
  useLayoutEffect(() => {
    const measure = () => {
      if (!slotRef.current || !stickyRef.current) return;
      const stickyBounds = stickyRef.current.getBoundingClientRect();
      const slotBounds = slotRef.current.getBoundingClientRect();

      setViewport({
        width: stickyBounds.width || window.innerWidth,
        height: stickyBounds.height || window.innerHeight,
      });

      setSlotRect({
        left: slotBounds.left - stickyBounds.left,
        top: slotBounds.top - stickyBounds.top,
        width: slotBounds.width,
        height: slotBounds.height,
      });
    };

    measure();
    const rafId = window.requestAnimationFrame(measure);
    document.fonts?.ready?.then(measure);

    const ro = new ResizeObserver(measure);
    if (stickyRef.current) ro.observe(stickyRef.current);
    if (slotRef.current) ro.observe(slotRef.current);
    window.addEventListener('resize', measure);
    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  // Sync play/pause and mute state directly with the HTML5 <video> element
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = isMuted;
  }, [isMuted]);

  const togglePlayPause = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setIsPaused(false);
    } else {
      vid.pause();
      setIsPaused(true);
    }
  };

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setIsMini(latest < 0.14);
    const fullscreenActive = latest >= 0.16 && latest <= 0.94;
    onFullscreenChange(fullscreenActive);
  });

  // Transform small box -> full viewport (0 -> 0.36 scroll range)
  const boxLeft = useTransform(scrollYProgress, [0, 0.36], [slotRect.left, 0]);
  const boxTop = useTransform(scrollYProgress, [0, 0.36], [slotRect.top, 0]);
  const boxWidth = useTransform(scrollYProgress, [0, 0.36], [slotRect.width, viewport.width]);
  const boxHeight = useTransform(scrollYProgress, [0, 0.36], [slotRect.height, viewport.height]);
  const boxRadius = useTransform(scrollYProgress, [0, 0.36], [18, 0]);

  // Kinetic parting animation on Hero words as the video expands
  const heroTextOpacity = useTransform(scrollYProgress, [0, 0.22], [1, 0]);
  const heroTextScale = useTransform(scrollYProgress, [0, 0.26], [1, 0.94]);
  const codeWordX = useTransform(scrollYProgress, [0, 0.26], [0, -70]);
  const scaleWordX = useTransform(scrollYProgress, [0, 0.26], [0, 80]);
  const shipWordY = useTransform(scrollYProgress, [0, 0.26], [0, 50]);

  const fullHudOpacity = useTransform(scrollYProgress, [0.3, 0.44], [0, 1]);

  const scrollToFullscreen = () => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const absTop = window.scrollY + rect.top;
    const scrollable = containerRef.current.offsetHeight - window.innerHeight;
    window.scrollTo({
      top: absTop + scrollable * 0.48,
      behavior: 'smooth',
    });
  };

  const scrollPastHero = () => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const absTop = window.scrollY + rect.top;
    window.scrollTo({
      top: absTop + containerRef.current.offsetHeight,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative h-[260vh] bg-white"
    >
      <div
        ref={stickyRef}
        className="sticky top-0 h-screen w-full overflow-hidden bg-white bg-arch-grid"
      >
        {/* LAYER 1: Hero Editorial Typography + Slot Placeholder */}
        <motion.div
          style={{ opacity: heroTextOpacity, scale: heroTextScale }}
          className="relative z-10 flex h-full w-full flex-col justify-between pt-20"
        >
          {/* Top micro status */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 pt-2 sm:px-8 lg:px-12"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/90 px-3 py-1 font-mono text-[11px] text-zinc-600 shadow-sm">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
              MANGALURU · BANGALORE · DUBAI
            </div>
            <span className="hidden font-mono text-[11px] uppercase tracking-widest text-zinc-400 sm:inline">
              E26 Engineering &amp; AI Studio
            </span>
          </motion.div>

          {/* Center Staggered Headline + Video Slot */}
          <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-center px-5 sm:px-8">
            {/* Row 1: Code */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              style={{ x: codeWordX }}
              className="flex w-full items-start justify-center md:justify-start md:pl-16 lg:pl-24"
            >
              <div className="inline-flex items-start">
                <span className="font-heading text-[clamp(2.9rem,9.5vw,7.5rem)] font-medium leading-[0.9] tracking-[-0.04em] text-zinc-950">
                  Code
                </span>
                <span className="ml-2 mt-2 h-3.5 w-3.5 rounded-[4px] bg-green-500 sm:h-4 sm:w-4" />
              </div>
            </motion.div>

            {/* Row 2: [Video Box Slot] + Scale (no initial y transform so slotRef never shifts low) */}
            <div className="my-4 flex w-full flex-col-reverse items-center justify-center gap-4 md:my-5 md:flex-row md:gap-8 lg:gap-10">
              {/* Exact placeholder slot that the expanding video box starts from */}
              <div
                ref={slotRef}
                className="h-[150px] w-[250px] shrink-0 rounded-2xl sm:h-[175px] sm:w-[300px] md:h-[195px] md:w-[335px]"
                aria-hidden="true"
              />

              <motion.div
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
                style={{ x: scaleWordX }}
                className="inline-flex items-start"
              >
                <span className="font-heading text-[clamp(2.9rem,9.5vw,7.5rem)] font-medium leading-[0.9] tracking-[-0.04em] text-zinc-950">
                  Scale
                </span>
                <span className="ml-2 mt-2 h-3.5 w-3.5 rounded-[4px] bg-sky-500 sm:h-4 sm:w-4" />
              </motion.div>
            </div>

            {/* Row 3: Ship */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18, ease: 'easeOut' }}
              style={{ y: shipWordY }}
              className="flex w-full items-start justify-center md:justify-start md:pl-36 lg:pl-52"
            >
              <div className="inline-flex items-start">
                <span className="font-heading text-[clamp(2.9rem,9.5vw,7.5rem)] font-medium leading-[0.9] tracking-[-0.04em] text-zinc-950">
                  Ship
                </span>
                <span className="ml-2 mt-2 h-3.5 w-3.5 rounded-[4px] bg-amber-400 sm:h-4 sm:w-4" />
              </div>
            </motion.div>
          </div>

          {/* Bottom Manifesto + Keep Scrolling + 4-Color Bar */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.25 }}
            className="w-full"
          >
            <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-5 pb-5 sm:flex-row sm:items-end sm:px-8 lg:px-12">
              <div className="max-w-sm">
                <h1 className="mb-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-green-700">
                  E26 Media — Web, Software &amp; AI Engineering
                </h1>
                <p className="text-xs leading-relaxed text-zinc-600 sm:text-sm">
                  Software that scales. Interfaces that convert. An engineering &amp; growth team built for real business ROI.
                </p>
              </div>

              <button
                type="button"
                onClick={scrollToFullscreen}
                className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold text-zinc-800 shadow-sm transition hover:border-green-500 hover:text-green-700"
              >
                <span>Keep scrolling, it&apos;s worth it</span>
                <ArrowDown className="h-3.5 w-3.5 animate-bounce text-green-600" />
              </button>
            </div>

            <div className="grid h-1.5 w-full grid-cols-4">
              <div className="bg-amber-400" />
              <div className="bg-green-500" />
              <div className="bg-sky-500" />
              <div className="bg-violet-500" />
            </div>
          </motion.div>
        </motion.div>

        {/* LAYER 2: The Single Expanding Video Box (Starts Small in Hero -> Zooms to 100% Fullscreen!) */}
        <motion.div
          style={{
            left: boxLeft,
            top: boxTop,
            width: boxWidth,
            height: boxHeight,
            borderRadius: boxRadius,
          }}
          className="group absolute z-20 overflow-hidden bg-black shadow-2xl shadow-zinc-900/25 ring-1 ring-zinc-900/10"
        >
          {/* Real Video Playing Continuously Inside Box & Fullscreen */}
          <video
            ref={videoRef}
            src="/videos/hero-reel.mp4"
            autoPlay
            loop
            muted={isMuted}
            playsInline
            preload="auto"
            onTimeUpdate={(e) => {
              const vid = e.currentTarget;
              if (vid.duration > 0) {
                setVideoProgress((vid.currentTime / vid.duration) * 100);
              }
            }}
            className="h-full w-full object-cover"
          />

          {/* Subtle Cinema Vignette */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/20" />

          {/* Small-Box Hover Play/Pause Overlay */}
          {isMini && (
            <button
              type="button"
              onClick={togglePlayPause}
              aria-label={isPaused ? 'Play preview' : 'Pause preview'}
              className="absolute inset-0 z-30 flex items-center justify-center bg-black/0 transition-colors hover:bg-black/25"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-black/65 text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
                {isPaused ? <Play className="h-4 w-4 fill-white" /> : <Pause className="h-4 w-4" />}
              </span>
            </button>
          )}

          {/* Fullscreen Cinema HUD (appears once box expands to fullscreen) */}
          <motion.div
            style={{ opacity: fullHudOpacity }}
            className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex flex-col gap-3 p-5 sm:px-10 sm:pb-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={scrollPastHero}
                className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-zinc-950/75 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur transition hover:bg-zinc-900"
              >
                <span>Keep scrolling, it&apos;s worth it</span>
                <ArrowDown className="h-3.5 w-3.5 animate-bounce text-green-400" />
              </button>

              <div className="pointer-events-auto flex items-center gap-2">
                <button
                  type="button"
                  onClick={togglePlayPause}
                  className="inline-flex items-center gap-1.5 rounded-full bg-zinc-950/75 px-3.5 py-1.5 font-mono text-xs text-white backdrop-blur transition hover:bg-zinc-900"
                >
                  {isPaused ? (
                    <>
                      <Play className="h-3.5 w-3.5 fill-white" />
                      <span>Play</span>
                    </>
                  ) : (
                    <>
                      <Pause className="h-3.5 w-3.5" />
                      <span>Pause</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setIsMuted((m) => !m)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-zinc-950/75 px-3.5 py-1.5 font-mono text-xs text-white backdrop-blur transition hover:bg-zinc-900"
                >
                  {isMuted ? (
                    <>
                      <span>Mute</span>
                      <VolumeX className="h-3.5 w-3.5 text-zinc-400" />
                    </>
                  ) : (
                    <>
                      <span>Sound On</span>
                      <Volume2 className="h-3.5 w-3.5 text-green-400" />
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Live Video Playback Progress Bar */}
            <div className="h-1 w-full overflow-hidden rounded-full bg-white/25">
              <div
                style={{ width: `${videoProgress}%` }}
                className="h-full bg-gradient-to-r from-green-400 via-sky-400 to-amber-400 transition-[width] duration-150"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
