import React, { useState, useEffect } from 'react';
import { eventsAPI } from '../services/api';
import EventCard from '../components/EventCard';

const INITIAL_FILTERS = { volunteerType: '', city: '' };

function buildActiveFilters(filters) {
  const active = {};
  if (filters.volunteerType) active.volunteerType = filters.volunteerType;
  if (filters.city) active.city = filters.city;
  return active;
}

function Events() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [volunteerTypes, setVolunteerTypes] = useState([]);

  useEffect(() => {
    loadVolunteerTypes();
    loadEvents();
  }, []);

  async function loadVolunteerTypes() {
    try {
      const response = await eventsAPI.getTypes();
      setVolunteerTypes(response.data.data);
    } catch (error) {
      console.error('Error fetching types:', error);
    }
  }

  async function loadEvents(filterParams = {}) {
    setLoading(true);
    try {
      const response = await eventsAPI.getAll({ ...filterParams, limit: 50 });
      setEvents(response.data.data);
    } catch (error) {
      console.error('Error fetching events:', error);
    } finally {
      setLoading(false);
    }
  }

  function handleFilterChange(e) {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  }

  function handleSearch(e) {
    e.preventDefault();
    loadEvents(buildActiveFilters(filters));
  }

  function handleClearFilters() {
    setFilters(INITIAL_FILTERS);
    loadEvents();
  }

  function renderResults() {
    if (loading) {
      return <div className="loading"><div className="spinner"></div></div>;
    }

    if (events.length === 0) {
      return (
        <div className="empty-state">
          <h3>No events found</h3>
          <p>Try adjusting your filters or check back later for new opportunities.</p>
          <button className="btn btn-primary" onClick={handleClearFilters}>Clear Filters</button>
        </div>
      );
    }

    return (
      <>
        <p className="results-count">
          Showing {events.length} event{events.length !== 1 ? 's' : ''}
        </p>
        <div className="events-grid">
          {events.map((event) => (
            <EventCard key={event._id} event={event} />
          ))}
        </div>
      </>
    );
  }

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1>Volunteer Opportunities</h1>
          <p>Find events that match your interests and schedule</p>
        </div>
      </div>

      <div className="container section">
        <div className="filter-bar">
          <form onSubmit={handleSearch}>
            <div className="filter-grid">
              <div className="form-group">
                <label className="form-label">Volunteer Type</label>
                <select
                  name="volunteerType"
                  className="form-control"
                  value={filters.volunteerType}
                  onChange={handleFilterChange}
                >
                  <option value="">All Types</option>
                  {volunteerTypes.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">City</label>
                <input
                  type="text"
                  name="city"
                  className="form-control"
                  placeholder="Enter city name"
                  value={filters.city}
                  onChange={handleFilterChange}
                />
              </div>

              <div className="filter-actions">
                <button type="submit" className="btn btn-primary">Search</button>
                <button type="button" className="btn btn-secondary" onClick={handleClearFilters}>Clear</button>
              </div>
            </div>
          </form>
        </div>

        {renderResults()}
      </div>
    </div>
  );
}

export default Events;
