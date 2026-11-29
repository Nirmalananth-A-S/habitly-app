// In src/components/HabitList.jsx:
import React from 'react';
import { Check, Flame, SearchX } from 'lucide-react';
import '../styles/HabitList.css';

const HabitList = ({ habits = [], search = '', onToggleHabit, onResetFilters }) => {
  if (habits.length === 0) {
    return (
      <div className="habit-list">
        <div className="empty-state">
          <SearchX size={28} style={{ color: '#849087', marginBottom: '8px' }} />
          <h3>
            {search.trim()
              ? `No habits found for "${search}"`
              : 'No habits match this filter'}
          </h3>
          <p>Try a different keyword or reset your active filters.</p>
          <button type="button" onClick={onResetFilters}>
            Reset search & filters
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="habit-list">
      {habits.map((habit) => (
        <div
          key={habit.id}
          className={`habit-row ${habit.completed ? 'is-done' : ''}`}
          onClick={() => onToggleHabit(habit.id)}
        >
          <button
            type="button"
            className="habit-checkbox"
            aria-label={`Mark ${habit.title} as ${
              habit.completed ? 'incomplete' : 'complete'
            }`}
          >
            {habit.completed && <Check size={14} />}
          </button>

          <div className="habit-info">
            <h3>{habit.title}</h3>
            <span>{habit.category} · Daily</span>
          </div>

          <div className="habit-meta">
            <span className="habit-streak">
              <Flame size={13} /> {habit.streak}d
            </span>
            <span className="habit-status">
              {habit.completed ? 'Done' : 'Pending'}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default HabitList;
