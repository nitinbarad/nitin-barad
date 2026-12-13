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
                  <p className="web-text">{project.tagline}</p>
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
                style={{ width: '100%', objectFit: 'cover' }}
              />
            </div>

            <div className="project-rich-text">
              <h3>Project Overview</h3>
              <p>
                This project was created to deliver a modern, purposeful digital experience
                that combines strong visual design with intuitive functionality. The goal
                was to create a website that communicates the brand clearly while giving
                visitors a smooth and engaging experience across every device.
              </p>
              <p>
                From the initial concept to the final implementation, every part of the
                project was carefully considered to create a consistent experience that
                feels polished, responsive, and aligned with the project&apos;s objectives.
              </p>

              <h3>The Challenge</h3>
              <p>
                The project required more than simply creating an attractive interface.
                The website needed to communicate the brand&apos;s personality, organize
                information clearly, and guide visitors naturally through the experience.
              </p>

              <h3>The Approach</h3>
              <p>
                I started by understanding the project&apos;s goals, target audience, content
                requirements, and overall visual direction. This helped establish a clear
                foundation for both the design and development process.
              </p>

              <h3>Design &amp; Experience</h3>
              <p>
                The interface focuses on creating a strong first impression while keeping
                navigation simple and intuitive. Responsive behavior was considered
                throughout so the layout adapts naturally across desktop, tablet, and
                mobile screen sizes.
              </p>

              <h3>Development</h3>
              <p>
                Once the design direction was established, the website was developed using
                a clean and scalable structure. Components, layouts, interactions, and
                responsive behavior were carefully implemented to maintain consistency.
              </p>

              <h3>Key Features</h3>
              <ul>
                <li>Responsive design across all screen sizes</li>
                <li>Clear and intuitive navigation</li>
                <li>Custom visual direction</li>
                <li>Structured content sections</li>
                <li>Interactive UI elements</li>
                <li>Smooth animations and transitions</li>
                <li>Optimized imagery and media</li>
                <li>SEO-friendly foundations</li>
              </ul>

              <h3>The Result</h3>
              <p>
                The final result is a polished digital experience that brings together the
                project&apos;s visual identity, content, and functionality in one cohesive
                website.
              </p>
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
                  <div className="work-inner">
                    <div className="bg overlay-bg" />
                    <div className="work-image-box">
                      <img src={item.image} alt={item.title} className="work-image" />
                    </div>
                    <div className="work-content">
                      <h4 className="work-title">{item.title}</h4>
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
