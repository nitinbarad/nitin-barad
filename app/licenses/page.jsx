import Header from '../components/Header';
import Footer from '../components/Footer';
import SiteAnimations from '../components/SiteAnimations';
import { SubpageHero } from '../components/ReusableSections';

export const metadata = {
  title: 'Licenses - Nitin Barad',
};

const galleryAssets = [
  '/images/hero-nitin.jpg',
  '/images/about-nitin.jpg',
  '/images/service-branding.jpg',
  '/images/service-dev.jpg',
  '/images/project-fitfuel.jpg',
  '/images/project-nexora.jpg',
];

export default function LicensesPage() {
  return (
    <div className="page-wrapper">
      <SiteAnimations />
      <Header isHome={false} />
      <main>
        <SubpageHero title="License" />

        <section className="license-section">
          <div className="container">
            <div style={{ marginBottom: '60px' }}>
              <h2 className="license-title">Visual Assets &amp; Media</h2>
              <p className="license-details">
                All custom portraits and studio imagery feature Nitin Barad, styled
                exclusively for this portfolio alongside curated mockups and geometric
                icons.
              </p>
              <div className="license-img-grid">
                {galleryAssets.map((src, i) => (
                  <img key={i} src={src} alt="" className="license-img" />
                ))}
              </div>
            </div>

            <div style={{ marginBottom: '60px' }}>
              <h2 className="license-title">Typography</h2>
              <p className="license-details">
                This portfolio pairs Merriweather (Display Serif), Inter (Body UI Sans),
                Sora, Bebas Neue, Big Shoulders, and Monasans Expanded.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
