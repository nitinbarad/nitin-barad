import Header from '../components/Header';
import Footer from '../components/Footer';
import SiteAnimations from '../components/SiteAnimations';
import { SubpageHero } from '../components/ReusableSections';

export const metadata = {
  title: 'Instructions - Nitin Barad',
};

const lenisSnippet = `const lenis = new Lenis({ duration: 1.4 });

lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);`;

const parallaxSnippet = `gsap.registerPlugin(ScrollTrigger);
gsap.utils.toArray(".parallax-image-wrap").forEach((wrap) => {
  const image = wrap.querySelector(".parallax-image");
  gsap.fromTo(
    image,
    { yPercent: -10 },
    {
      yPercent: 10,
      ease: "none",
      scrollTrigger: {
        trigger: wrap,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    }
  );
});`;

export default function InstructionsPage() {
  return (
    <div className="page-wrapper">
      <SiteAnimations />
      <Header isHome={false} />
      <main>
        <SubpageHero title="Instructions" />

        <section className="section">
          <div className="container small">
            <div style={{ marginBottom: '64px' }}>
              <h2 style={{ marginBottom: '20px' }}>Lenis Scroll</h2>
              <pre className="code-block-pre">
                <code>{lenisSnippet}</code>
              </pre>
            </div>

            <div>
              <h2 style={{ marginBottom: '20px' }}>Image Parallax</h2>
              <pre className="code-block-pre">
                <code>{parallaxSnippet}</code>
              </pre>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
