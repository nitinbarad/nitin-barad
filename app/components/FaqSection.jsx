'use client';

import { useState } from 'react';
import PrimaryButton from './PrimaryButton';
import { faqs, siteConfig } from '../data/siteData';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="section border-top overflow-visible">
      <img src="/images/bg-star.svg" alt="" className="bg-star" />
      <div className="container">
        <div className="faq-grid">
          <div className="faq-content">
            <div className="faq-sticky">
              <div className="section-title-box faq" data-animate="fade-in-up">
                <div className="section-subtitle-box">
                  <p className="section-subtitle">FAQS</p>
                  <div className="section-sub-title-line" />
                </div>
                <h2 className="section-title">
                  Frequently Asked <span className="colored">Questions</span>
                </h2>
                <p className="section-text faq">
                  Here are some common questions clients ask before starting a project
                  with me.
                </p>
              </div>
            </div>
          </div>

          <div className="faq-list-wrap">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.question}
                  className={`faq-dropdown ${isOpen ? 'is-open' : ''}`}
                >
                  <button
                    type="button"
                    className="faq-toggle"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  >
                    <h4 className="faq-title">{item.question}</h4>
                    <div className="faq-icon-box" aria-hidden="true">
                      <div className="faq-icon plus" />
                      <div className="faq-icon minus" />
                    </div>
                  </button>
                  <div className="faq-dropdown-panel">
                    <div className="faq-dropdown-inner">
                      <div className="faq-dropdown-content">
                        <p className="faq-dropdown-text">{item.answer}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            <div className="faq-cta-box" data-animate="fade-in-up">
              <div className="faq-cta-text-box">
                <h5 className="faq-cta-title">Still Have a Question?</h5>
                <p className="faq-cta-text">
                  I&apos;m here to help. If you have a question that isn&apos;t covered here,
                  feel free to reach out.
                </p>
              </div>
              <div className="faq-cta-button-box">
                <PrimaryButton href="/contact-us" label="Let's Talk" />
                <a href={`mailto:${siteConfig.faqEmail}`} className="faq-cta-link">
                  {siteConfig.faqEmail}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
