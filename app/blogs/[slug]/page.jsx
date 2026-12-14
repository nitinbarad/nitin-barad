import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import SiteAnimations from '../../components/SiteAnimations';
import { QuoteDoubleIcon } from '../../components/SvgIcons';
import { CtaSection, SubpageHero } from '../../components/ReusableSections';
import { blogs } from '../../data/siteData';

export function generateStaticParams() {
  return blogs.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = blogs.find((b) => b.slug === slug);
  if (!post) return { title: 'Blog - Nitin Barad' };
  return {
    title: `${post.title} - Nitin Barad`,
    description: post.excerpt,
  };
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const post = blogs.find((b) => b.slug === slug);
  if (!post) notFound();

  const related = blogs.filter((b) => b.slug !== post.slug);

  return (
    <div className="page-wrapper">
      <SiteAnimations />
      <Header isHome={false} />
      <main>
        <SubpageHero subtitle={post.fullDate} title={post.title} />

        <section className="blog-detail">
          <div className="container small">
            <div className="blog-detail-image-box parallax-image-wrap">
              <img
                src={post.image}
                alt={post.title}
                className="blog-detail-image parallax-image"
              />
            </div>

            <div className="blog-rich-text">
              <h3>{post.details?.leadHeading || 'Engineering Modern Digital Products'}</h3>
              <p>{post.details?.leadParagraph}</p>

              <h3>{post.details?.midHeading || 'Architecture, Speed & Usability'}</h3>
              <p>{post.details?.midParagraph}</p>

              <div className="blog-detail-image-box _2">
                <img src="/images/service-webapps.jpg" alt="Custom web application UI" className="blog-detail-image _2" />
                <img src="/images/service-optimization.jpg" alt="Core Web Vitals speed optimization" className="blog-detail-image _2" />
              </div>

              <div className="blog-author-box">
                <QuoteDoubleIcon className="blog-quote-icon" />
                <p className="blog-author-text">
                  {post.details?.quote ||
                    'Clean engineering and intentional UI/UX design work together—when architecture is solid, every interaction feels effortless and conversion follows naturally.'}
                </p>
                <p className="colored" style={{ marginBottom: 0 }}>
                  Nitin Barad
                </p>
              </div>

              <h3>Key Takeaways</h3>
              <ul>
                {(post.details?.bullets || []).map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>

              <h3>Final Thoughts</h3>
              <p>{post.details?.closingParagraph}</p>
            </div>
          </div>
        </section>

        <section className="section border-top">
          <div className="container">
            <div className="section-title-box">
              <div className="section-subtitle-box">
                <p className="section-subtitle">Related Blogs</p>
                <div className="section-sub-title-line" />
              </div>
              <h2 className="section-title">
                Latest <span className="colored">insights</span> on design &amp;
                development.
              </h2>
            </div>

            <div className="blog-cms">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blogs/${item.slug}`}
                  className="blog-box w-inline-block"
                >
                  <div className="block-stroke-box">
                    <div className="block-stroke stroke" />
                  </div>
                  <div className="blog-inner spotlight-surface">
                    <div className="bg overlay-bg" />
                    <div className="blog-image-box">
                      <img src={item.image} alt={item.title} className="blog-image" />
                      <div className="blog-category">{item.category}</div>
                    </div>
                    <div className="blog-content">
                      <h5 className="blog-title">{item.title}</h5>
                      <p className="blog-text">{item.excerpt}</p>
                    </div>
                    <div className="blog-bottom">
                      <div className="blog-link">
                        <span>Learn More</span>
                        <span className="blog-link-icon">→</span>
                      </div>
                      <p className="blog-date">{item.date}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
