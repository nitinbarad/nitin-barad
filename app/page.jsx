import Link from 'next/link';
import Header from './components/Header';
import Footer from './components/Footer';
import PrimaryButton from './components/PrimaryButton';
import SiteAnimations from './components/SiteAnimations';
import VideoShowcase from './components/VideoShowcase';
import PortfolioSection from './components/PortfolioSection';
import FaqSection from './components/FaqSection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactForm from './components/ContactForm';
import {
  ApproachSection,
  CtaSection,
  FunFactsSection,
  LoopSection,
  ServiceCardsList,
} from './components/ReusableSections';
import {
  AiIcon,
  BoltFilledIcon,
  BoltOutlineIcon,
  BriefcaseIcon,
  MonitorIcon,
  RatingStarIcon,
  StarFourIcon,
  WebflowMarkIcon,
} from './components/SvgIcons';
import {
  blogs,
  clientLogos,
  pricingPlans,
  siteConfig,
  skills,
  topMarqueeItems,
} from './data/siteData';

function SkillIcon({ type }) {
  if (type === 'monitor') return <MonitorIcon />;
  if (type === 'ai') return <AiIcon />;
  if (type === 'webflow') return <WebflowMarkIcon />;
  return <BoltOutlineIcon />;
}

export default function HomePage() {
  return (
    <div className="page-wrapper">
      <SiteAnimations />
      <Header isHome />

      <main>
        {/* 1. Hero Section */}
        <section id="Hero-Section" className="hero-section">
          <div className="bg bg-one" />
          <div className="bg overlay" />
          <div className="container" style={{ zIndex: 3, position: 'relative' }}>
            <div className="hero-wrapper">
              <div className="hero-content-box">
                <div className="hero-subtitle hero-entrance">{siteConfig.heroIntro}</div>
                <div className="hero-title-box hero-entrance">
                  <h1 className="hero-title">
                    {siteConfig.brandFirst}{' '}
                    <span className="hero-title-span">
                      {siteConfig.brandLast}
                      <svg
                        viewBox="0 0 180 28"
                        fill="none"
                        className="hero-title-wave-svg"
                        aria-hidden="true"
                      >
                        <path
                          d="M4 10C44 5 118 3 172 6C124 11 64 14 26 17C68 17 116 15 148 18C112 21 82 23 58 25"
                          stroke="#C6FF2E"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="hero-wave-path"
                        />
                      </svg>
                    </span>
                  </h1>
                </div>
                <h2 className="hero-sub-text hero-entrance">
                  Creative
                  <br />
                  <span className="colored">Web Designer</span>
                  <br />
                  &amp; Developer
                </h2>
                <p className="hero-text hero-entrance">{siteConfig.heroDescription}</p>
                <div className="hero-button-box hero-entrance">
                  <PrimaryButton href="#Work-Section" label="View Projects" />
                  <PrimaryButton
                    href="#About-Section"
                    label="About Me"
                    variant="secondary"
                  />
                </div>
              </div>

              <div className="hero-image-wrap">
                <div className="hero-image-box parallax-image-wrap">
                  <div className="block-stroke-box">
                    <div className="block-stroke stroke" />
                  </div>
                  <img
                    src="/images/hero-nitin.jpg"
                    alt="Nitin Barad - Creative Web Designer and Developer"
                    className="hero-image parallax-image"
                  />
                </div>

                <div className="hero-social-proof">
                  <div className="hero-info-icon-box _01">
                    <div className="rating-stars">
                      {[0, 1, 2, 3, 4, 5].map((s) => (
                        <RatingStarIcon key={s} className="rating-star" />
                      ))}
                    </div>
                    <h4 className="hero-info-title">50+</h4>
                    <p className="hero-info-text">Projects Completed</p>
                  </div>

                  <div className="hero-info-icon-box _02">
                    <BriefcaseIcon className="hero-info-icon" />
                    <h4 className="hero-info-title">8+</h4>
                    <p className="hero-info-text">Years of Experience</p>
                  </div>

                  <div className="hero-info-icon-box _03">
                    <BoltFilledIcon className="hero-info-icon" />
                    <h4 className="hero-info-title small">Webflow Expert</h4>
                    <p className="hero-info-text">Built to perform</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Top Marquee Ticker */}
        <section className="marquee-section">
          <div className="marquee-track">
            {[0, 1, 2, 3].map((dup) => (
              <div key={`m-${dup}`} className="marquee-inner">
                {topMarqueeItems.map((word) => (
                  <div
                    key={`${dup}-${word}`}
                    style={{ display: 'flex', alignItems: 'center', gap: '20px' }}
                  >
                    <p className="marquee-text">{word}</p>
                    <span className="marquee-icon">
                      <StarFourIcon />
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* 3. About Section */}
        <section id="About-Section" className="section">
          <div className="bg bg-two" />
          <div className="container" id="About-us">
            <div className="about-grid">
              <div className="about-content-column" data-animate="fade-in-up">
                <div>
                  <div className="section-subtitle-box">
                    <p className="section-subtitle">About Me</p>
                    <div className="section-sub-title-line" />
                  </div>
                  <h2 className="section-title" style={{ fontSize: 'var(--_font-size---about-title)' }}>
                    I&apos;m a Passionate{' '}
                    <span className="colored">Web Developer</span> crafting engaging web
                    experiences.
                  </h2>
                  <p className="section-text">
                    Skilled in HTML, CSS, JavaScript, and Webflow, I create fast,
                    scalable, and visually refined websites that combine clean design with
                    seamless functionality. My focus is on building digital experiences
                    that not only look exceptional but also deliver real business value.
                  </p>
                </div>

                <div className="about-btn-box">
                  <PrimaryButton href="#Contact-Section" label="Download CV" />
                  <div className="about-work-text-box">
                    <div className="theme-dot is-pulsing" />
                    <p className="about-work-text">Available for freelance</p>
                  </div>
                </div>
              </div>

              <div className="about-image-column">
                <div className="about-image-box parallax-image-wrap">
                  <div className="block-stroke-box">
                    <div className="block-stroke stroke" />
                  </div>
                  <img
                    src="/images/about-nitin.jpg"
                    alt="Nitin Barad studio portrait"
                    className="about-image parallax-image"
                  />
                </div>
              </div>

              <div className="about-skill-column" data-animate="fade-in-up">
                <div className="progress-bar-box">
                  <div className="block-stroke-box">
                    <div className="block-stroke stroke" />
                  </div>
                  <div className="progress-bar-inner spotlight-surface">
                    <div className="bg overlay-bg" />
                    <h4 className="progress-title">My Expertise</h4>
                    {skills.map((skill, idx) => (
                      <div
                        key={skill.name}
                        className={`progress-bar ${idx === skills.length - 1 ? 'last' : ''}`}
                      >
                        <div className="progress-bar-icon-box">
                          <div className="progress-bar-icon">
                            <SkillIcon type={skill.icon} />
                          </div>
                        </div>
                        <div className="progress-bar-header">
                          <div className="progress-bar-title-box">
                            <h6 className="progress-bar-title">{skill.name}</h6>
                            <p className="progress-bar-count">{skill.percent}%</p>
                          </div>
                          <div className="progress-bar-line-box progress-bar-line-inner">
                            <div
                              className={`progress-bar-line ${skill.className}`}
                              data-percent={skill.percent}
                              style={{ width: `${skill.percent}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="client-wrapper">
                  <div className="client-marquee-box">
                    <div className="client-marquee-track">
                      {[0, 1].map((dup) => (
                        <div key={`cl-${dup}`} className="client-marquee">
                          {clientLogos.map((logo, idx) => (
                            <div key={`${dup}-${idx}`} className="client-block">
                              <img
                                src={logo.src}
                                alt={logo.alt}
                                className="client-image"
                              />
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Services Section */}
        <section id="Service-Section" className="section border-top">
          <img src="/images/bg-star.svg" alt="" className="bg-star _2" />
          <div className="container">
            <div className="sectitle-wrap" data-animate="fade-in-up">
              <div className="section-title-box mb-zero">
                <div className="section-subtitle-box">
                  <p className="section-subtitle">MY SERVICES</p>
                  <div className="section-sub-title-line" />
                </div>
                <h2 className="section-title">
                  From Concept to Launch
                  <span className="section-title-br">
                    I Build <span className="colored">Digital Experiences</span>
                  </span>
                </h2>
              </div>
              <p className="section-text two">
                I help brands and businesses grow with creative design, clean code, and
                powerful websites that deliver results.
              </p>
            </div>

            <ServiceCardsList />
          </div>
        </section>

        {/* 5. Watch Video Expanding Collage Section */}
        <VideoShowcase />

        {/* 6. Fun Facts Section */}
        <FunFactsSection />

        {/* 7. Portfolio Section */}
        <PortfolioSection />

        {/* 8. My Approach Section */}
        <ApproachSection />

        {/* 9. Dual Loop Marquee Section */}
        <LoopSection />

        {/* 10. Testimonials Section */}
        <TestimonialsSection />

        {/* 11. CTA Banner Section */}
        <CtaSection />

        {/* 12. Pricing Section */}
        <section id="Pricing-Section" className="section border-top">
          <div className="bg bg-six" />
          <div className="container">
            <div className="sectitle-wrap" data-animate="fade-in-up">
              <div className="section-title-box mb-zero">
                <h2 className="section-title">
                  Simple pricing,
                  <span className="section-title-br">
                    <span className="colored">exceptional</span> results.
                  </span>
                </h2>
              </div>
              <p className="section-text two">
                Choose the perfect plan for your project. Every plan is designed to
                deliver thoughtful design, clean development, and a seamless experience
                from start to finish.
              </p>
            </div>

            <div className="pricing-outer">
              {pricingPlans.map((plan) => {
                const isPopular = plan.name === 'Professional';
                return (
                <div
                  key={plan.name}
                  className={`pricing-block ${isPopular ? 'is-popular' : ''}`}
                  data-animate="fade-in-up"
                >
                  <div className="block-stroke-box">
                    <div className="block-stroke stroke" />
                  </div>
                  <div className="pricing-inner spotlight-surface">
                    {isPopular && (
                      <span className="pricing-popular-badge">Most Popular</span>
                    )}
                    <div className="bg overlay-bg" />
                    <div className="pricing-upper-box">
                      <div className="pricing-title-box">
                        <div className="pricing-icon">
                          <img src={plan.icon} alt="" className="pricing-icon-img" />
                        </div>
                        <h3 className="pricing-title">{plan.name}</h3>
                        <p className="pricing-text">{plan.subtitle}</p>
                      </div>
                      <div className="pricing-price-wrap">
                        <div className="pricing-price">{plan.price}</div>
                        <div className="month">{plan.period}</div>
                      </div>
                    </div>

                    <div className="pricing-list-box">
                      {plan.features.map((feat) => (
                        <div key={feat} className="pricing-list">
                          <span className="pricing-list-icon">
                            <StarFourIcon />
                          </span>
                          <p className="pricing-list-text">{feat}</p>
                        </div>
                      ))}
                    </div>

                    <div className="pricing-btn-box">
                      <PrimaryButton href="/contact-us" label="Get Started" />
                    </div>
                  </div>
                </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 13. FAQs Section */}
        <FaqSection />

        {/* 14. Blog Section */}
        <section id="Blog-Section" className="section border-top">
          <img src="/images/bg-star.svg" alt="" className="bg-star _2" />
          <div className="container">
            <div className="sectitle-wrap" data-animate="fade-in-up">
              <div className="section-title-box mb-zero">
                <div className="section-subtitle-box">
                  <p className="section-subtitle">From the Blog</p>
                  <div className="section-sub-title-line" />
                </div>
                <h2 className="section-title">
                  Latest <span className="colored">insights</span> on design
                  <span className="section-title-br">&amp; development.</span>
                </h2>
              </div>
              <p className="section-text two">
                Thoughts, tips, and stories about building better digital experiences and
                growing a creative business.
              </p>
            </div>

            <div className="blog-cms">
              {blogs.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blogs/${post.slug}`}
                  className="blog-box w-inline-block"
                  data-animate="fade-in-up"
                >
                  <div className="block-stroke-box">
                    <div className="block-stroke stroke" />
                  </div>
                  <div className="blog-inner spotlight-surface">
                    <div className="bg overlay-bg" />
                    <div className="blog-image-box">
                      <img src={post.image} alt={post.title} className="blog-image" />
                      <div className="blog-category">{post.category}</div>
                    </div>
                    <div className="blog-content">
                      <h5 className="blog-title">{post.title}</h5>
                      <p className="blog-text">{post.excerpt}</p>
                    </div>
                    <div className="blog-bottom">
                      <div className="blog-link">
                        <span>Learn More</span>
                        <span className="blog-link-icon">→</span>
                      </div>
                      <p className="blog-date">{post.date}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 15. Contact Section */}
        <ContactForm />
      </main>

      {/* 16. Footer */}
      <Footer />
    </div>
  );
}
