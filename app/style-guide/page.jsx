import Header from '../components/Header';
import Footer from '../components/Footer';
import SiteAnimations from '../components/SiteAnimations';
import PrimaryButton from '../components/PrimaryButton';
import { SubpageHero } from '../components/ReusableSections';

export const metadata = {
  title: 'Style Guide - Nitin Barad',
};

export default function StyleGuidePage() {
  return (
    <div className="page-wrapper">
      <SiteAnimations />
      <Header isHome={false} />
      <main>
        <SubpageHero title="Style Guides" />

        <section className="style-guide-section">
          <div className="container">
            <div className="style-guide-single">
              <div className="style-guide-top-title">Color</div>
              <div className="color-guide-wrap">
                <div className="color-guide-single">#C6FF2E</div>
                <div className="color-guide-single _2">#D8FF63</div>
              </div>
            </div>

            <div className="style-guide-single">
              <div className="style-guide-top-title">Text Style</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <h1>H1 Heading - Merriweather | 56px / 140%</h1>
                <h2>H2 Heading - Merriweather | 48px / 120%</h2>
                <h3>H3 Heading - Merriweather | 34px / 120%</h3>
                <h4>H4 Heading - Merriweather | 24px / 120%</h4>
                <h5>H5 Heading - Merriweather | 20px / 120%</h5>
                <h6>H6 Heading - Merriweather | 18px / 120%</h6>
                <p>
                  Paragraph - Inter | 16px Font-Size / 160% Line-Height / Regular
                </p>
              </div>
            </div>

            <div className="style-guide-single border-none">
              <div className="style-guide-top-title">Buttons</div>
              <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
                <PrimaryButton href="/contact-us" label="Button 01" />
                <PrimaryButton href="/contact-us" label="Button 02" variant="secondary" />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
