'use client';

import { useState } from 'react';
import Link from 'next/link';
import { projects, projectTabs } from '../data/siteData';

export default function PortfolioSection() {
  const [activeTab, setActiveTab] = useState('All Projects');

  const visibleProjects = projects.filter((p) => p.categories.includes(activeTab));

  return (
    <section id="Work-Section" className="section border-top">
      <img src="/images/bg-star.svg" alt="" className="bg-star" />
      <div className="container" id="All-Projects">
        <div className="section-title-box works" data-animate="fade-in-up">
          <div className="section-subtitle-box">
            <p className="section-subtitle">My Portfolio</p>
            <div className="section-sub-title-line" />
          </div>
          <h2 className="section-title">
            Work That <span className="colored">Speaks</span> for Itself
          </h2>
        </div>

        <div className="works-tabs-menu" role="tablist" aria-label="Filter projects">
          {projectTabs.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab)}
                className={`work-tabs-button ${active ? 'w--current' : ''}`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div className="works-grid">
          {visibleProjects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="work-block w-inline-block"
            >
              <div className="block-stroke-box">
                <div className="block-stroke stroke" />
              </div>
              <div className="work-inner spotlight-surface">
                <div className="bg overlay-bg" />
                <div className="work-image-box">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="work-image"
                  />
                  <span className="work-hover-pill" aria-hidden="true">
                    View Case Study ↗
                  </span>
                </div>
                <div className="work-content">
                  <div className="work-meta-row">
                    <h4 className="work-title">{project.title}</h4>
                    <span className="work-year-tag">{project.industry}</span>
                  </div>
                  <p className="work-text">{project.tagline}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
