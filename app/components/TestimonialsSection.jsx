import { testimonials } from '../data/siteData';
import { QuoteDoubleIcon, RatingStarIcon } from './SvgIcons';

function ReviewCard({ item }) {
  return (
    <div className="review-box">
      <div>
        <div className="reviews-rating-box">
          {[0, 1, 2, 3, 4].map((s) => (
            <RatingStarIcon key={s} className="reviews-star" />
          ))}
        </div>
        <p className="review-text">{item.quote}</p>
      </div>
      <div className="review-info-box">
        <div className="review-image-box">
          <img src={item.avatar} alt={item.name} className="review-image" />
        </div>
        <div>
          <p className="review-name">{item.name}</p>
          <p className="review-designation">
            {item.rolePrefix} <span className="colored">{item.company}</span>
          </p>
        </div>
      </div>
      <QuoteDoubleIcon className="review-icon" />
    </div>
  );
}

export default function TestimonialsSection() {
  const col1 = [...testimonials, ...testimonials];
  const col2 = [...testimonials.slice().reverse(), ...testimonials.slice().reverse()];
  const col3 = [...testimonials.slice(2), ...testimonials.slice(0, 2), ...testimonials.slice(2), ...testimonials.slice(0, 2)];

  return (
    <section className="section">
      <div className="container">
        <div className="section-title-box center-two" data-animate="fade-in-up">
          <div className="section-subtitle-box center">
            <div className="section-sub-title-line" />
            <p className="section-subtitle">Testimonials</p>
            <div className="section-sub-title-line" />
          </div>
          <h2 className="section-title">
            What My <span className="colored">Clients</span> Say
            <span className="section-title-br">About Working With Me</span>
          </h2>
        </div>

        <div className="review-marquee">
          <div className="overlay-gradiant top" />
          <div className="reviews-column">
            <div className="reviews-track-up">
              {col1.map((item, idx) => (
                <ReviewCard key={`c1-${idx}`} item={item} />
              ))}
            </div>
          </div>
          <div className="reviews-column">
            <div className="reviews-track-down">
              {col2.map((item, idx) => (
                <ReviewCard key={`c2-${idx}`} item={item} />
              ))}
            </div>
          </div>
          <div className="reviews-column">
            <div className="reviews-track-up">
              {col3.map((item, idx) => (
                <ReviewCard key={`c3-${idx}`} item={item} />
              ))}
            </div>
          </div>
          <div className="overlay-gradiant" />
        </div>
      </div>
    </section>
  );
}
