"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { prefersReducedMotion } from "@/lib/gsap";
import { sceneAt } from "@/components/motion/hero-media";
import { cn } from "@/lib/utils";

const FILM = {
  src: "/videos/skyline-facility-tour.mp4",
  poster: "/images/hero-frames/skyline-wordmark.webp",
  /** Open on the gold "SKYLINE" wall (2.6 s) rather than repeat the hero's exterior shot. */
  startAt: 2.6,
};

/**
 * Skyline's facility tour, framed for the "Who we are" section. Plays muted while on screen;
 * visitors can turn the soundtrack on, pause, or play it manually under reduced motion.
 */
export function FacilityFilm({ className }: { className?: string }) {
  const frame = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [scene, setScene] = useState(sceneAt(FILM.startAt));
  const userPaused = useRef(false);

  // Autoplay (muted) only while the film is on screen; never under reduced motion.
  useEffect(() => {
    const v = video.current;
    const el = frame.current;
    if (!v || !el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (v.preload !== "auto") v.preload = "auto";
          if (!prefersReducedMotion() && !userPaused.current) {
            if (v.currentTime < FILM.startAt) v.currentTime = FILM.startAt;
            v.play().catch(() => undefined);
          }
        } else if (!v.paused) {
          v.pause();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const togglePlay = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      if (v.currentTime < FILM.startAt) v.currentTime = FILM.startAt;
      v.play().catch(() => undefined);
    } else {
      userPaused.current = true;
      v.pause();
    }
  };

  const toggleSound = () => {
    const v = video.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (!v.muted && v.paused) {
      userPaused.current = false;
      v.play().catch(() => undefined);
    }
  };

  const control =
    "inline-flex h-11 items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white hover:text-navy-900";

  return (
    <div
      ref={frame}
      className={cn("on-dark relative isolate aspect-[4/5] overflow-hidden bg-navy-950 text-white sm:aspect-video", className)}
    >
      <div className="absolute inset-0 -z-10">
        <Image src={FILM.poster} alt="" fill sizes="(min-width: 1440px) 1360px, 100vw" className="object-cover" />
        <video
          ref={video}
          className="absolute inset-0 h-full w-full object-cover"
          src={FILM.src}
          poster={FILM.poster}
          muted
          loop
          playsInline
          preload="none"
          aria-label="Skyline Healthcare facility tour"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onTimeUpdate={(e) => setScene(sceneAt(e.currentTarget.currentTime))}
        />
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950/90 via-navy-950/25 to-transparent sm:via-navy-950/5" />

      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-5 sm:p-8 md:flex-row md:items-end md:justify-between lg:px-10 lg:pb-10">
        <div>
          <p className="text-sm font-semibold text-champagne">One-minute facility tour</p>
          <p className="mt-1 font-display text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl" aria-live="off">
            {scene}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={togglePlay} className={control} aria-pressed={!playing}>
            {playing ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
            {playing ? "Pause" : "Play film"}
          </button>
          <button type="button" onClick={toggleSound} className={control} aria-pressed={!muted}>
            {muted ? <VolumeX className="size-4" aria-hidden /> : <Volume2 className="size-4" aria-hidden />}
            {muted ? "Sound on" : "Sound off"}
          </button>
        </div>
      </div>
    </div>
  );
}
