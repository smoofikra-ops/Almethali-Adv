import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'motion/react';
import { NationalDay96Watermark, NationalDayRibbons, NationalDaySideMotif } from './NationalDayMotifs';
import { NATIONAL_DAY_96_ENABLED } from './config';

/**
 * NationalDayStoryLayer
 * 
 * Provides a continuous, architectural background storytelling journey
 * throughout the entire page lifecycle from Hero -> Services -> Portfolio -> CTA -> Footer.
 * 
 * Guaranteed properties:
 * - pointer-events: none (cannot capture clicks)
 * - z-index: 0 (sits behind main interactive content; modals at z-[9000] are strictly above)
 * - Lightweight SVG and CSS gradients only (high FPS, no heavy canvas or particle loops)
 * - Responsive: stripped-down, non-overflowing version on mobile devices (360px - 430px)
 */
export default function NationalDayStoryLayer() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const ticking = useRef(false);

  useEffect(() => {
    // Check mobile screen
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();

    // Check reduced motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const motionListener = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', motionListener);

    // Scroll progress handler
    const handleScroll = () => {
      if (!ticking.current) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          const docHeight = document.documentElement.scrollHeight - window.innerHeight;
          const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;
          setScrollProgress(progress);
          ticking.current = false;
        });
        ticking.current = true;
      }
    };

    window.addEventListener('resize', checkMobile);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('resize', checkMobile);
      mediaQuery.removeEventListener('change', motionListener);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  if (!NATIONAL_DAY_96_ENABLED) return null;

  // Determine stage intensity across scroll
  // Hero (0 - 0.18): Strong campaign presence
  // Services (0.18 - 0.45): Quiet to maintain reading contrast
  // Middle (0.45 - 0.70): Subtle ambient storytelling
  // Portfolio (0.70 - 0.85): Atmospheric depth
  // Quote (0.85 - 0.95): Re-energized celebration
  // Footer (0.95 - 1.0): Gentle fadeout

  const isHeroStage = scrollProgress < 0.2;
  const isServicesStage = scrollProgress >= 0.2 && scrollProgress < 0.48;
  const isCtaStage = scrollProgress >= 0.82 && scrollProgress < 0.96;
  const isFooterStage = scrollProgress >= 0.96;

  // Subtle Y translation for desktop parallax if motion is permitted
  const parallaxOffset = prefersReducedMotion || isMobile ? 0 : Math.round(scrollProgress * -120);

  return (
    <div
      className="fixed inset-0 pointer-events-none select-none z-0 overflow-hidden"
      style={{ zIndex: 0 }}
      aria-hidden="true"
    >
      {/* 1. Atmospheric Ambient Gradient Lights */}
      {/* Top Emerald Aura (Hero / Introduction) */}
      <div
        className="absolute -top-32 right-[-10%] w-[650px] h-[650px] rounded-full blur-[140px] transition-opacity duration-1000"
        style={{
          background: 'radial-gradient(circle, rgba(0, 108, 53, 0.16) 0%, rgba(1, 65, 34, 0.08) 50%, transparent 70%)',
          opacity: isHeroStage ? 1 : isServicesStage ? 0.35 : 0.5,
          transform: `translateY(${parallaxOffset * 0.3}px)`,
        }}
      />

      {/* Top Left Desert Gold Aura */}
      <div
        className="absolute -top-20 left-[-5%] w-[550px] h-[550px] rounded-full blur-[130px] transition-opacity duration-1000"
        style={{
          background: 'radial-gradient(circle, rgba(212, 175, 55, 0.12) 0%, rgba(197, 160, 89, 0.05) 50%, transparent 70%)',
          opacity: isHeroStage ? 0.9 : 0.25,
          transform: `translateY(${parallaxOffset * 0.2}px)`,
        }}
      />

      {/* Mid-Page Atmospheric Pulse (Quote / CTA Section Glow) */}
      <div
        className="absolute bottom-20 left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full blur-[150px] transition-opacity duration-1000"
        style={{
          background: 'radial-gradient(circle, rgba(0, 108, 53, 0.14) 0%, rgba(212, 175, 55, 0.08) 40%, transparent 75%)',
          opacity: isCtaStage ? 1 : isFooterStage ? 0.2 : 0.15,
        }}
      />

      {/* 2. Desktop Flowing Topographic Ribbons (Hidden on mobile to prevent clutter) */}
      {!isMobile && (
        <div
          className="absolute inset-0 transition-opacity duration-1000"
          style={{
            opacity: isHeroStage ? 0.55 : isServicesStage ? 0.18 : 0.3,
            transform: `translateY(${parallaxOffset * 0.5}px)`,
          }}
        >
          <NationalDayRibbons stage={scrollProgress} />
        </div>
      )}

      {/* 3. Recurring Watermark 96 (Controlled position, low opacity, desktop-prioritized) */}
      {!isMobile && (
        <div
          className="absolute right-6 2xl:right-16 top-[18vh] w-[380px] lg:w-[460px] transition-all duration-1000"
          style={{
            opacity: isHeroStage ? 0.7 : isServicesStage ? 0.2 : isCtaStage ? 0.5 : 0.25,
            transform: `translateY(${parallaxOffset * 0.4}px)`,
          }}
        >
          <NationalDay96Watermark />
        </div>
      )}

      {/* Secondary subtle left watermark for middle page transition */}
      {!isMobile && (
        <div
          className="hidden xl:block absolute left-8 top-[55vh] w-[340px] transition-all duration-1000"
          style={{
            opacity: isServicesStage ? 0.15 : isCtaStage ? 0.35 : 0.2,
            transform: `translateY(${parallaxOffset * 0.25}px)`,
          }}
        >
          <NationalDay96Watermark />
        </div>
      )}

      {/* 4. Desktop Margin Storytelling Motifs */}
      {!isMobile && (
        <>
          <NationalDaySideMotif side="right" />
          <NationalDaySideMotif side="left" />
        </>
      )}

      {/* 5. Clean Footer Transition Blend */}
      {/* Ensures the background seamlessly fades into the corporate navy footer without hard cuts */}
      <div
        className="absolute bottom-0 inset-x-0 h-36 bg-gradient-to-t from-corporate-navy via-corporate-navy/60 to-transparent transition-opacity duration-700 pointer-events-none"
        style={{ opacity: isFooterStage ? 0.95 : 0 }}
      />
    </div>
  );
}
