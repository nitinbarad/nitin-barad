'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

export default function SiteAnimations() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({ duration: 1.4 });
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Subtle cursor spotlight across all spotlight-surface cards
    const handlePointerMove = (e) => {
      const card = e.target.closest?.('.spotlight-surface');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const ctx = gsap.context(() => {
      // Hero initial entrance
      gsap.from('.hero-entrance', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Hero hand-drawn lime wave draw-in
      const wavePath = document.querySelector('.hero-wave-path');
      if (wavePath && typeof wavePath.getTotalLength === 'function') {
        const len = wavePath.getTotalLength();
        gsap.fromTo(
          wavePath,
          { strokeDasharray: len, strokeDashoffset: len },
          {
            strokeDashoffset: 0,
            duration: 1.15,
            delay: 0.35,
            ease: 'power2.out',
          }
        );
      }

      gsap.from('.hero-info-icon-box', {
        scale: 0.88,
        y: 20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.14,
        delay: 0.25,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        onComplete: () => {
          // Gentle continuous studio float on floating stat cards
          gsap.utils.toArray('.hero-info-icon-box').forEach((card, i) => {
            gsap.to(card, {
              y: i % 2 === 0 ? -7 : 7,
              duration: 2.6 + i * 0.4,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut',
            });
          });
        },
      });

      // Parallax images matching Webflow Instructions
      gsap.utils.toArray('.parallax-image-wrap').forEach((wrap) => {
        const image = wrap.querySelector('.parallax-image');
        if (!image) return;
        gsap.fromTo(
          image,
          { yPercent: -10 },
          {
            yPercent: -1,
            ease: 'none',
            scrollTrigger: {
              trigger: wrap,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });

      // Skill progress bars fill on scroll
      const progressBox = document.querySelector('.progress-bar-box');
      if (progressBox) {
        const bars = gsap.utils.toArray('.progress-bar-line[data-percent]');
        bars.forEach((bar) => {
          const target = bar.getAttribute('data-percent') || '0';
          gsap.fromTo(
            bar,
            { width: '0%' },
            {
              width: `${target}%`,
              duration: 0.9,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: progressBox,
                start: 'top 92%',
                once: true,
              },
            }
          );
        });
      }

      // Fun Facts animated count-up
      gsap.utils.toArray('.count-number[data-count-target]').forEach((el) => {
        const raw = el.getAttribute('data-count-target') || '';
        const match = raw.match(/^(\d+)(.*)$/);
        if (!match) return;
        const endVal = parseInt(match[1], 10);
        const suffix = match[2] || '';
        const counter = { val: 0 };
        gsap.to(counter, {
          val: endVal,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(counter.val)}${suffix}`;
          },
          onComplete: () => {
            el.textContent = raw;
          },
        });
      });

      // Watch Video expanding center box width (36vw -> 56vw) matching Webflow IX3
      const collageTrigger = document.querySelector('.funfact-trigger');
      const centerBox = document.querySelector('.funfact-center-box.large-image');
      if (collageTrigger && centerBox && window.innerWidth > 767) {
        gsap.fromTo(
          centerBox,
          { width: '36vw', height: '76vh' },
          {
            width: '56vw',
            height: '84vh',
            ease: 'none',
            scrollTrigger: {
              trigger: collageTrigger,
              start: 'top top',
              end: 'bottom 110%',
              scrub: true,
            },
          }
        );
      }

      // Approach cards stagger reveal
      const processGrid = document.querySelector('.process-grid');
      if (processGrid) {
        const blocks = gsap.utils.toArray('.process-block');
        if (blocks.length) {
          gsap.from(blocks, {
            y: 36,
            opacity: 0,
            duration: 0.7,
            stagger: 0.12,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: processGrid,
              start: 'top 88%',
              once: true,
            },
          });
        }
      }

      // General fade-in-up elements
      gsap.utils.toArray('[data-animate="fade-in-up"]').forEach((el) => {
        gsap.from(el, {
          y: 26,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 95%',
            once: true,
          },
        });
      });

      requestAnimationFrame(() => ScrollTrigger.refresh());

      // Footer parallax reveal
      const footerInner = document.querySelector('[data-footer-parallax-inner]');
      const footerEl = document.querySelector('.main-footer');
      if (footerInner && footerEl) {
        gsap.fromTo(
          footerInner,
          { yPercent: -20 },
          {
            yPercent: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: footerEl,
              start: 'top bottom',
              end: 'bottom bottom',
              scrub: true,
            },
          }
        );
      }
    });

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return null;
}
