"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AlephLogo } from "./aleph-logo";

gsap.registerPlugin(ScrollTrigger);

export function FooterSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={sectionRef} className="relative py-24 px-6 border-t border-border">
      <div ref={contentRef} className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <AlephLogo className="w-24 h-auto text-foreground/80 mx-auto md:mx-0" />
            <p className="text-sm text-muted-foreground mt-4">
              The physics of cinema, made computable.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end gap-4">
            <p className="text-xs text-muted-foreground">
              Currently in private rollout.
            </p>
            <p className="text-xs text-muted-foreground/60">
              © {new Date().getFullYear()} Aleph. All rights reserved.
            </p>
          </div>
        </div>

        <div className="mt-16 text-center">
          <p className="text-xs text-muted-foreground/50 max-w-md mx-auto leading-relaxed">
            "Perception is differential. We don't feel happy — we feel happier than before."
          </p>
        </div>
      </div>
    </footer>
  );
}
