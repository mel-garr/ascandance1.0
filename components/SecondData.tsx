'use client';

import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function AboutUs() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (
      !sectionRef.current ||
      !backgroundRef.current ||
      !overlayRef.current ||
      !contentRef.current
    )
      return;

    const sectionEl = sectionRef.current;
    const backgroundEl = backgroundRef.current;
    const overlayEl = overlayRef.current;
    const contentEl = contentRef.current;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start: 'top 80%',
        },
      });

      tl.fromTo(
        sectionEl,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }
      )
        .fromTo(
          backgroundEl,
          { scale: 1.05, opacity: 0.85 },
          { scale: 1, opacity: 1, duration: 1.2, ease: 'power2.out' },
          0
        )
        .fromTo(
          overlayEl,
          { opacity: 0.4 },
          { opacity: 0.2, duration: 1, ease: 'power2.out' },
          0
        )
        .fromTo(
          contentEl.children,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out' },
          0.25
        );
    }, sectionRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full min-h-screen overflow-hidden bg-black text-white"
    >
      {/* Background + overlay + blur elements */}
      <div
        ref={backgroundRef}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <div
          className="w-full h-full bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/5.png)' }}
        >
          <img
            src="/AboutUs.jpg"
            alt="About Ascendance"
            className="w-full h-full object-cover object-center opacity-0"
          />
        </div>
        <div
          ref={overlayRef}
          className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/45 to-black/75"
        />
        <div className="absolute -left-24 top-1/3 w-72 h-72 bg-emerald-400/15 blur-[120px] rounded-full" />
        <div className="absolute right-0 bottom-10 w-64 h-64 bg-white/10 blur-[110px] rounded-full" />
      </div>

      {/* Content — directly in the section to stick to the bottom */}
      <div
        ref={contentRef}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 space-y-6 text-xl sm:text-2xl text-white/90 leading-relaxed font-light max-w-4xl text-center z-10"
      >
        <p>
          Electric vehicles should not be as expensive as the global price of batteries are trending towards Less than $100 per KWhr
        </p>
        <p>
          An average sedan carries just 1 person (the Driver) for 90% of its life and 2 people for an extra 5% of its useful life.
        </p>
      </div>
    </section>
  );
}
