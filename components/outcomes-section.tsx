"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const products = [
  {
    name: "Aleph: Studio",
    tagline: "For Studios",
    description: "Narrative and production intelligence that helps studios greenlight, scope, and deliver films with lower creative and financial risk.",
    icon: "◈",
    accent: "from-amber-500/20 to-transparent",
  },
  {
    name: "Aleph: Auteur",
    tagline: "For Directors",
    description: "A private intelligence for directors to test, protect, and clarify the coherence of their film before compromise begins.",
    icon: "◇",
    accent: "from-zinc-400/20 to-transparent",
  },
  {
    name: "Aleph: Model",
    tagline: "The Architecture",
    description: "A long-horizon narrative reasoning model that simulates whole-film coherence, causality, and intent across time, enabling early certainty before irreversible decisions are made.",
    icon: "△",
    accent: "from-stone-500/20 to-transparent",
    subtitle: "Echad",
  },
];

export function OutcomesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const productRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Product cards stagger
      productRefs.current.forEach((el, i) => {
        if (!el) return;
        
        gsap.fromTo(
          el,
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
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
            delay: i * 0.15
          }
        );

        // Enhanced hover effects
        const glowEl = el.querySelector('.product-glow');
        const iconEl = el.querySelector('.product-icon');
        const borderEl = el.querySelector('.product-border');
        
        el.addEventListener('mouseenter', () => {
          gsap.to(glowEl, { opacity: 1, duration: 0.5, ease: 'power2.out' });
          gsap.to(iconEl, { scale: 1.1, opacity: 1, duration: 0.4, ease: 'power2.out' });
          gsap.to(borderEl, { opacity: 1, duration: 0.4, ease: 'power2.out' });
        });
        
        el.addEventListener('mouseleave', () => {
          gsap.to(glowEl, { opacity: 0, duration: 0.4, ease: 'power2.in' });
          gsap.to(iconEl, { scale: 1, opacity: 0.5, duration: 0.3, ease: 'power2.out' });
          gsap.to(borderEl, { opacity: 0, duration: 0.3, ease: 'power2.in' });
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-32 md:py-48 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div ref={headerRef} className="text-center mb-20 md:mb-28">
          <p className="text-[11px] tracking-[0.4em] text-muted-foreground uppercase mb-6">
            The Platform
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-foreground font-medium tracking-tight">
            Three products. One physics.
          </h2>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {products.map((product, i) => (
            <div
              key={product.name}
              ref={(el) => { productRefs.current[i] = el; }}
              className="group relative cursor-default"
            >
              {/* Card container */}
              <div className="relative h-full p-8 lg:p-10 bg-card/30 backdrop-blur-sm border border-border/30 overflow-hidden">
                
                {/* Animated border glow */}
                <div className="product-border absolute inset-0 opacity-0 pointer-events-none">
                  <div className="absolute inset-0 border border-foreground/20" />
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-foreground/40 to-transparent" />
                </div>
                
                {/* Background glow on hover */}
                <div className={`product-glow absolute inset-0 opacity-0 bg-gradient-to-b ${product.accent} pointer-events-none`} />
                
                {/* Number indicator */}
                <div className="absolute top-6 right-6 lg:top-8 lg:right-8">
                  <span className="text-[10px] tracking-[0.2em] text-muted-foreground/50 font-mono">
                    0{i + 1}
                  </span>
                </div>
                
                {/* Icon */}
                <div className="product-icon text-2xl text-foreground/50 mb-8 transition-all duration-300">
                  {product.icon}
                </div>
                
                {/* Tagline */}
                <p className="text-[10px] tracking-[0.35em] text-muted-foreground uppercase mb-4">
                  {product.tagline}
                </p>
                
                {/* Product Name */}
                <h3 className="font-display text-xl lg:text-2xl text-foreground font-medium mb-2 tracking-tight">
                  {product.name}
                </h3>
                
                {/* Subtitle if exists */}
                {product.subtitle && (
                  <p className="text-xs text-muted-foreground/70 italic mb-5">
                    {product.subtitle}
                  </p>
                )}
                
                {/* Divider line */}
                <div className="w-8 h-px bg-border/60 mb-5 group-hover:w-12 group-hover:bg-foreground/30 transition-all duration-500" />
                
                {/* Description */}
                <p className="text-sm text-muted-foreground leading-[1.7] tracking-wide">
                  {product.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
