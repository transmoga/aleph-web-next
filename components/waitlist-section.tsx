"use client";

import React from "react";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { supabase } from "@/lib/supabase";

gsap.registerPlugin(ScrollTrigger);

export function WaitlistSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const audienceRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        formRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          }
        }
      );

      gsap.fromTo(
        audienceRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: audienceRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
          delay: 0.2
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    setErrorMessage("");

    try {
      const { error } = await supabase.from("waitlist").insert({ email });

      if (error) {
        // Handle duplicate email
        if (error.code === "23505") {
          throw new Error("You're already on the list!");
        }
        throw new Error(error.message);
      }

      setStatus("success");
      setEmail("");
      
      // Animate success state
      gsap.to(formRef.current, {
        opacity: 0,
        y: -20,
        duration: 0.4,
        onComplete: () => {
          gsap.fromTo(
            formRef.current,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.4 }
          );
        }
      });
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error ? error.message : "Failed to join waitlist"
      );
    }
  };

  return (
    <section ref={sectionRef} className="relative py-32 md:py-48 px-6">
      <div className="max-w-xl mx-auto text-center">
        <form 
          ref={formRef} 
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          {status === "success" ? (
            <div className="py-8 animate-in fade-in duration-500">
              <div className="w-10 h-10 border border-foreground/20 flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-5 h-5 text-foreground"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <p className="text-xl text-foreground">
                Thank you.
              </p>
              <p className="text-muted-foreground mt-2">
                We'll be in touch when it's your turn.
              </p>
            </div>
          ) : status === "error" ? (
            <div className="py-8 animate-in fade-in duration-500">
              <p className="text-sm text-red-500 mb-4">
                {errorMessage}
              </p>
              <Button
                type="button"
                onClick={() => setStatus("idle")}
                className="h-12 px-8 bg-foreground text-background hover:bg-foreground/90 text-xs tracking-[0.2em] uppercase font-medium"
              >
                Try Again
              </Button>
            </div>
          ) : (
            <>
              <div className="flex flex-col sm:flex-row gap-4">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={status === "loading"}
                  className="flex-1 bg-secondary border-border text-foreground placeholder:text-muted-foreground h-14 px-6 text-base disabled:opacity-50"
                />
                <Button 
                  type="submit"
                  disabled={status === "loading"}
                  className="h-14 px-8 bg-foreground text-background hover:bg-foreground/90 text-base font-normal tracking-wide disabled:opacity-50"
                >
                  {status === "loading" ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                      <span>Processing</span>
                    </span>
                  ) : (
                    "Get Early Access"
                  )}
                </Button>
              </div>
              <p className="text-sm text-muted-foreground">
                Limited invites. Directors and editors first.
              </p>
            </>
          )}
        </form>

        <div ref={audienceRef} className="mt-24 space-y-6">
          <p className="text-sm tracking-[0.2em] text-muted-foreground uppercase">
            Built for
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {["Directors", "Editors", "Writers"].map((role) => (
              <span 
                key={role}
                className="px-4 py-2 border border-border text-sm text-muted-foreground"
              >
                {role}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
