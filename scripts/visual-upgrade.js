/**
 * CINEMATIC MOTION & SCROLL STORYTELLING ENGINE (GSAP + ScrollTrigger)
 * Branded Preloader • Scroll Progress Bar • Clip-Path Image Reveals
 * Smart Mobile Sticky Booking CTA • Prefers-Reduced-Motion Compliant
 * Advance Dermatology & Laser Medical Center — Dr. Nita Patel, MD
 */

(function () {
  'use strict';

  const MotionState = {
    hasReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    preloaderDone: false,
    cleanupFns: []
  };

  /* --------------------------------------------------------------------------
     1. BRANDED CINEMATIC PRELOADER (Fast, Non-Blocking, Failsafe)
     -------------------------------------------------------------------------- */
  function runPreloader() {
    const pre = document.getElementById('cinematic-preloader');
    const fill = document.getElementById('preloader-fill');
    if (!pre || MotionState.preloaderDone) return;

    const finish = () => {
      if (MotionState.preloaderDone) return;
      MotionState.preloaderDone = true;
      pre.classList.add('is-done');
      try { sessionStorage.setItem('np_intro_seen', '1'); } catch (e) {}
      setTimeout(() => { pre.style.display = 'none'; }, 580);
    };

    if (MotionState.hasReducedMotion || pre.style.display === 'none') {
      finish();
      return;
    }

    requestAnimationFrame(() => {
      if (fill) fill.style.width = '100%';
    });

    const timer = setTimeout(finish, 680);
    window.addEventListener('load', () => {
      clearTimeout(timer);
      setTimeout(finish, 420);
    }, { once: true });

    // Hard failsafe so visitor is never blocked
    setTimeout(finish, 1200);
  }

  /* --------------------------------------------------------------------------
     2. TOP SCROLL PROGRESS BAR & SMART MOBILE STICKY CTA
     -------------------------------------------------------------------------- */
  function updateScrollChromes() {
    const bar = document.getElementById('scroll-progress-bar');
    if (bar) {
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, (window.scrollY / max) * 100));
      bar.style.width = `${pct.toFixed(2)}%`;
    }

    const sticky = document.getElementById('mobile-sticky-cta');
    if (sticky) {
      const hash = (window.location.hash || '#home').replace('#', '').split('/')[0];
      const suppressedRoute = ['booking', 'contact', 'admin', 'patient-portal'].includes(hash);
      const drawerOpen = document.getElementById('mobile-drawer')?.classList.contains('open');
      const nitaOpen = document.getElementById('nita-modal')?.classList.contains('open');
      const footer = document.querySelector('.site-footer');
      const footerNear = footer ? footer.getBoundingClientRect().top < window.innerHeight - 20 : false;
      const pastHero = window.scrollY > 360;

      const show = !suppressedRoute && !drawerOpen && !nitaOpen && !footerNear && pastHero;
      sticky.classList.toggle('is-visible', !!show);
    }
  }

  window.addEventListener('scroll', updateScrollChromes, { passive: true });
  window.addEventListener('hashchange', updateScrollChromes);

  /* --------------------------------------------------------------------------
     3. CLEANUP & ROUTE-LEVEL GSAP + SCROLLTRIGGER CHOREOGRAPHY
     -------------------------------------------------------------------------- */
  window.disposeVisualUpgrades = function () {
    MotionState.cleanupFns.forEach(fn => { try { fn(); } catch (e) {} });
    MotionState.cleanupFns = [];
    if (window.ScrollTrigger) {
      ScrollTrigger.getAll().forEach(st => st.kill());
    }
  };

  window.applyVisualUpgrades = function () {
    updateScrollChromes();
    if (!window.gsap || MotionState.hasReducedMotion) return;

    if (window.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
    }

    const isDesktop = window.innerWidth > 900;

    // A. Hero Staggered Typography & Portrait Clip-Path Reveal
    const heroLeft = document.querySelector('.hero-animate-left');
    const heroPortrait = document.querySelector('.hero-portrait-media');
    const heroFrame = document.querySelector('.hero-animate-right');

    if (heroLeft) {
      gsap.fromTo(heroLeft.children,
        { opacity: 0, y: isDesktop ? 20 : 12 },
        { opacity: 1, y: 0, duration: isDesktop ? 0.78 : 0.55, stagger: 0.08, ease: 'power3.out', clearProps: 'transform,opacity' }
      );
    }

    if (heroPortrait) {
      gsap.fromTo(heroPortrait,
        { clipPath: 'inset(0 0 100% 0)' },
        { clipPath: 'inset(0 0 0% 0)', duration: isDesktop ? 0.95 : 0.65, ease: 'power3.inOut', delay: 0.1, clearProps: 'clipPath' }
      );
      const portraitImg = heroPortrait.querySelector('img');
      if (portraitImg) {
        gsap.fromTo(portraitImg,
          { scale: 1.07 },
          { scale: 1.0, duration: isDesktop ? 1.1 : 0.75, ease: 'power2.out', delay: 0.1, clearProps: 'transform' }
        );
      }
    } else if (heroFrame) {
      gsap.fromTo(heroFrame,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', clearProps: 'transform,opacity' }
      );
    }

    if (!window.ScrollTrigger) return;

    // B. Scroll-Triggered Editorial Section Reveals (Never start at opacity 0 so fast jumps never strand hidden content)
    document.querySelectorAll('.reveal-section').forEach(sec => {
      gsap.fromTo(sec,
        { opacity: 0.9, y: isDesktop ? 16 : 10 },
        {
          opacity: 1,
          y: 0,
          duration: isDesktop ? 0.62 : 0.45,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sec,
            start: 'top 95%',
            once: true,
            onLeave: () => gsap.set(sec, { opacity: 1, y: 0 })
          }
        }
      );
    });

    // C. Premium Clip-Path Image Reveals across Editorial Frames
    document.querySelectorAll('.editorial-image-frame').forEach(frame => {
      const img = frame.querySelector('img');
      if (!img) return;
      gsap.fromTo(img,
        { clipPath: 'inset(6% 0 10% 0)', scale: 1.05 },
        {
          clipPath: 'inset(0% 0 0% 0)',
          scale: 1.0,
          duration: isDesktop ? 0.85 : 0.55,
          ease: 'power3.out',
          clearProps: 'clipPath,transform',
          scrollTrigger: {
            trigger: frame,
            start: 'top 94%',
            once: true
          }
        }
      );
    });

    // D. Staggered Treatment & Discipline Cards (Desktop)
    if (isDesktop) {
      document.querySelectorAll('.discipline-grid, .cards-grid-3, .cards-grid-2').forEach(grid => {
        const children = Array.from(grid.children);
        if (!children.length) return;
        gsap.fromTo(children,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.56,
            stagger: 0.06,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: grid,
              start: 'top 88%',
              once: true
            }
          }
        );
      });

      // Subtle Parallax Depth on Clinic Frames
      document.querySelectorAll('.parallax-frame img').forEach(img => {
        gsap.fromTo(img,
          { y: 12 },
          {
            y: -12,
            ease: 'none',
            scrollTrigger: {
              trigger: img,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.45
            }
          }
        );
      });
    }

    setTimeout(() => {
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    }, 180);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', runPreloader);
  } else {
    runPreloader();
  }
})();
