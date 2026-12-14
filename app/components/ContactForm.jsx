'use client';

import { useEffect, useState } from 'react';
import { siteConfig } from '../data/siteData';

export default function ContactForm({ sectionId = 'Contact-Section' }) {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const serviceParam = params.get('service');
    const planParam = params.get('plan');
    const stackParam = params.get('stack');
    const timelineParam = params.get('timeline');

    if (!serviceParam && !planParam && !stackParam) return;

    const prefilledLines = [];
    if (planParam) prefilledLines.push(`Plan: ${planParam}`);
    if (stackParam) prefilledLines.push(`Custom Modules: ${stackParam}`);
    if (timelineParam) prefilledLines.push(`Target Timeline: ${timelineParam}`);

    setFormState((prev) => ({
      ...prev,
      service: serviceParam || prev.service,
      message:
        prev.message ||
        (prefilledLines.length > 0
          ? `${prefilledLines.join('\n')}\n\nProject details: `
          : ''),
    }));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id={sectionId} className="contact-section">
      <div className="bg bg-three" />
      <div className="container">
        <div className="contact-grid">
          <div className="contact-content-box">
            <div className="section-title-box contact" data-animate="fade-in-up">
              <div className="section-subtitle-box">
                <p className="section-subtitle">CONTACT</p>
                <div className="section-sub-title-line" />
              </div>
              <h2 className="section-title">
                Let’s create something <span className="colored">amazing</span> together.
              </h2>
              <p className="section-text">
                Have a project in mind or just want to say hello? I’d love to hear from
                you. Let’s bring your ideas to life.
              </p>
            </div>

            <div className="contact-content-inner" data-animate="fade-in-up">
              <a href={siteConfig.phoneHref} className="contact-block w-inline-block">
                <div className="contact-block-icon-box">
                  <img src="/images/contact-1.svg" alt="" className="contact-block-icon" />
                </div>
                <div className="contact-block-content">
                  <p className="contact-info-title">Phone</p>
                  <p className="contact-info-text">{siteConfig.phone}</p>
                </div>
              </a>

              <a
                href={`mailto:${siteConfig.email}?subject=Email`}
                className="contact-block w-inline-block"
              >
                <div className="contact-block-icon-box">
                  <img src="/images/contact-2.svg" alt="" className="contact-block-icon" />
                </div>
                <div className="contact-block-content">
                  <p className="contact-info-title">Email</p>
                  <p className="contact-info-text">{siteConfig.email}</p>
                </div>
              </a>

              <div className="contact-block mb-zero">
                <div className="contact-block-icon-box">
                  <img src="/images/contact-3.svg" alt="" className="contact-block-icon" />
                </div>
                <div className="contact-block-content">
                  <p className="contact-info-title">Location</p>
                  <p className="contact-info-text">{siteConfig.location}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-wrap" data-animate="fade-in-up">
            <div className="block-stroke-box">
              <div className="block-stroke stroke" />
            </div>
            <div className="contact-form-box spotlight-surface">
              <div className="bg overlay-bg" />
              <div className="contact-form-inner">
                <h3 className="contact-title">Send me a message</h3>
                <p className="contact-text">
                  Fill out the form below and I’ll get back to you as soon as possible.
                </p>

                {submitted ? (
                  <div className="form-success">
                    <p className="success-text" style={{ marginBottom: '16px' }}>
                      Thank you! Your message has been received and I will reply shortly.
                    </p>
                    <button
                      type="button"
                      className="contact-button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormState({
                          name: '',
                          email: '',
                          phone: '',
                          service: '',
                          message: '',
                        });
                      }}
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form className="contact-form-block" onSubmit={handleSubmit}>
                    <div className="contact-grid-three">
                      <input
                        className="contact-input"
                        type="text"
                        name="name"
                        id="name"
                        placeholder="Full Name"
                        required
                        value={formState.name}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, name: e.target.value }))
                        }
                      />
                      <input
                        className="contact-input"
                        type="email"
                        name="Email"
                        id="Email"
                        placeholder="Email Address"
                        required
                        value={formState.email}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, email: e.target.value }))
                        }
                      />
                      <input
                        className="contact-input span-2"
                        type="tel"
                        name="Phone"
                        id="Phone"
                        placeholder="Phone Number"
                        required
                        value={formState.phone}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, phone: e.target.value }))
                        }
                      />
                      <select
                        className="contact-input select span-2"
                        name="field"
                        id="field"
                        required
                        value={formState.service}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, service: e.target.value }))
                        }
                      >
                        <option value="">Select service...</option>
                        <option value="Custom Web Application">
                          Custom Web Application
                        </option>
                        <option value="Custom Web App (React / Next.js)">
                          Custom Web App (React / Next.js)
                        </option>
                        <option value="Angular Application">Angular Application</option>
                        <option value="WordPress / WooCommerce Website">
                          WordPress / WooCommerce Website
                        </option>
                        <option value="UI/UX & Website Design">
                          UI/UX &amp; Website Design
                        </option>
                        <option value="Speed & SEO Optimization">
                          Speed &amp; SEO Optimization
                        </option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <textarea
                      className="contact-input textarea"
                      name="Message"
                      id="Message"
                      placeholder="Message..."
                      required
                      value={formState.message}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, message: e.target.value }))
                      }
                    />
                    <button type="submit" className="contact-button">
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
