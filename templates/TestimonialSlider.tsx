/**
 * Varna Health — WhatsApp-style Testimonial Slider
 *
 * Drop in as: components/TestimonialSlider.tsx
 *
 * - Auto-rotates every 6 seconds
 * - Manual nav: prev/next arrows + dot indicators
 * - WhatsApp green header bar + cream chat background
 * - Pauses auto-rotation on user interaction
 *
 * Usage:
 *   <TestimonialSlider testimonials={[
 *     { name: "Mr. Adewale", time: "11:42", msg: "...", stars: 5 },
 *     ...
 *   ]} />
 */
"use client";

import { useEffect, useState, useRef } from "react";

interface Testimonial {
  name: string;
  time: string;
  msg: string;
  stars?: number;
}

interface Props {
  testimonials: Testimonial[];
  autoRotateMs?: number;
}

export default function TestimonialSlider({ testimonials, autoRotateMs = 6000 }: Props) {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-rotate
  useEffect(() => {
    if (paused) return;
    intervalRef.current = setInterval(() => {
      setIdx((i) => (i + 1) % testimonials.length);
    }, autoRotateMs);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [paused, autoRotateMs, testimonials.length]);

  const goTo = (i: number) => {
    setIdx(((i % testimonials.length) + testimonials.length) % testimonials.length);
    setPaused(true);
    // Resume after 12s of inactivity
    setTimeout(() => setPaused(false), 12_000);
  };

  const prev = () => goTo(idx - 1);
  const next = () => goTo(idx + 1);

  if (!testimonials.length) return null;
  const t = testimonials[idx];

  return (
    <div className="bg-whatsapp-chat rounded-card-lg p-4 max-w-content mx-auto">
      {/* WhatsApp header */}
      <div className="bg-whatsapp-dark text-white px-4 py-3 rounded-t-card -mx-4 -mt-4 mb-3 flex items-center justify-between text-xs font-semibold">
        <div className="flex items-center gap-2">
          <WhatsAppIcon className="w-3.5 h-3.5" />
          <span>WhatsApp · Customer Reviews</span>
        </div>
        <div className="flex gap-2 items-center text-[11px]">
          <button onClick={prev} className="w-5.5 h-5.5 rounded-full border border-white/30 leading-none" aria-label="Previous testimonial">‹</button>
          <span>{idx + 1} / {testimonials.length}</span>
          <button onClick={next} className="w-5.5 h-5.5 rounded-full border border-white/30 leading-none" aria-label="Next testimonial">›</button>
        </div>
      </div>

      {/* Active bubble */}
      <div className="bg-surface px-3 py-2.5 rounded-card max-w-[92%] shadow-[0_1px_0.5px_rgba(0,0,0,0.13)]">
        <div className="text-whatsapp font-semibold text-xs mb-1">{t.name}</div>
        <div className="text-ink text-xs leading-snug">{t.msg}</div>
        {t.stars !== undefined && (
          <div className="text-honey-ink text-[11px] mt-1">{"★".repeat(t.stars)}</div>
        )}
        <div className="text-ink-tertiary text-[9px] text-right mt-1">{t.time} ✓✓</div>
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-1.5 mt-3">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`h-1.5 rounded-full transition-all duration-hover ease-out-expo ${
              i === idx ? "w-5 bg-whatsapp" : "w-1.5 bg-black/15"
            }`}
            aria-label={`Show testimonial ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
    </svg>
  );
}

// ============================================================
// USAGE EXAMPLE — pass these testimonials in app/page.tsx
// ============================================================
//
// import TestimonialSlider from "@/components/TestimonialSlider";
//
// const testimonials = [
//   {
//     name: "Mr. Adewale Majiyagbe",
//     time: "11:42",
//     msg: "After 10 years with ulcer, I felt real relief in the first 4 weeks of GiREED. By 12 weeks, the discomfort was gone. Took the full 3 bottles.",
//     stars: 5,
//   },
//   {
//     name: "Mr. Fishinton (Edo)",
//     time: "3:18",
//     msg: "I was skeptical at first. Bought 3 months. My recent check showed major improvement. Sticking with it. Worth every naira.",
//     stars: 5,
//   },
//   {
//     name: "Mrs. Ozimede (Kwara)",
//     time: "9:07",
//     msg: "I had lost trust in buying products online — too many disappointments. Glad I gave GiREED a shot. It actually worked for me. Keep up the good work.",
//     stars: 5,
//   },
//   {
//     name: "AbdulSalam Nana Aisha (Sokoto)",
//     time: "6:54",
//     msg: "For 6 years I couldn't go out with my husband. After GiREED, I move around freely with him. Marriage saved. Thank you Varna.",
//     stars: 5,
//   },
//   {
//     name: "Mr. Bassey Francis (Uyo)",
//     time: "8:31",
//     msg: "I slept comfortably the first night I took it. No waking up to those excruciating pains. Already getting more for family who have ulcer.",
//     stars: 5,
//   },
// ];
//
// <TestimonialSlider testimonials={testimonials} />
