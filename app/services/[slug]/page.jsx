import { notFound } from 'next/navigation';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import SiteAnimations from '../../components/SiteAnimations';
import PrimaryButton from '../../components/PrimaryButton';
import TestimonialsSection from '../../components/TestimonialsSection';
import {
  ApproachSection,
  CtaSection,
  LoopSection,
  ServiceCardsList,
  SubpageHero,
} from '../../components/ReusableSections';
import { services } from '../../data/siteData';

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return { title: 'Service - Nitin Barad' };
  return {
    title: `${service.title} - Nitin Barad`,
    description: service.description,
  };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const related = services.filter((s) => s.slug !== service.slug);

  return (
    <div className="page-wrapper">
      <SiteAnimations />
      <Header isHome={false} />
      <main>
        <SubpageHero
          title={service.title}
          description={service.description}
        >
          <div style={{ marginTop: '12px' }}>
            <PrimaryButton href="/contact-us" label="Let's Talk" />
          </div>
        </SubpageHero>

        <section className="services-detail">
          <div className="container small">
            <div className="service-image-box parallax-image-wrap">
              <img
                src={service.image}
                alt={service.title}
                className="service-image parallax-image"
                style={{ width: '100%', maxHeight: '520px', objectFit: 'cover' }}
              />
            </div>

            <div className="service-rich-text">
              <h3>Service Overview</h3>
              <p>{service.details.intro}</p>

              {service.details.sections.map((sec) => (
                <div key={sec.heading}>
                  <h3>{sec.heading}</h3>
                  {sec.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                  {sec.bulletsTitle && <h5>{sec.bulletsTitle}</h5>}
                  {sec.bullets && (
                    <ul>
                      {sec.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section border-top">
          <div className="container">
            <div className="sectitle-wrap">
              <div className="section-title-box mb-zero">
                <div className="section-subtitle-box">
                  <p className="section-subtitle">Related Services</p>
                  <div className="section-sub-title-line" />
                </div>
                <h2 className="section-title">
                  From Concept to Launch
                  <span className="section-title-br">
                    I Build <span className="colored">Digital Experiences</span>
                  </span>
                </h2>
              </div>
            </div>
            <ServiceCardsList items={related} />
          </div>
        </section>

        <ApproachSection />
        <LoopSection />
        <TestimonialsSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
