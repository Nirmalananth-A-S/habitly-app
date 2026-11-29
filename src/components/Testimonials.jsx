import React from 'react';
import { Star, Quote } from 'lucide-react';
import '../styles/Testimonials.css';
import { testimonials } from '../data/testimonials';

const Testimonials = () => {
  // Duplicate items to create a seamless infinite scroll loop
  const scrollingTestimonials = [...testimonials, ...testimonials];

  return (
    <section className="section stories-section" id="stories">
      <div className="container">
        <div className="stories-heading">
          <div className="section-heading">
            <span className="section-kicker">KIND WORDS</span>
            <h2>
              What people <em>actually say.</em>
            </h2>
          </div>
          <p>
            Good habits are the foundation of a fulfilling life. Here is how
            our community describes building consistency at their own pace.
          </p>
        </div>
      </div>

      {/* Infinite Scrolling Marquee */}
      <div className="testimonial-marquee">
        <div className="testimonial-track">
          {scrollingTestimonials.map((item, index) => (
            <div
              key={`${item.name}-${index}`}
              className="testimonial-card"
              aria-hidden={index >= testimonials.length}
            >
              <div className="testimonial-top">
                <div className="stars" aria-label="5 out of 5 stars">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={13} fill="currentColor" />
                  ))}
                </div>
                <Quote size={16} className="quote-icon" />
              </div>

              <p className="testimonial-quote">“{item.quote}”</p>

              <div className="testimonial-person">
                <span className={`person-avatar avatar-${index % 3}`}>
                  {item.initials}
                </span>
                <div className="testimonial-details">
                  <h3>{item.name}</h3>
                  <p>{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
