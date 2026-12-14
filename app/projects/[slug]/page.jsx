import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import SiteAnimations from '../../components/SiteAnimations';
import {
  CtaSection,
  FunFactsSection,
  LoopSection,
} from '../../components/ReusableSections';
import { projects } from '../../data/siteData';

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: 'Project - Nitin Barad' };
  return {
    title: `${project.title} - Nitin Barad`,
    description: project.tagline,
  };
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const related = projects.filter((p) => p.slug !== project.slug).slice(0, 2);

  return (
    <div className="page-wrapper">
      <SiteAnimations />
      <Header isHome={false} />
      <main>
        <section className="page-section">
          <div className="bg bg-one" />
          <div className="bg overlay" />
          <div className="container" style={{ zIndex: 3, position: 'relative' }}>
            <div className="sectitle-wrap" style={{ marginBottom: 0 }}>
              <div>
                <h1 className="page-title" style={{ textAlign: 'left', fontSize: 'var(--_font-size---project-detail-title)' }}>
                  {project.title}
                </h1>
                <p className="section-text">{project.tagline}</p>
              </div>
              <div className="project-info-grid">
                <div className="project-info-item">
                  <p className="service">Service:</p>
                  <p className="web-text">{project.serviceType || 'Custom Web Development'}</p>
                </div>
                <div className="project-info-item">
                  <p className="service">Industry:</p>
                  <p className="web-text">{project.industry}</p>
                </div>
                <div className="project-info-item">
                  <p className="service">Year:</p>
                  <p className="web-text">{project.year}</p>
                </div>
                <div className="project-info-item">
                  <p className="service">View Live:</p>
                  <Link href="/contact-us" className="colored">
                    {project.title}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="project-detail-section">
          <div className="container small">
            <div className="service-image-box parallax-image-wrap">
              <img
                src={project.image}
                alt={project.title}
                className="project-image parallax-image"
              />
            </div>

            <div className="project-rich-text">
              <h3>Project Overview</h3>
              <p>{project.overview}</p>

              <h3>The Challenge</h3>
              <p>{project.challenge}</p>

              <h3>Architecture &amp; Approach</h3>
              <p>{project.approach}</p>

              <h3>Key Deliverables</h3>
              <ul>
                {(project.features || []).map((feat) => (
                  <li key={feat}>{feat}</li>
                ))}
              </ul>

              <h3>The Result</h3>
              <p>{project.result}</p>
            </div>
          </div>
        </section>

        <section className="section border-top">
          <div className="container">
            <div className="section-title-box works">
              <div className="section-subtitle-box">
                <p className="section-subtitle">My Portfolio</p>
                <div className="section-sub-title-line" />
              </div>
              <h2 className="section-title">
                Related Works That <span className="colored">Speak</span> for Themselves
              </h2>
            </div>

            <div className="works-grid">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/projects/${item.slug}`}
                  className="work-block w-inline-block"
                >
                  <div className="block-stroke-box">
                    <div className="block-stroke stroke" />
                  </div>
                  <div className="work-inner spotlight-surface">
                    <div className="bg overlay-bg" />
                    <div className="work-image-box">
                      <img src={item.image} alt={item.title} className="work-image" />
                      <span className="work-hover-pill" aria-hidden="true">
                        View Case Study ↗
                      </span>
                    </div>
                    <div className="work-content">
                      <div className="work-meta-row">
                        <h4 className="work-title">{item.title}</h4>
                        <span className="work-year-tag">{item.industry}</span>
                      </div>
                      <p className="work-text">{item.tagline}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <FunFactsSection />
        <LoopSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
