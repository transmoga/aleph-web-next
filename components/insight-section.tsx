"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const transformations = [
  { from: '"What does the character feel?"', to: "Observable dynamics." },
  { from: '"What does the audience want?"', to: "Measurable structure." },
  { from: '"What does the filmmaker intend?"', to: "Computable contrast." },
];

export function InsightSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const conclusionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate each row
      rowRefs.current.forEach((row, i) => {
        if (!row) return;

        const fromEl = row.querySelector("[data-from]");
        const arrow = row.querySelector("[data-arrow]");
        const toEl = row.querySelector("[data-to]");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: row,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        });

        tl.fromTo(
          fromEl,
          { opacity: 0, x: -20 },
          { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" }
        )
          .fromTo(
            arrow,
            { opacity: 0, scaleX: 0 },
            { opacity: 1, scaleX: 1, duration: 0.4, ease: "power2.out" },
            "-=0.3"
          )
          .fromTo(
            toEl,
            { opacity: 0, x: 20 },
            { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" },
            "-=0.2"
          );
      });

      // Conclusion
      gsap.fromTo(
        conclusionRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: conclusionRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-32 md:py-48 px-6">
      <div className="max-w-5xl mx-auto">
        <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase mb-20 text-center">
          The Insight
        </p>

        {/* Headers */}
        <div className="flex items-center justify-center gap-8 md:gap-16 mb-12">
          <h3 className="text-xs tracking-[0.3em] text-muted-foreground uppercase w-48 md:w-72 text-center">
            Psychology
          </h3>
          <div className="w-16 md:w-24" />
          <h3 className="text-xs tracking-[0.3em] text-foreground uppercase font-medium w-48 md:w-72 text-center">
            Physics
          </h3>
        </div>

        {/* Transformation rows */}
        <div className="space-y-10 md:space-y-14">
          {transformations.map((item, i) => (
            <div
              key={i}
              ref={(el) => {
                rowRefs.current[i] = el;
              }}
              className="flex items-center justify-center gap-4 md:gap-8"
            >
              {/* FROM */}
              <div data-from className="w-48 md:w-72 text-right">
                <p className="text-sm md:text-base lg:text-lg text-foreground/70">
                  {item.from}
                </p>
              </div>

              {/* Arrow */}
              <div
                data-arrow
                className="w-16 md:w-24 flex items-center justify-center origin-left"
              >
                <div className="flex items-center gap-1">
                  <div className="w-10 md:w-16 h-px bg-foreground/40" />
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    className="text-foreground/40"
                  >
                    <path
                      d="M1 6H11M11 6L6 1M11 6L6 11"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>

              {/* TO */}
              <div data-to className="w-48 md:w-72 text-left">
                <p className="text-base md:text-xl lg:text-2xl text-foreground font-medium tracking-tight">
                  {item.to}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Summaries */}
        <div className="flex items-start justify-center gap-8 md:gap-16 mt-14">
          <p className="text-xs md:text-sm text-foreground/40 w-48 md:w-72 text-center italic">
            Describes invisible states.
          </p>
          <div className="w-16 md:w-24" />
          <p className="text-xs md:text-sm text-foreground/70 w-48 md:w-72 text-center">
            Measures what you've always sensed.
          </p>
        </div>

        {/* Conclusion */}
        <div ref={conclusionRef} className="mt-40 md:mt-52 text-center">
          <p className="text-2xl md:text-3xl lg:text-4xl text-muted-foreground font-light tracking-tight">
            We stopped interpreting films.
          </p>
          <p className="text-2xl md:text-3xl lg:text-4xl text-foreground font-medium tracking-tight mt-4">
            We started measuring them.
          </p>
        </div>
      </div>
    </section>
  );
}
