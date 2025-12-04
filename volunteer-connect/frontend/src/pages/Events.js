import React, { useState, useEffect } from 'react';
import { eventsAPI } from '../services/api';
import EventCard from '../components/EventCard';

const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    volunteerType: '',
    city: ''
  });
  const [volunteerTypes, setVolunteerTypes] = useState([]);

  useEffect(() => {
    fetchVolunteerTypes();
    fetchEvents();
  }, []);

  const fetchVolunteerTypes = async () => {
    try {
      const response = await eventsAPI.getTypes();
      setVolunteerTypes(response.data.data);
    } catch (error) {
      console.error('Error fetching types:', error);
    }
  };

  const fetchEvents = async (filterParams = {}) => {
    setLoading(true);
    try {
      const response = await eventsAPI.getAll({ ...filterParams, limit: 50 });
      setEvents(response.data.data);
    } catch (error) {
      console.error('Error fetching events:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const activeFilters = {};
    if (filters.volunteerType) activeFilters.volunteerType = filters.volunteerType;
    if (filters.city) activeFilters.city = filters.city;
    fetchEvents(activeFilters);
  };

  const handleClearFilters = () => {
    setFilters({ volunteerType: '', city: '' });
    fetchEvents();
  };

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1>Volunteer Opportunities</h1>
          <p>Find events that match your interests and schedule</p>
        </div>
      </div>

      <div className="container" style={{ paddingTop: '1.5rem', paddingBottom: '3rem' }}>
        {/* Filters */}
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
                  {volunteerTypes.map(type => (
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

              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button type="submit" className="btn btn-primary">
                  Search
                </button>
                <button 
                  type="button" 
                  className="btn btn-secondary"
                  onClick={handleClearFilters}
                >
                  Clear
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Results */}
        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
          </div>
        ) : events.length > 0 ? (
          <>
            <p style={{ marginBottom: '1rem', color: '#64748b' }}>
              Showing {events.length} event{events.length !== 1 ? 's' : ''}
            </p>
            <div className="events-grid">
              {events.map(event => (
                <EventCard key={event._id} event={event} />
              ))}
            </div>
          </>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">🔍</div>
            <h3>No events found</h3>
            <p>Try adjusting your filters or check back later for new opportunities.</p>
            <button className="btn btn-primary" onClick={handleClearFilters}>
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Events;
