
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Lanyard from "./Lanyard";

const techStack = [
  "React.js",
  "Next.js",
  "JavaScript",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Tailwind CSS",
  "GSAP",
];

export default function LanyardSection() {
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        leftRef.current,
        { x: -90, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
          delay: 0.2,
        }
      );

      gsap.fromTo(
        rightRef.current,
        { x: 90, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
          delay: 0.45,
        }
      );

      gsap.fromTo(
        labelRef.current,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power2.out",
          delay: 0.8,
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      className="relative min-h-screen w-full overflow-hidden bg-[#0b0b0b] text-white"
    >
      {/* BACKGROUND */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#A92D27]/10 blur-[140px]" />
        <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(#ffffff_1px,transparent_1px),linear-gradient(90deg,#ffffff_1px,transparent_1px)] [background-size:60px_60px]" />
      </div>

      {/* TOP LABEL */}
      <div
        ref={labelRef}
        className="absolute left-6 right-6 top-8 z-20 flex items-center justify-between md:left-12 md:right-12"
      >
        <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-white/50">
          A little about me
        </p>

        <span className="text-[10px] uppercase tracking-[0.2em] text-[#C6382B]">
          Developer · Designer
        </span>
      </div>

      {/* MOBILE LANYARD - FIRST */}
      <div className="relative z-10 h-[65vh] min-h-[430px] w-full md:hidden">
        <Lanyard
          frontImage="/images/kashish.webp"
          backImage="/card-back.png"
          strapImage="/band.png"
        />
      </div>

      {/* DESKTOP LANYARD - CENTER */}
      <div className="absolute inset-0 z-10 hidden md:block">
        <Lanyard
          frontImage="/images/kashish.webp"
          backImage="/images/kashish.webp"
          strapImage="/band.png"
        />
      </div>

      {/* LEFT INTRODUCTION */}
      <div
        ref={leftRef}
        className="relative z-20 mx-6 mt-6 max-w-[500px] pb-10 md:pointer-events-none md:absolute md:left-[7%] md:top-1/2 md:mx-0 md:mt-0 md:max-w-[300px] md:-translate-y-1/2 md:pb-0"
      >
        <span className="mb-4 block text-[10px] font-semibold uppercase tracking-[0.25em] text-[#C6382B]">
          01 / Who I Am
        </span>

        <h2 className="text-4xl font-medium leading-[1.08] tracking-[-0.05em] md:text-5xl">
          Hey, I'm
          <span className="block text-[#C6382B]">Kashish.</span>
        </h2>

        <p className="mt-5 text-[13px] leading-7 text-white/60">
          A website developer who turns ideas into thoughtful digital
          experiences. I build modern websites, intuitive interfaces,
          and functional web applications from concept to deployment.
        </p>

        <div className="mt-7 border-l border-[#C6382B] pl-4">
          <p className="text-[11px] font-medium uppercase tracking-[0.15em] text-white">
            What I do
          </p>
          <p className="mt-2 text-[12px] leading-6 text-white/50">
            Full-Stack Development
            <br />
            UI/UX Design
            <br />
            Frontend & Backend Engineering
          </p>
        </div>
      </div>

      {/* RIGHT SKILLS */}
      <div
        ref={rightRef}
        className="relative z-20 mx-6 max-w-[500px] pb-24 md:pointer-events-none md:absolute md:bottom-auto md:right-[7%] md:top-1/2 md:mx-0 md:max-w-[300px] md:-translate-y-1/2 md:pb-0"
      >
        <span className="mb-4 block text-[10px] font-semibold uppercase tracking-[0.25em] text-[#C6382B]">
          02 / My Toolkit
        </span>

        <h3 className="text-3xl font-medium leading-tight tracking-[-0.04em] md:text-4xl">
          Built with
          <span className="block text-white/40">the right tools.</span>
        </h3>

        <p className="mt-4 text-[12px] leading-6 text-white/55">
          From crafting pixel-perfect interfaces to developing APIs
          and database-driven applications.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-2 text-[10px] tracking-wide text-white/75"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-7 border-t border-white/10 pt-4">
          <p className="text-[10px] uppercase tracking-[0.2em] text-white/35">
            My approach
          </p>
          <p className="mt-2 text-[12px] leading-6 text-white/60">
            Clean code. Meaningful design. Smooth interactions.
            Experiences that work beautifully.
          </p>
        </div>
      </div>

      {/* BOTTOM HINT */}
      <div className="relative z-20 pb-7 text-center md:absolute md:bottom-7 md:left-1/2 md:-translate-x-1/2 md:whitespace-nowrap">
        <p className="text-[9px] uppercase tracking-[0.25em] text-white/35">
          Move your cursor · Explore the card
        </p>
      </div>
    </section>
  );
}
