import React, { useState } from 'react';
import HabitHeader from '../components/HabitHeader';
import { Sun, Calendar } from 'lucide-react';
import '../styles/Habits.css';
import HabitSearchBar from '../components/HabitSearchBar';
import HabitList from '../components/HabitList';
import {initialHabits} from '../data/habitsData.js';
import AddHabits from '../components/AddHabits.jsx';

const Habits = () => {
  const [habits, setHabits] = useState(initialHabits);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  const dateLabel = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  const toggleHabit = (id) => {
    setHabits(
      habits.map((habit) =>
        habit.id === id ? { ...habit, completed: !habit.completed } : habit
      )
    );
  };

  const resetFilters = () => {
    setSearch('');
    setStatusFilter('all');
  };

  const visibleHabits = habits
    .filter((habit) => {
      const matchesSearch =
        habit.title.toLowerCase().includes(search.toLowerCase()) ||
        habit.category.toLowerCase().includes(search.toLowerCase());

      if (statusFilter === 'done') return matchesSearch && habit.completed;
      if (statusFilter === 'pending') return matchesSearch && !habit.completed;
      return matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'az') return a.title.localeCompare(b.title);
      if (sortBy === 'streak') return b.streak - a.streak;
      return b.id - a.id;
    });

  return (
    <div className="habits-page">
      <HabitHeader />

      <main className="habits-main">
        <div className="habits-container">
          <div className="habits-hero">
            <div className="habits-hero-copy">
              <span className="habits-kicker">
                <Sun size={14} /> A NEW DAY. NEW HABITS AWAIT!
              </span>

              <h1>
                Your Habits, <em>your rhythm.</em>
              </h1>

              <p>
                Track your progress and build positive routines. Here's what
                you can do today.
              </p>
            </div>

            <div className="habits-date-badge">
              <Calendar size={14} />
              <span>{dateLabel}</span>
            </div>
          </div>

          <HabitSearchBar
            search={search}
            setSearch={setSearch}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            sortBy={sortBy}
            setSortBy={setSortBy}
          />

          <AddHabits />

          <HabitList
            habits={visibleHabits}
            onToggleHabit={toggleHabit}
            onResetFilters={resetFilters}
          />
        </div>
      </main>
    </div>
  );
};

export default Habits;
