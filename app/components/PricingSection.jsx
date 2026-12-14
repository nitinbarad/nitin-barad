'use client';

import { useState } from 'react';
import PrimaryButton from './PrimaryButton';
import { StarFourIcon } from './SvgIcons';
import { customPricingPlan, pricingPlans } from '../data/siteData';

export default function PricingSection() {
  const [selectedStacks, setSelectedStacks] = useState([
    'React / Next.js',
    'SaaS & Dashboards',
  ]);
  const [selectedTimeline, setSelectedTimeline] = useState('1–2 Months');

  const toggleStack = (stack) => {
    setSelectedStacks((prev) =>
      prev.includes(stack) ? prev.filter((item) => item !== stack) : [...prev, stack]
    );
  };

  const customParams = new URLSearchParams({
    service: 'Custom Web Application',
    plan: 'Custom',
    stack: selectedStacks.length > 0 ? selectedStacks.join(', ') : 'Full-Stack Custom App',
    timeline: selectedTimeline,
  });

  const customHref = `/contact-us?${customParams.toString()}`;

  return (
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
            Choose the perfect plan for your project—or configure a tailored custom web
            application engineered around your exact goals, stack, and scale.
          </p>
        </div>

        <div className="pricing-outer">
          {pricingPlans.map((plan) => {
            const isPopular = plan.name === 'Professional';
            const planHref = `/contact-us?${new URLSearchParams({
              service: plan.serviceOption || 'Other',
              plan: plan.name,
            }).toString()}`;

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
                    <PrimaryButton href={planHref} label="Get Started" />
                  </div>
                </div>
              </div>
            );
          })}

          {/* Dedicated Custom Application Card */}
          <div className="pricing-block is-custom" data-animate="fade-in-up">
            <div className="block-stroke-box">
              <div className="block-stroke stroke" />
            </div>
            <div className="pricing-inner spotlight-surface">
              <span className="pricing-popular-badge is-custom-badge">
                {customPricingPlan.badge}
              </span>
              <div className="bg overlay-bg" />

              <div className="pricing-custom-grid">
                <div className="pricing-custom-left">
                  <div className="pricing-title-box">
                    <div className="pricing-icon">
                      <img
                        src={customPricingPlan.icon}
                        alt=""
                        className="pricing-icon-img"
                      />
                    </div>
                    <h3 className="pricing-title">{customPricingPlan.name}</h3>
                    <p className="pricing-text">{customPricingPlan.subtitle}</p>
                  </div>

                  <div className="pricing-price-wrap">
                    <div className="pricing-price">{customPricingPlan.price}</div>
                    <div className="month">{customPricingPlan.period}</div>
                  </div>

                  <div className="pricing-custom-field">
                    <p className="pricing-custom-label">Select Custom Modules &amp; Stack</p>
                    <div
                      className="pricing-custom-pills"
                      role="group"
                      aria-label="Custom application modules"
                    >
                      {customPricingPlan.stackOptions.map((stack) => {
                        const active = selectedStacks.includes(stack);
                        return (
                          <button
                            key={stack}
                            type="button"
                            aria-pressed={active}
                            onClick={() => toggleStack(stack)}
                            className={`pricing-scope-pill ${active ? 'is-active' : ''}`}
                          >
                            {stack}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pricing-custom-field">
                    <p className="pricing-custom-label">Target Timeline</p>
                    <div
                      className="pricing-custom-pills"
                      role="group"
                      aria-label="Target timeline"
                    >
                      {customPricingPlan.timelineOptions.map((timeline) => {
                        const active = selectedTimeline === timeline;
                        return (
                          <button
                            key={timeline}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setSelectedTimeline(timeline)}
                            className={`pricing-scope-pill ${active ? 'is-active' : ''}`}
                          >
                            {timeline}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pricing-btn-box" style={{ marginTop: '24px' }}>
                    <PrimaryButton href={customHref} label="Request Custom Quote" />
                  </div>
                </div>

                <div className="pricing-custom-right">
                  <p className="pricing-custom-includes">
                    EVERYTHING IN PREMIUM, PLUS FULL CUSTOM ENGINEERING
                  </p>
                  <div className="pricing-custom-features">
                    {customPricingPlan.features.map((feat) => (
                      <div key={feat} className="pricing-list">
                        <span className="pricing-list-icon">
                          <StarFourIcon />
                        </span>
                        <p className="pricing-list-text">{feat}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
