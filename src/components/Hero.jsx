import React from 'react';
import '../styles/Hero.css';
import { ArrowDown, ArrowRight, Check, Flame, Plus, Sparkles } from 'lucide-react';

const Hero = () => {
  return (
    <section className="hero-section" id='home'>
      <div className="container hero-container">
        {/* Left Panel */}
        <div className="hero-left-container">
          <div className="eyebrow">
            <span className="eyebrow-dot" /> A softer way to stay consistent.
          </div>

          <h1>
            Small steps.
            <br />
            <span>Big change.</span>
          </h1>

          <p className="hero-description">
            Build the habits that make you feel good. One gentle reminder, one
            little win, one day at a time.
          </p>

          <div className="hero-actions">
            <a href="/app" className="button-primary">
              Start tracking free <ArrowRight size={17} />
            </a>
            <a href="#features" className="text-link">
              See how it works{' '}
              <span>
                <ArrowDown size={12} />
              </span>
            </a>
          </div>

          <div className="hero-proof">
            <div className="avatar-stack">
              <span>M</span>
              <span>A</span>
              <span>J</span>
              <span>+</span>
            </div>
            <div>
              <strong>A fresh start, every day</strong>
              <small>No pressure. Just progress.</small>
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className="hero-art" aria-label="Preview of the Habitly habit dashboard">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />

          <div className="preview-card">
            <div className="preview-top">
              <div>
                <span className="preview-kicker">YOUR SPACE</span>
                <h3>Today, gently.</h3>
              </div>
              <span className="preview-date">MON, 27</span>
            </div>

            <div className="preview-progress">
              <div className="progress-ring">
                <svg viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="41" />
                  <circle className="progress-value" cx="50" cy="50" r="41" />
                </svg>
                <strong>
                  2<span>/4</span>
                </strong>
              </div>
              <div>
                <strong>You're showing up.</strong>
                <p>Two small wins already.</p>
              </div>
            </div>

            <div className="preview-habits">
              <div className="preview-habit is-done">
                <span className="preview-check">
                  <Check size={14} />
                </span>
                <span>
                  <b>Drink a glass of water</b>
                  <small>Health · Daily</small>
                </span>
                <span className="done-label">Done</span>
              </div>

              <div className="preview-habit is-done">
                <span className="preview-check">
                  <Check size={14} />
                </span>
                <span>
                  <b>Read 10 pages</b>
                  <small>Learning · Daily</small>
                </span>
                <span className="done-label">Done</span>
              </div>

              <div className="preview-habit">
                <span className="preview-empty-check" />
                <span>
                  <b>Take a mindful break</b>
                  <small>Mindfulness · Daily</small>
                </span>
                <span className="habit-time">5 min</span>
              </div>
            </div>

            <div className="preview-footer">
              <span>
                <Flame size={15} /> A little consistency goes a long way
              </span>
              <Plus size={17} />
            </div>
          </div>

          <div className="floating-note note-top">
            <span className="note-icon">
              <Sparkles size={16} />
            </span>
            <span>
              <b>Look at you go!</b>
              <small>Another day, another win</small>
            </span>
          </div>

          <div className="floating-note note-bottom">
            <span className="note-spark">✳</span>
            <span>
              <b>Progress over perfect.</b>
              <small>Keep your own pace.</small>
            </span>
          </div>

          <div className="hero-stamp">
            made for
            <br />
            real life <span>✳</span>
          </div>
        </div>
      </div>

      {/* Bottom Divider */}
      <div className="container hero-bottom">
        <span>MAKE ROOM FOR WHAT MATTERS</span>
        <div className="hero-bottom-line" />
        <span>YOUR PACE. YOUR PROGRESS.</span>
      </div>
    </section>
  );
};

export default Hero;
