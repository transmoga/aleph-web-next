"use client";

import React from "react"

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface TextBlockProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

function TextBlock({ children, className = "", delay = 0 }: TextBlockProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { 
          opacity: 0, 
          y: 60,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 85%",
            end: "top 50%",
            toggleActions: "play none none reverse",
          },
          delay
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function ManifestoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate the vertical line
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end: "bottom 30%",
            scrub: 1,
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-32 md:py-48 px-6">
      {/* Decorative line */}
      <div 
        ref={lineRef}
        className="absolute left-1/2 top-0 w-px h-full bg-gradient-to-b from-transparent via-border to-transparent origin-top"
      />

      <div className="max-w-3xl mx-auto space-y-32 md:space-y-48">
        <TextBlock className="text-center">
          <p className="text-2xl md:text-3xl lg:text-4xl text-foreground leading-snug tracking-tight">
            {"You've watched a rough cut and "}
            <span className="text-foreground font-medium">known</span>
            {" something was wrong —"}
          </p>
          <p className="text-2xl md:text-3xl lg:text-4xl text-muted-foreground leading-snug tracking-tight mt-6">
            but couldn't <span className="font-serif italic">name</span> it.
          </p>
        </TextBlock>

        <TextBlock className="space-y-8 md:space-y-10 text-center">
          <p className="text-xl md:text-2xl lg:text-3xl text-foreground/70 leading-snug">
            Scenes that were <span className="text-foreground">"correct"</span> but <span className="font-serif italic text-foreground/50">lifeless</span>.
          </p>
          <p className="text-xl md:text-2xl lg:text-3xl text-foreground/70 leading-snug">
            Structure that checked every box but didn't <span className="font-serif italic text-foreground/50">breathe</span>.
          </p>
          <p className="text-xl md:text-2xl lg:text-3xl text-foreground/70 leading-snug">
            An ending that closed but never <span className="font-serif italic text-foreground/50">resolved</span>.
          </p>
        </TextBlock>

        <TextBlock className="text-center">
          <p className="text-2xl md:text-3xl lg:text-4xl text-foreground leading-relaxed font-serif italic">
            The craft was there.
          </p>
          <p className="text-2xl md:text-3xl lg:text-4xl text-foreground leading-relaxed font-serif italic mt-2">
            The physics wasn't.
          </p>
        </TextBlock>
      </div>
    </section>
  );
}
