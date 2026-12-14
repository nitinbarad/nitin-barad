import Link from 'next/link';
import PrimaryButton from './PrimaryButton';
import { StarFourIcon } from './SvgIcons';
import {
  approachSteps,
  funFacts,
  loopWords,
  services,
} from '../data/siteData';

export function ServiceCardsList({ items = services }) {
  return (
    <div className="service-wrapper">
      {items.map((service) => (
        <Link
          key={service.slug}
          href={`/services/${service.slug}`}
          className="service-block w-inline-block"
        >
          <div className="block-stroke-box">
            <div className="block-stroke stroke" />
          </div>
          <div className="service-inner spotlight-surface">
            <div className="bg overlay-bg" />
            <div className="service-left-box">
              <div className="service-count">{service.number}</div>
              <h3 className="service-title">{service.title}</h3>
              <div className="service-info-box">
                {service.tags.map((tag) => (
                  <div key={tag} className="service-info-pills">
                    <span className="servoce-info-icon">
                      <StarFourIcon />
                    </span>
                    <span>{tag}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="service-center-box parallax-image-wrap">
              <img
                src={service.image}
                alt={service.title}
                className="service-image parallax-image"
              />
            </div>

            <div className="service-right-box">
              <p className="service-text">{service.description}</p>
              <span className="primary-button is-secondary w-inline-block">
                <div className="primary-button-flex">
                  <div className="primary-button-text-wrap">
                    <span className="primary-button-text">{service.ctaLabel}</span>
                    <span className="primary-button-text-hover" aria-hidden="true">
                      {service.ctaLabel}
                    </span>
                  </div>
                  <div className="primary-button-arrow-wrapper">
                    <div className="primary-button-arrow-wrap">
                      <img
                        src="/images/arrow-right-up.svg"
                        alt=""
                        className="primary-button-arrow"
                      />
                      <img
                        src="/images/arrow-right-up.svg"
                        alt=""
                        className="primary-button-arrow-hover"
                      />
                    </div>
                  </div>
                </div>
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}

export function FunFactsSection() {
  return (
    <section className="section border-top">
      <div className="bg bg-six" />
      <div className="container">
        <div className="section-title-box center-two" data-animate="fade-in-up">
          <div className="section-subtitle-box center">
            <div className="section-sub-title-line" />
            <p className="section-subtitle">Fun Facts</p>
            <div className="section-sub-title-line" />
          </div>
          <h2 className="section-title fun-facts">
            Numbers That Reflect
            <span className="section-title-br">
              <span className="colored">Passion</span> and Purpose
            </span>
          </h2>
        </div>

        <div className="section-grid">
          {funFacts.map((fact) => (
            <div key={fact.title} className="counter-box" data-animate="fade-in-up">
              <div className="block-stroke-box">
                <div className="block-stroke stroke" />
              </div>
              <div className="counter-inner-box spotlight-surface">
                <div className="bg overlay-bg" />
                <div className="counter-icon-box">
                  <img src={fact.icon} alt="" className="counter-icon" />
                </div>
                <div className="counter-wrap">
                  <div className="count-number-wrap">
                    <div className="count-number" data-count-target={fact.count}>
                      {fact.count}
                    </div>
                  </div>
                </div>
                <div className="counter-title-box">
                  <div className="counter-divider" />
                  <h6 className="counter-title">{fact.title}</h6>
                  <p className="counter-text">{fact.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ApproachSection() {
  return (
    <section className="section border-top overflow-visible">
      <img src="/images/bg-star.svg" alt="" className="bg-star _2" />
      <div className="container">
        <div className="process-sticky-wrapper">
          <div className="process-sticky-box">
            <div className="section-title-box center-two" data-animate="fade-in-up">
              <div className="section-subtitle-box center">
                <div className="section-sub-title-line" />
                <p className="section-subtitle">MY APPROACH</p>
                <div className="section-sub-title-line" />
              </div>
              <h2 className="section-title">
                Ideas That Become Experiences
                <span className="section-title-br">
                  Thoughtful Work. <span className="colored">Meaningful Results.</span>
                </span>
              </h2>
            </div>

            <div className="process-grid">
              {approachSteps.map((step) => (
                <div key={step.number} className="process-block spotlight-surface">
                  <div className="bg overlay-bg" />
                  <div className="process-count">{step.number}</div>
                  <div className="process-content">
                    <h3 className="process-title">{step.title}</h3>
                    <p className="process-text">{step.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function LoopSection() {
  const rowItems = [...loopWords, ...loopWords];

  return (
    <section className="loop-section">
      <div className="loop-wrapper">
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div key={`top-${dup}`} className="loop-text">
              {rowItems.map((word, i) => (
                <div key={`l1-${dup}-${i}`} style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
                  <span>{word}</span>
                  <span className="marque-icon">
                    <StarFourIcon />
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="loop-line" />
      <div className="loop-wrapper">
        <div className="marquee-track reverse">
          {[0, 1].map((dup) => (
            <div key={`bot-${dup}`} className="loop-text">
              {rowItems.map((word, i) => (
                <div key={`l2-${dup}-${i}`} style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
                  <span>{word}</span>
                  <span className="marque-icon">
                    <StarFourIcon />
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CtaSection() {
  return (
    <section className="section border-top">
      <img src="/images/bg-star.svg" alt="" className="bg-star" />
      <div className="container">
        <div className="cta-wrap" data-animate="fade-in-up">
          <div className="block-stroke-box">
            <div className="block-stroke stroke" />
          </div>
          <div className="cta-content-box">
            <div className="cta-image-box">
              <img
                src="/images/bg-silk-wave.jpg"
                alt=""
                className="cta-image"
              />
            </div>
            <div className="cta-content">
              <div className="section-subtitle-box center">
                <div className="section-sub-title-line" />
                <p className="section-subtitle">Let&apos;s Work Together</p>
                <div className="section-sub-title-line" />
              </div>
              <h2 className="cta-title">
                Have an idea? Let’s turn it into something{' '}
                <span className="colored">remarkable.</span>
              </h2>
              <p className="cta-text">
                Whether you&apos;re launching a new website, refreshing your brand, or
                building something from scratch, I&apos;m here to help bring your vision to
                life.
              </p>
              <PrimaryButton href="/contact-us" label="Let's Talk" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SubpageHero({ subtitle, title, accentWord, description, children }) {
  return (
    <section className="page-section">
      <div className="bg bg-one" />
      <div className="bg overlay" />
      <div className="container">
        <div className="page-content center">
          {subtitle && (
            <div className="section-subtitle-box center">
              <div className="section-sub-title-line" />
              <p className="section-subtitle">{subtitle}</p>
              <div className="section-sub-title-line" />
            </div>
          )}
          <h1 className="page-title">
            {accentWord ? (
              <>
                <span className="colored">{accentWord}</span> {title}
              </>
            ) : (
              title
            )}
          </h1>
          {description && <p className="page-texts">{description}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}
