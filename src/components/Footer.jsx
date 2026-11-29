import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import '../styles/Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer" id='footer'>
      <div className="container">
        <div className="footer-cta-card">
          <div className="footer-cta-copy">
            <span className="footer-kicker">
              <Sparkles size={13} /> START TODAY, GENTLY
            </span>
            <h2>
              Ready to build habits that <em>actually stick?</em>
            </h2>
            <p>
              No streaks to stress over. Just small, steady progress made for
              real life.
            </p>
          </div>
          <a href="/app" className="footer-cta-btn">
            Start tracking free <ArrowRight size={17} />
          </a>
        </div>
      </div>

      <div className="container footer-main">
        <div className="footer-brand">
          <a href="/" className="footer-logo">
            <span className="logo-dot" /> Habitly
          </a>
          <p>
            A softer way to stay consistent. Track daily routines, celebrate
            small wins, and move at your own pace.
          </p>
        </div>

        <div className="footer-links-grid">
          <div className="footer-col">
            <h4>Product</h4>
            <ul>
              <li><a href="#features">Features</a></li>
              <li><a href="#stories">Stories</a></li>
              <li><a href="#plans">Pricing</a></li>
              <li><a href="/app">Web App</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Resources</h4>
            <ul>
              <li><a href="#guide">Habit Guide</a></li>
              <li><a href="#templates">Daily Templates</a></li>
              <li><a href="#support">Help Center</a></li>
              <li><a href="#changelog">What’s New</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Legal</h4>
            <ul>
              <li><a href="/privacy">Privacy Policy</a></li>
              <li><a href="/terms">Terms of Service</a></li>
              <li><a href="/cookies">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© {currentYear} Habitly. Made for real life.</p>
        <div className="footer-socials">
          <a href="https://x.com" target="_blank" rel="noreferrer">X (Twitter)</a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
          <a href="mailto:hello@habitly.app">hello@habitly.app</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
