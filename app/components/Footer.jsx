import Link from 'next/link';
import { siteConfig } from '../data/siteData';

export default function Footer() {
  return (
    <footer className="main-footer">
      <div data-footer-parallax-inner className="footer-inner">
        <div className="container">
          <div className="footer-logo-box">
            <div className="footer-logo-text">
              {siteConfig.brandFirst}{' '}
              <span className="logo-span">{siteConfig.brandLast} </span>
            </div>
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="footer-logo-dot w-inline-block"
              aria-label="Instagram"
            >
              <img
                src="/images/instagram.avif"
                alt="Instagram"
                className="foteter-logo-icon"
              />
            </a>
          </div>

          <div className="copyright-box">
            <p className="copyright-text">
              © Copyright -{' '}
              <Link href="/" className="copyright-link">
                {siteConfig.brandFull}
              </Link>{' '}
              | Creative Web Designer &amp; Developer
            </p>
            <div className="footer-link-box">
              <Link href="/licenses" className="footer-link">
                Licenses
              </Link>
              <Link href="/changelog" className="footer-link">
                Changelog
              </Link>
              <Link href="/style-guide" className="footer-link">
                Style Guide
              </Link>
              <Link href="/instructions" className="footer-link">
                Instructions
              </Link>
            </div>
          </div>
        </div>
        <div data-footer-parallax-dark className="bg footer-layer" />
      </div>
    </footer>
  );
}
