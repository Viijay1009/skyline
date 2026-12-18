"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { doctors } from "@/lib/data/doctors";
import { DoctorCard } from "@/components/shared/DoctorCard";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

/** Drift speed in px per second. */
const SPEED = 42;
/** How far cards at the edges sink below the centre card, and how much they tilt. */
const ARC_DROP = 72;
const ARC_TILT = 5;

/**
 * All of Skyline's consultants on a slow, continuous loop. Cards ride a shallow arc: the one in
 * the centre rises and sits straight, those towards the edges dip and tilt away, so the row reads
 * as a curve rather than a line. It pauses on hover, on keyboard focus, while dragging and with
 * the Pause button (WCAG 2.2.2); with reduced motion it becomes a still, swipeable row.
 */
export function FeaturedSpecialists() {
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(false);
  const pausedRef = useRef(false);
  const nudge = useRef<(dir: 1 | -1) => void>(() => undefined);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const vp = viewport.current;
    const el = track.current;
    if (!vp || !el) return;
    if (prefersReducedMotion()) {
      const id = requestAnimationFrame(() => setStill(true));
      return () => cancelAnimationFrame(id);
    }

    const cards = Array.from(el.children) as HTMLElement[];
    const state = { x: 0, speed: SPEED, hover: false, drag: false };
    // One loop period = one copy of the cards plus the gap that follows it.
    let half = 0;
    const measure = () => {
      half = (el.scrollWidth + (parseFloat(getComputedStyle(el).columnGap) || 0)) / 2;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    // Only animate while the section is on screen.
    let onScreen = false;
    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
    });
    io.observe(vp);

    const wrap = () => {
      if (half <= 0) return;
      if (state.x <= -half) state.x += half;
      if (state.x > 0) state.x -= half;
    };

    const render = () => {
      el.style.transform = `translate3d(${state.x.toFixed(2)}px,0,0)`;
      const mid = vp.clientWidth / 2;
      for (const card of cards) {
        const centre = card.offsetLeft + state.x + card.offsetWidth / 2;
        const d = Math.max(-1.4, Math.min(1.4, (centre - mid) / mid));
        card.style.transform = `translate3d(0,${(d * d * ARC_DROP).toFixed(1)}px,0) rotate(${(d * ARC_TILT).toFixed(2)}deg)`;
      }
    };

    // Speed eases to zero when paused or hovered, so the loop never stops with a jolt.
    let speedTween: gsap.core.Tween | null = null;
    const setTarget = () => {
      const target = pausedRef.current || state.hover || state.drag ? 0 : SPEED;
      speedTween?.kill();
      speedTween = gsap.to(state, { speed: target, duration: 0.6, ease: "power2.out" });
    };

    const tick = (_t: number, dt: number) => {
      if (!onScreen) return;
      state.x -= (state.speed * dt) / 1000;
      wrap();
      render();
    };
    gsap.ticker.add(tick);

    nudge.current = (dir) => {
      const step = (cards[0]?.offsetWidth ?? 300) + parseFloat(getComputedStyle(el).columnGap || "0");
      gsap.to(state, { x: state.x - dir * step, duration: 0.7, ease: "expo.out", onUpdate: wrap });
    };

    const onEnter = () => {
      state.hover = true;
      setTarget();
    };
    const onLeave = () => {
      state.hover = false;
      setTarget();
    };
    // Keyboard: pause and bring the focused card into the middle.
    const onFocusIn = (e: FocusEvent) => {
      onEnter();
      const card = (e.target as HTMLElement).closest("li");
      if (!card) return;
      const target = vp.clientWidth / 2 - (card.offsetLeft + card.offsetWidth / 2);
      gsap.to(state, { x: target, duration: 0.6, ease: "expo.out", onUpdate: wrap });
    };
    const onFocusOut = (e: FocusEvent) => {
      if (!vp.contains(e.relatedTarget as Node)) onLeave();
    };

    // Drag / swipe to scrub; a drag cancels the click on the card underneath.
    let startX = 0;
    let startOffset = 0;
    let moved = false;
    const onDown = (e: PointerEvent) => {
      state.drag = true;
      moved = false;
      startX = e.clientX;
      startOffset = state.x;
      setTarget();
    };
    const onMove = (e: PointerEvent) => {
      if (!state.drag) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 6 && !moved) {
        moved = true;
        vp.setPointerCapture(e.pointerId);
      }
      if (moved) {
        state.x = startOffset + dx;
        wrap();
      }
    };
    const onUp = () => {
      if (!state.drag) return;
      state.drag = false;
      setTarget();
    };
    const onClick = (e: MouseEvent) => {
      if (moved) {
        e.preventDefault();
        moved = false;
      }
    };

    vp.addEventListener("pointerenter", onEnter);
    vp.addEventListener("pointerleave", onLeave);
    vp.addEventListener("focusin", onFocusIn);
    vp.addEventListener("focusout", onFocusOut);
    vp.addEventListener("pointerdown", onDown);
    vp.addEventListener("pointermove", onMove);
    vp.addEventListener("pointerup", onUp);
    vp.addEventListener("pointercancel", onUp);
    vp.addEventListener("click", onClick, true);
    const onPauseChange = () => setTarget();
    vp.addEventListener("carousel:pause", onPauseChange);

    return () => {
      gsap.ticker.remove(tick);
      speedTween?.kill();
      gsap.killTweensOf(state);
      ro.disconnect();
      io.disconnect();
      vp.removeEventListener("pointerenter", onEnter);
      vp.removeEventListener("pointerleave", onLeave);
      vp.removeEventListener("focusin", onFocusIn);
      vp.removeEventListener("focusout", onFocusOut);
      vp.removeEventListener("pointerdown", onDown);
      vp.removeEventListener("pointermove", onMove);
      vp.removeEventListener("pointerup", onUp);
      vp.removeEventListener("pointercancel", onUp);
      vp.removeEventListener("click", onClick, true);
      vp.removeEventListener("carousel:pause", onPauseChange);
      el.style.transform = "";
      cards.forEach((c) => (c.style.transform = ""));
    };
  }, []);

  const togglePause = () => {
    const next = !paused;
    pausedRef.current = next;
    setPaused(next);
    viewport.current?.dispatchEvent(new Event("carousel:pause"));
  };

  const control =
    "grid size-12 place-items-center rounded-full border border-navy-800/15 bg-white text-navy-800 transition-colors duration-200 hover:border-teal-700 hover:bg-teal-700 hover:text-white";

  // The loop needs a second copy of the cards; it is hidden from assistive technology and Tab.
  const copies = still ? [0] : [0, 1];

  return (
    <section className="overflow-hidden py-24 md:py-32" aria-labelledby="specialists-heading">
      <div className="container-x">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="specialists-heading"
            eyebrow="Our specialists"
            title="Experienced, compassionate *specialists.*"
            lede={`Meet the ${doctors.length} consultants dedicated to your health — across obstetrics, neonatology, surgery, gastroenterology, orthopaedics and anaesthesiology.`}
          />
          {!still && (
            <div className="flex shrink-0 items-center gap-3">
              <button type="button" className={control} onClick={() => nudge.current(-1)} aria-label="Previous doctor" aria-controls="doctor-track">
                <ArrowLeft className="size-5" aria-hidden />
              </button>
              <button
                type="button"
                className={control}
                onClick={togglePause}
                aria-pressed={paused}
                aria-label={paused ? "Play doctor carousel" : "Pause doctor carousel"}
                aria-controls="doctor-track"
              >
                {paused ? <Play className="size-5" aria-hidden /> : <Pause className="size-5" aria-hidden />}
              </button>
              <button type="button" className={control} onClick={() => nudge.current(1)} aria-label="Next doctor" aria-controls="doctor-track">
                <ArrowRight className="size-5" aria-hidden />
              </button>
            </div>
          )}
        </div>
      </div>

      <div
        ref={viewport}
        onDragStart={(e) => e.preventDefault()}
        className={
          still
            ? "mt-14 overflow-x-auto px-4 pb-6 [scrollbar-width:none] sm:px-6 lg:px-10"
            : "mt-14 cursor-grab touch-pan-y select-none pb-24 pt-4 active:cursor-grabbing [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
        }
      >
        <ul id="doctor-track" ref={track} aria-label="Skyline Healthcare doctors" className="flex w-max gap-6 will-change-transform">
          {copies.map((copy) =>
            doctors.map((doctor) => (
              <li
                key={`${copy}-${doctor.slug}`}
                aria-hidden={copy === 1 || undefined}
                inert={copy === 1}
                className="w-[17rem] shrink-0 origin-bottom sm:w-[18.5rem] lg:w-[20rem]"
              >
                <DoctorCard doctor={doctor} />
              </li>
            )),
          )}
        </ul>
      </div>

      <div className="container-x flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate">{still ? "Swipe to see every doctor." : "Hover, drag or use the buttons to browse. Select a card to see the full profile."}</p>
        <Link href="/doctors" className="group inline-flex items-center gap-2 font-semibold text-teal-700">
          <span className="border-b border-current pb-0.5">View all doctors and profiles</span>
          <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
