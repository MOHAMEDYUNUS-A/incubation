"use client";

import React, { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function GsapScrollProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    ScrollTrigger.config({
      ignoreMobileResize: true,
      autoRefreshEvents: "visibilitychange,DOMContentLoaded,load,resize",
    });

    const ctx = gsap.context(() => {
      const animateGroup = (
        selector: string,
        fromVars: gsap.TweenVars,
        duration = 0.42
      ) => {
        const els = document.querySelectorAll(selector);
        els.forEach((el) => {
          gsap.fromTo(el, fromVars, {
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
            duration,
            ease: "power3.out",
            force3D: true,
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              toggleActions: "play none none none",
              once: true,
            },
          });
        });
      };

      animateGroup('[data-gsap="fade-up"], [data-scroll="fade-up"], .scroll-fade-up', {
        opacity: 0,
        y: 18,
      });

      animateGroup('[data-gsap="reveal-left"], [data-scroll="reveal-left"], .scroll-reveal-left', {
        opacity: 0,
        x: -20,
      });

      animateGroup('[data-gsap="reveal-right"], [data-scroll="reveal-right"], .scroll-reveal-right', {
        opacity: 0,
        x: 20,
      });

      animateGroup(
        '[data-gsap="zoom-in"], [data-scroll="zoom-in"], .scroll-zoom-in',
        { opacity: 0, scale: 0.96 },
        0.38
      );

      animateGroup('[data-scroll="tilt-in"], .scroll-tilt-in', {
        opacity: 0,
        y: 20,
      });

      animateGroup('[data-gsap="heading"], .gsap-heading', {
        opacity: 0,
        y: 18,
      });

      animateGroup('[data-gsap="reveal-image"], .gsap-image-reveal', {
        opacity: 0,
        scale: 1.03,
      });

      const staggerGroups = document.querySelectorAll(
        '[data-gsap-group="stagger"], [data-scroll-group="stagger"], .scroll-stagger-group'
      );
      staggerGroups.forEach((group) => {
        const cards = group.querySelectorAll(
          '[data-gsap-item="card"], [data-scroll-item="card"], .scroll-card'
        );
        if (cards.length > 0) {
          gsap.fromTo(
            cards,
            { opacity: 0, y: 20, scale: 0.98 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.44,
              stagger: 0.06,
              ease: "power3.out",
              force3D: true,
              clearProps: "transform",
              scrollTrigger: {
                trigger: group,
                start: "top 90%",
                once: true,
              },
            }
          );
        }
      });
    });

    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, [pathname]);

  return <>{children}</>;
}
