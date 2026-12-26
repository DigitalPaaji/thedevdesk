
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";

import {
  FiArrowRight,
  FiArrowUpRight,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

import { HERO_SLIDES, IMAGES } from "@/lib/constants";
import FluidGlass from "./FluidGlass";

const AUTOPLAY_MS = 7000;

export default function Hero() {
  const root = useRef(null);
  const [i, setI] = useState(0);

  const go = useCallback((n) => {
    setI((current) => (n + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  // Text animation - React controls visibility
  useEffect(() => {
    if (!root.current) return;

    const activeSlide = root.current.querySelector(
      `[data-txt="${i}"]`
    );

    if (!activeSlide) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Stop previous animations
    const lines = activeSlide.querySelectorAll(".ln");
    const details = activeSlide.querySelectorAll(".fd");

    gsap.killTweensOf([lines, details]);

    if (reduceMotion) {
      gsap.set(lines, { clearProps: "all" });
      gsap.set(details, { clearProps: "all" });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lines,
        {
          yPercent: 110,
        },
        {
          yPercent: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: "power4.out",
          overwrite: true,
        }
      );

      gsap.fromTo(
        details,
        {
          y: 18,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          delay: 0.3,
          ease: "power3.out",
          overwrite: true,
        }
      );
    }, activeSlide);

    return () => ctx.revert();
  }, [i]);

  // Autoplay
  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = setTimeout(() => {
      go(i + 1);
    }, AUTOPLAY_MS);

    return () => clearTimeout(timer);
  }, [i, go]);

  return (
    <section
      ref={root}
      className="bg-white p-3 md:p-5"
      aria-roledescription="carousel"
      aria-label="Featured Portfolio Work"
    >
      <div className="relative h-[calc(100svh-1.5rem)] min-h-[620px] overflow-hidden rounded-[22px] bg-ink text-white md:h-[calc(100svh-2.5rem)] md:rounded-[30px]">

        {/* Fluid Glass Background */}
        <div className="absolute inset-0 overflow-hidden">
          <FluidGlass
            text=""
            fontSize={160}
            textColor="#ffffff"
            src={IMAGES[HERO_SLIDES[i].image] || HERO_SLIDES[i].image}
            shape="torus"
            size={260}
            refraction={1}
            dispersion={0.35}
            interaction="follow"
            frost={0}
            color="#ffffff"
            tint={0}
            reflection={1}
            shadow={0.5}
            elevation={0.4}
            smoothness={0.5}
            wobble={0.5}
            spin={0.3}
            idle
            morphOnClick
            intro
          />
        </div>

        {/* Overlays */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/65 via-black/25 to-black/10" />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/20" />

        {/* Hero Content */}
        <div className="absolute inset-0 flex items-center px-6 pt-20 md:px-20 md:pt-0">
          <div className="relative w-full max-w-2xl">

            {HERO_SLIDES.map((s, n) => {
              const active = n === i;

              return (
                <div
                  key={n}
                  data-txt={n}
                  aria-hidden={!active}
                  className={
                    active
                      ? "relative"
                      : "invisible pointer-events-none absolute left-0 top-0 w-full"
                  }
                  style={{
                    visibility: active ? "visible" : "hidden",
                    opacity: active ? 1 : 0,
                  }}
                >
                  <h1 className="text-[clamp(2.4rem,6.2vw,5.4rem)] font-semibold leading-[1.02] tracking-tight">
                    {s.lines.map((line, index) => (
                      <span
                        key={`${n}-${index}`}
                        className="block overflow-hidden pb-[0.1em]"
                      >
                        <span className="ln block">
                          {line}
                        </span>
                      </span>
                    ))}
                  </h1>

                  <p className="fd mt-5 max-w-md text-sm leading-relaxed text-white/85 md:text-[15px]">
                    {s.text}
                  </p>

                  <div className="fd mt-6 grid max-w-md grid-cols-2 gap-6 border-t border-white/40 pt-4">
                    {s.stats.map(([big, small]) => (
                      <div key={big}>
                        <p className="text-xl font-semibold md:text-2xl">
                          {big}
                        </p>

                        <p className="mt-1 text-[11px] leading-snug text-white/75 md:text-xs">
                          {small}
                        </p>
                      </div>
                    ))}
                  </div>

                  <Link
                    href="#work"
                    tabIndex={active ? 0 : -1}
                    className="fd group mt-7 inline-flex items-center gap-4 rounded-full bg-brand-deep py-1.5 pl-6 pr-1.5 text-sm font-semibold transition-colors hover:bg-brand"
                  >
                    View Work

                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink transition-transform duration-300 group-hover:translate-x-1">
                      <FiArrowRight />
                    </span>
                  </Link>
                </div>
              );
            })}

          </div>
        </div>

        {/* Previous Slide */}
        <button
          type="button"
          onClick={() => go(i - 1)}
          aria-label="Previous slide"
          className="absolute left-3 top-1/2 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 backdrop-blur transition hover:bg-brand md:flex"
        >
          <FiChevronLeft />
        </button>

        {/* Next Slide */}
        <button
          type="button"
          onClick={() => go(i + 1)}
          aria-label="Next slide"
          className="absolute right-3 top-1/2 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 backdrop-blur transition hover:bg-brand md:flex"
        >
          <FiChevronRight />
        </button>

        {/* Slide Indicators */}
        <div
          className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2"
          role="group"
          aria-label="Slide navigation"
        >
          {HERO_SLIDES.map((_, n) => (
            <button
              key={n}
              type="button"
              aria-pressed={n === i}
              aria-label={`Go to slide ${n + 1}`}
              onClick={() => setI(n)}
              className={`h-2 rounded-full transition-all duration-500 ${
                n === i
                  ? "w-6 bg-white"
                  : "w-2 bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>

        {/* Bottom Right Tab */}
        <Link
          href="#work"
          className="notch notch-br absolute bottom-0 right-0 flex items-center gap-1.5 rounded-tl-[22px] px-5 py-3.5 text-xs font-semibold text-ink transition-colors hover:text-brand md:px-6 md:text-[13px]"
        >
          Website UI/UX
          <FiArrowUpRight />
        </Link>

      </div>
    </section>
  );
}




// "use client";
// import { useCallback, useEffect, useRef, useState } from "react";
// import Link from "next/link";
// import gsap from "gsap";
// import { FiArrowRight, FiArrowUpRight, FiChevronLeft, FiChevronRight } from "react-icons/fi";
// import { HERO_SLIDES, IMAGES } from "@/lib/constants";
// import FluidGlass from "./FluidGlass";

// const AUTOPLAY_MS = 7000;

// export default function Hero() {
//   const root = useRef(null);
//   const prev = useRef(0);
//   const [i, setI] = useState(0);
//   const [lensActive, setLensActive] = useState(false);
// const [lensPosition, setLensPosition] = useState({ x: 0, y: 0 });

// const headingRef = useRef(null);

// const handleHeadingMove = (e) => {
//   const rect = headingRef.current.getBoundingClientRect();

//   setLensPosition({
//     x: e.clientX - rect.left,
//     y: e.clientY - rect.top,
//   });
// };


//   const go = useCallback((n) => setI((cur) => (n + HERO_SLIDES.length) % HERO_SLIDES.length), []);

//   // slide transition
// useEffect(() => {
//   const reduce = window.matchMedia(
//     "(prefers-reduced-motion: reduce)"
//   ).matches;

//   const first = prev.current === i && !root.current.dataset.ready;
//   const d = reduce ? 0 : 1;

//   const ctx = gsap.context(() => {
//     const out = prev.current;

//     if (out !== i) {
//       gsap.to(`[data-txt="${out}"]`, {
//         opacity: 0,
//         duration: 0.35 * d,
//         onComplete() {
//           gsap.set(`[data-txt="${out}"]`, {
//             visibility: "hidden",
//           });
//         },
//       });
//     }

//     gsap.set(`[data-txt="${i}"]`, {
//       visibility: "visible",
//       opacity: 1,
//     });

//     if (!reduce) {
//       gsap.from(`[data-txt="${i}"] .ln`, {
//         yPercent: 110,
//         duration: 1,
//         stagger: 0.12,
//         ease: "power4.out",
//         delay: first ? 0.2 : 0.45,
//       });

//       gsap.from(`[data-txt="${i}"] .fd`, {
//         y: 22,
//         opacity: 0,
//         duration: 0.9,
//         stagger: 0.1,
//         ease: "power3.out",
//         delay: first ? 0.7 : 0.8,
//       });
//     }
//   }, root);

//   root.current.dataset.ready = "1";
//   prev.current = i;

//   return () => ctx.kill();
// }, [i]);

// // useEffect(() => {
//   //   const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
//   //   const first = prev.current === i && !root.current.dataset.ready;
//   //   const d = reduce ? 0 : 1;
//   //   const ctx = gsap.context(() => {
//   //     const out = prev.current;
//   //     if (out !== i) {
//   //       gsap.to(`[data-bg="${out}"]`, { opacity: 0, duration: 1.2 * d });
//   //       gsap.to(`[data-txt="${out}"]`, {
//   //         opacity: 0,
//   //         duration: 0.35 * d,
//   //         onComplete() {
//   //           gsap.set(`[data-txt="${out}"]`, { visibility: "hidden" });
//   //         },
//   //       });
//   //       gsap.fromTo(`[data-bg="${i}"]`, { opacity: 0 }, { opacity: 1, duration: 1.2 * d });
//   //     }
//   //     gsap.set(`[data-txt="${i}"]`, { visibility: "visible", opacity: 1 });
//   //     if (!reduce) {
//   //       gsap.fromTo(`[data-bg="${i}"] .bg-img`, { scale: first ? 1.2 : 1.12 }, { scale: 1, duration: 2.4, ease: "power2.out" });
//   //       gsap.from(`[data-txt="${i}"] .ln`, {
//   //         yPercent: 110,
//   //         duration: 1,
//   //         stagger: 0.12,
//   //         ease: "power4.out",
//   //         delay: first ? 0.2 : 0.45,
//   //       });
//   //       gsap.from(`[data-txt="${i}"] .fd`, {
//   //         y: 22,
//   //         opacity: 0,
//   //         duration: 0.9,
//   //         stagger: 0.1,
//   //         ease: "power3.out",
//   //         delay: first ? 0.7 : 0.8,
//   //       });
//   //     }
//   //   }, root);
//   //   root.current.dataset.ready = "1";
//   //   prev.current = i;
//   //   return () => ctx.kill();
//   // }, [i]);

//   // autoplay (off for reduced motion)
//   useEffect(() => {
//     if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
//     const t = setTimeout(() => go(i + 1), AUTOPLAY_MS);
//     return () => clearTimeout(t);
//   }, [i, go]);

//   return (
//     <section ref={root} className="bg-white p-3 md:p-5" aria-roledescription="carousel" aria-label="Featured Portfolio Work">
//       <div className="relative h-[calc(100svh-1.5rem)] min-h-[620px] overflow-hidden rounded-[22px] bg-ink text-white md:h-[calc(100svh-2.5rem)] md:rounded-[30px]">
//         {/* backgrounds */}
//     {/* {HERO_SLIDES.map((s, n) => (
//   <div key={n} data-bg={n} className="absolute inset-0" style={{ opacity: n === 0 ? 1 : 0 }} aria-hidden="true">
//     <div
//       className="bg-img absolute inset-0 bg-cover bg-center"
//       style={{ backgroundImage: `url("${IMAGES[s.image] || s.image}")` }}
//     />
//   </div>
// ))} */}
//    {/* Fluid Glass Background */}
// <div className="absolute inset-0 overflow-hidden">
//   <FluidGlass
//     key={i}
//     text=""
//     fontSize={160}
//     textColor="#ffffff"
//     src={IMAGES[HERO_SLIDES[i].image] || HERO_SLIDES[i].image}
//     shape="torus"
//     size={260}
//     refraction={1}
//     dispersion={0.35}
//     interaction="follow"
//     frost={0}
//     color="#ffffff"
//     tint={0}
//     reflection={1}
//     shadow={0.5}
//     elevation={0.4}
//     smoothness={0.5}
//     wobble={0.5}
//     spin={0.3}
//     idle
//     morphOnClick
//     intro
//   />
// </div>
//      <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/25 to-black/10" />
//         <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/20" />

//         {/* copy */}
//         <div className="absolute inset-0 flex items-center px-6 pt-20 md:px-20 md:pt-0">
//           <div className="relative w-full max-w-2xl">
//             {HERO_SLIDES.map((s, n) => (
//               <div
//                 key={n}
//                 data-txt={n}
//                 className={n === 0 ? "" : "invisible absolute left-0 top-0 w-full"}
//                 style={n === 0 ? undefined : { opacity: 0 }}
//                 aria-live={n === i ? "polite" : "off"}
//               >
//                 <h1 className="text-[clamp(2.4rem,6.2vw,5.4rem)] font-semibold leading-[1.02] tracking-tight">
//                   {s.lines.map((l) => (
//                     <span key={l} className="block overflow-hidden pb-[0.1em]">
//                       <span className="ln block">{l}</span>
//                     </span>
//                   ))}
//                 </h1>
//                 <p className="fd mt-5 max-w-md text-sm leading-relaxed text-white/85 md:text-[15px]">{s.text}</p>
//                 <div className="fd mt-6 grid max-w-md grid-cols-2 gap-6 border-t border-white/40 pt-4">
//                   {s.stats.map(([big, small]) => (
//                     <div key={big}>
//                       <p className="text-xl font-semibold md:text-2xl">{big}</p>
//                       <p className="mt-1 text-[11px] leading-snug text-white/75 md:text-xs">{small}</p>
//                     </div>
//                   ))}
//                 </div>
//                 <Link
//                   href="#work"
//                   className="fd group mt-7 inline-flex items-center gap-4 rounded-full bg-brand-deep py-1.5 pl-6 pr-1.5 text-sm font-semibold transition-colors hover:bg-brand"
//                 >
//                   View Work
//                   <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink transition-transform duration-300 group-hover:translate-x-1">
//                     <FiArrowRight />
//                   </span>
//                 </Link>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* arrows */}
//         <button
//           onClick={() => go(i - 1)}
//           aria-label="Previous slide"
//           className="absolute left-3 top-1/2 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 backdrop-blur transition hover:bg-brand md:flex"
//         >
//           <FiChevronLeft />
//         </button>
//         <button
//           onClick={() => go(i + 1)}
//           aria-label="Next slide"
//           className="absolute right-3 top-1/2 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 backdrop-blur transition hover:bg-brand md:flex"
//         >
//           <FiChevronRight />
//         </button>

//         {/* dots */}
//         <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2" role="tablist" aria-label="Slides">
//           {HERO_SLIDES.map((_, n) => (
//             <button
//               key={n}
//               role="tab"
//               aria-selected={n === i}
//               aria-label={`Slide ${n + 1}`}
//               onClick={() => setI(n)}
//               className={`h-2 rounded-full transition-all duration-500 ${n === i ? "w-6 bg-white" : "w-2 bg-white/50 hover:bg-white/80"}`}
//             />
//           ))}
//         </div>

//         {/* bottom-right notch tab */}
//         <Link
//           href="#work"
//           className="notch notch-br absolute bottom-0 right-0 flex items-center gap-1.5 rounded-tl-[22px] px-5 py-3.5 text-xs font-semibold text-ink transition-colors hover:text-brand md:px-6 md:text-[13px]"
//         >
//           Website UI/UX <FiArrowUpRight />
//         </Link>
//       </div>
//     </section>
//   );
// }