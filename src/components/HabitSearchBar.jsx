import React from 'react';
import { Search, SlidersHorizontal, ArrowUpDown, X } from 'lucide-react';
import '../styles/HabitSearchBar.css';

const HabitSearchBar = ({
  search = '',
  setSearch,
  statusFilter = 'all',
  setStatusFilter,
  sortBy = 'newest',
  setSortBy,
}) => {
  return (
    <div className="habits-toolbar">
      {/* Search Box */}
      <div className="search-box">
        <Search size={16} className="search-icon" />
        <input
          type="text"
          placeholder="Search habits or categories..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {search && (
          <button
            type="button"
            className="clear-search-btn"
            onClick={() => setSearch('')}
            aria-label="Clear search"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Filter & Sort Controls */}
      <div className="toolbar-controls">
        <div className="filter-group" role="group" aria-label="Filter habits">
          <SlidersHorizontal size={14} className="control-icon" />
          {['all', 'pending', 'done'].map((status) => (
            <button
              key={status}
              type="button"
              className={`filter-pill ${statusFilter === status ? 'is-active' : ''}`}
              onClick={() => setStatusFilter(status)}
            >
              {status === 'all' && 'All'}
              {status === 'pending' && 'To Do'}
              {status === 'done' && 'Done'}
            </button>
          ))}
        </div>

        <div className="sort-box">
          <ArrowUpDown size={14} className="control-icon" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort habits"
          >
            <option value="newest">Newest first</option>
            <option value="az">Name (A–Z)</option>
            <option value="streak">Highest streak</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default HabitSearchBar;
