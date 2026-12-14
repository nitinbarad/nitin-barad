'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import PrimaryButton from './PrimaryButton';
import { navLinks, siteConfig } from '../data/siteData';

function SplitTextWord({ label }) {
  return (
    <>
      {label.split('').map((ch, idx) => (
        <span
          key={`${ch}-${idx}`}
          className="split-char"
          style={{ transitionDelay: `${idx * 18}ms` }}
        >
          {ch === ' ' ? '\u00A0' : ch}
        </span>
      ))}
    </>
  );
}

export default function Header({ isHome = true }) {
  const [activeId, setActiveId] = useState('Hero-Section');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0);

      if (!isHome) {
        setActiveId('');
        return;
      }

      const sectionIds = navLinks.map((n) => n.id);
      const scrollY = y + 220;
      let current = 'Hero-Section';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHome]);

  return (
    <>
      <header className={`main-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container">
          <div className="header-main-box">
            <div className="header-logo-box">
              <Link href="/" className="header-logo-link w-inline-block">
                <div className="logo-text">
                  {siteConfig.brandFirst}{' '}
                  <span className="logo-span">{siteConfig.brandLast}</span>
                </div>
                <div className="theme-dot" />
              </Link>
            </div>

            <nav className="header-menu-box" aria-label="Primary Navigation">
              {navLinks.map((item) => {
                const href = isHome ? `#${item.id}` : item.href;
                const isCurrent = isHome && activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={href}
                    className={`header-menu-link w-inline-block ${
                      isCurrent ? 'w--current' : ''
                    }`}
                  >
                    <span className="header-menu" aria-label={item.label}>
                      <SplitTextWord label={item.label} />
                    </span>
                    <span className="header-menu-hover" aria-hidden="true">
                      <SplitTextWord label={item.label} />
                    </span>
                  </a>
                );
              })}
            </nav>

            <div className="header-btn-box">
              <div className="header-btn">
                <PrimaryButton href="/contact-us" label="Let's Talk" />
              </div>
              <button
                type="button"
                className="mobile-menu-btn"
                aria-label="Open navigation menu"
                onClick={() => setMenuOpen(true)}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  className="mobile-menu-icon"
                >
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              </button>
            </div>
          </div>
        </div>
        <div className="header-scroll-track" aria-hidden="true">
          <div
            className="header-scroll-progress"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </header>

      <div
        className={`mobile-menu-backdrop ${menuOpen ? 'is-open' : ''}`}
        onClick={() => setMenuOpen(false)}
      />
      <aside className={`mobile-menu ${menuOpen ? 'is-open' : ''}`} aria-hidden={!menuOpen}>
        <div className="mobile-logo-box">
          <Link
            href="/"
            className="header-logo-link w-inline-block"
            onClick={() => setMenuOpen(false)}
          >
            <div className="logo-text">
              {siteConfig.brandFirst}{' '}
              <span className="logo-span">{siteConfig.brandLast}</span>
            </div>
            <div className="theme-dot" />
          </Link>
          <button
            type="button"
            className="mobile-menu-close"
            aria-label="Close navigation menu"
            onClick={() => setMenuOpen(false)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <nav className="mobile-menu-list">
          {navLinks.map((item) => (
            <a
              key={item.id}
              href={isHome ? `#${item.id}` : item.href}
              className="mobile-menu-link"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <Link
            href="/contact-us"
            className="mobile-menu-link"
            onClick={() => setMenuOpen(false)}
          >
            Let&apos;s Talk
          </Link>
        </nav>
      </aside>
    </>
  );
}
