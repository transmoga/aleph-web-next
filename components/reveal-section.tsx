"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AlephLogo } from "./aleph-logo";

gsap.registerPlugin(ScrollTrigger);

export function RevealSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title lines stagger
      const lines = titleRef.current?.querySelectorAll("p");
      if (lines) {
        gsap.fromTo(
          lines,
          { 
            opacity: 0, 
            y: 40,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 60%",
              toggleActions: "play none none reverse",
            }
          }
        );
      }

      // Logo reveal
      gsap.fromTo(
        logoRef.current,
        { 
          opacity: 0,
          scale: 0.9,
          y: 20
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: logoRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
          delay: 0.3
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-48 md:py-64 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <div ref={titleRef} className="space-y-2">
          <p className="text-2xl md:text-3xl lg:text-4xl text-foreground font-serif">
            Cinema has laws.
          </p>
          <p className="text-2xl md:text-3xl lg:text-4xl text-foreground font-serif">
            We made them computable.
          </p>
        </div>

        <div ref={logoRef} className="mt-20 md:mt-28">
          <AlephLogo className="w-48 md:w-64 lg:w-80 h-auto mx-auto" fill="currentColor" />
        </div>
      </div>
    </section>
  );
}
