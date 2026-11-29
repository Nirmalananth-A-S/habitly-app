import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import '../styles/HabitHeader.css';

const HabitHeader = () => {
  return (
    <header className="habit-header">
      <div className="habit-header-inner">
        <Link to="/" className="brand-logo" aria-label="Habitly home">
          <span className="brand-mark" />
          <span>habitly</span>
          <span className="brand-period">.</span>
        </Link>

        <Link to="/" className="back-link">
          <ArrowLeft size={15} />
          <span>Back to home</span>
        </Link>
      </div>
    </header>
  );
};

export default HabitHeader;
