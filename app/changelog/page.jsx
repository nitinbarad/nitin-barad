import Header from '../components/Header';
import Footer from '../components/Footer';
import SiteAnimations from '../components/SiteAnimations';
import { SubpageHero } from '../components/ReusableSections';

export const metadata = {
  title: 'Changelog - Nitin Barad',
};

const updates = [
  'Initial release with dark studio aesthetic & #C6FF2E accent palette',
  'Custom Nitin Barad studio portraits integrated across Hero, About & Video sections',
  'Lenis smooth scrolling synchronized with GSAP ScrollTrigger parallax',
  'Interactive portfolio filter tabs, expanding collage & FAQ accordions',
  'Full responsive support across desktop, tablet, and mobile viewports',
];

export default function ChangelogPage() {
  return (
    <div className="page-wrapper">
      <SiteAnimations />
      <Header isHome={false} />
      <main>
        <SubpageHero title="Changelog" />

        <section className="section-changelog">
          <div className="container">
            <div className="changelog-content-single">
              <div style={{ minWidth: '160px' }}>
                <p style={{ textTransform: 'uppercase', fontWeight: 600 }}>SEPT 06, 2026</p>
              </div>
              <div className="changelog-content-right">
                <div className="changelog-content-version">V 1.0</div>
                {updates.map((u) => (
                  <div key={u} className="changelog-list">
                    <div className="changelog-list-icon" />
                    <p style={{ marginBottom: 0, color: 'var(--text-secondary)' }}>{u}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
