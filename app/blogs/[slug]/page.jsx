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
                style={{ width: '100%', maxHeight: '520px', objectFit: 'cover' }}
              />
            </div>

            <div className="blog-rich-text">
              <h3>Crafting Digital Experiences That Resonate</h3>
              <p>
                Great web design goes far beyond surface-level visuals. It is about
                guiding users naturally through clear typography, balanced spacing, and
                thoughtful motion that reinforces your message at every scroll milestone.
              </p>

              <h3>Clarity, Hierarchy &amp; Rhythm</h3>
              <p>
                When visitors arrive on a page, they evaluate trust and polish within
                seconds. Strong contrast between pure black backgrounds, warm neutral
                copy, and focused lime-green highlights keeps attention anchored on key
                actions without overwhelming the interface.
              </p>

              <div className="blog-detail-image-box _2">
                <img src="/images/blog-inline-1.avif" alt="Design workspace" className="blog-detail-image _2" />
                <img src="/images/blog-inline-2.avif" alt="UI structure" className="blog-detail-image _2" />
              </div>

              <div className="blog-author-box">
                <QuoteDoubleIcon className="blog-quote-icon" />
                <p className="blog-author-text">
                  From start to finish, the process was smooth and professional. Every
                  detail was carefully handled, and the final website exceeded my
                  expectations. The creativity and technical skills truly stand out.
                </p>
                <p className="colored" style={{ marginBottom: 0 }}>
                  Pau Víctor
                </p>
              </div>

              <h3>Practical Guidelines to Follow</h3>
              <ul>
                <li>Establish clear visual hierarchy before adding micro-interactions</li>
                <li>Keep body typography legible with generous 160% line height</li>
                <li>Use consistent spacing tokens across desktop and mobile viewports</li>
                <li>Pair smooth scroll choreography with fast, lightweight assets</li>
              </ul>

              <h3>Final Thoughts</h3>
              <p>
                By uniting intentional design systems with clean front-end engineering,
                every page becomes faster, easier to navigate, and far more memorable for
                your audience.
              </p>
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
                  <div className="blog-inner">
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
