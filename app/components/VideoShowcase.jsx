'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { siteConfig } from '../data/siteData';

export default function VideoShowcase() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <section className="section border-top overflow-visible">
      <img src="/images/bg-star.svg" alt="" className="bg-star" />
      <div className="container">
        <div className="section-title-box video" data-animate="fade-in-up">
          <div className="section-subtitle-box center">
            <div className="section-sub-title-line" />
            <p className="section-subtitle">Watch Video</p>
            <div className="section-sub-title-line" />
          </div>
          <h2 className="section-title">
            Where <span className="colored">Ideas </span>Come to Life
          </h2>
          <p className="section-text video">
            We turn bold ideas into meaningful digital experiences. From strategy to
            development, we create solutions that connect brands with people.
          </p>
        </div>
      </div>

      <div className="funfact-outer-wrapper">
        <div className="funfact-outer-box">
          <div className="funfact-image-list">
            <div className="funfact-left-box">
              <div className="funfact-image-box hide-sm">
                <img
                  src="/images/collage-0.avif"
                  alt="Creative studio wall"
                  className="funfact-image-two _1"
                />
              </div>
              <div className="funfact-image-group">
                <div className="funfact-image-box two">
                  <img
                    src="/images/collage-1.avif"
                    alt="Dark laptop workspace"
                    className="funfact-image"
                  />
                </div>
                <div className="funfact-image-box two">
                  <img
                    src="/images/collage-2.avif"
                    alt="Studio corner"
                    className="funfact-image"
                  />
                </div>
              </div>
            </div>

            <div className="funfact-center-box large-image">
              <img
                src="/images/video-center-nitin.jpg"
                alt="Nitin Barad in creative studio"
                className="funfact-main-image"
              />
              <button
                type="button"
                className="video-lightbox"
                aria-label="Play studio video"
                onClick={() => setOpen(true)}
              >
                <img src="/images/play-icon.avif" alt="" className="video-icon" />
              </button>
            </div>

            <div className="funfact-right-box">
              <div className="funfact-image-group">
                <div className="funfact-image-box two">
                  <img
                    src="/images/collage-3.avif"
                    alt="Wireframe notebook desk"
                    className="funfact-image"
                  />
                </div>
                <div className="funfact-image-box two">
                  <img
                    src="/images/collage-4.avif"
                    alt="Design Develop Deliver laptop"
                    className="funfact-image"
                  />
                </div>
              </div>
              <div className="funfact-image-box hide-sm">
                <img
                  src="/images/collage-5.avif"
                  alt="Design that connects desk"
                  className="funfact-image-two"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="funfact-trigger" />
      </div>

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="video-modal-overlay"
            role="dialog"
            aria-modal="true"
            onClick={() => setOpen(false)}
          >
            <button
              type="button"
              className="video-modal-close"
              aria-label="Close video"
              onClick={() => setOpen(false)}
            >
              ✕
            </button>
            <div className="video-modal-frame" onClick={(e) => e.stopPropagation()}>
              <iframe
                src={siteConfig.videoUrl}
                title="Studio Showcase Video"
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
                style={{ width: '100%', height: '100%', border: 0 }}
              />
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
