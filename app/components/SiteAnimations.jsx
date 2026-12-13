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

      gsap.from('.hero-info-icon-box', {
        scale: 0.88,
        y: 20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.14,
        delay: 0.25,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Parallax images matching Webflow Instructions
      gsap.utils.toArray('.parallax-image-wrap').forEach((wrap) => {
        const image = wrap.querySelector('.parallax-image');
        if (!image) return;
        gsap.fromTo(
          image,
          { yPercent: -10 },
          {
            yPercent: 10,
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

      // General fade-in-up elements (trigger reliably and never leave visible items hidden)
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
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return null;
}
