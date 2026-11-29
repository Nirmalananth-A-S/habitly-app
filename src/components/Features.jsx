import React from 'react';
import { features } from '../data/features';
import '../styles/Features.css';

const Features = () => {
  return (
    <section className="section features-section" id="features">
      <div className="container">
        <div className="section-heading">
          <span className="section-kicker">THE GOOD STUFF</span>
          <h2>
            Make good days
            <br />
            <em>a little more often.</em>
          </h2>
          <p>
            Discover the secret to a more fulfilling life with our proven
            strategies and expert tips.
          </p>
        </div>

        <div className="feature-grid">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;

            return (
              <div className="feature-card" key={feature.id || index}>
                <span className="feature-number">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <div className={`feature-icon feature-icon-${index % 3}`}>
                  {typeof IconComponent === 'function' ? (
                    <IconComponent size={20} />
                  ) : (
                    <i className={`icon-${feature.icon}`}></i>
                  )}
                </div>

                <h3>{feature.title}</h3>
                <p>{feature.description}</p>

                <div className="feature-card-line" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
