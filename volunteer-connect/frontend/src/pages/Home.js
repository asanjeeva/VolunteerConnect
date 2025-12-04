import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { eventsAPI } from '../services/api';
import EventCard from '../components/EventCard';

const Home = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await eventsAPI.getAll({ limit: 6 });
        setEvents(response.data.data);
      } catch (error) {
        console.error('Error fetching events:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>Make a Difference in Your Community</h1>
          <p>
            Join VolunteerConnect to discover meaningful volunteer opportunities 
            and connect with organizations making an impact in your area.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <Link to="/events" className="btn btn-secondary">
              Browse Events
            </Link>
            <Link to="/register" className="btn btn-primary">
              Get Started
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="stats-bar">
        <div className="stat-item">
          <div className="stat-number">50+</div>
          <div className="stat-label">Active Events</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">1,200+</div>
          <div className="stat-label">Volunteers</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">25+</div>
          <div className="stat-label">Partner Organizations</div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section style={{ padding: '3rem 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.75rem', fontWeight: '700' }}>Upcoming Opportunities</h2>
            <Link to="/events" className="btn btn-secondary btn-sm">
              View All Events →
            </Link>
          </div>

          {loading ? (
            <div className="loading">
              <div className="spinner"></div>
            </div>
          ) : events.length > 0 ? (
            <div className="events-grid">
              {events.map(event => (
                <EventCard key={event._id} event={event} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-state-icon">📅</div>
              <h3>No upcoming events</h3>
              <p>Check back soon for new volunteer opportunities!</p>
            </div>
          )}
        </div>
      </section>

      {/* How It Works */}
      <section style={{ padding: '3rem 0', background: 'white' }}>
        <div className="container">
          <h2 style={{ fontSize: '1.75rem', fontWeight: '700', textAlign: 'center', marginBottom: '2rem' }}>
            How It Works
          </h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            <div style={{ textAlign: 'center', padding: '1.5rem' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔍</div>
              <h3 style={{ marginBottom: '0.5rem' }}>Browse Events</h3>
              <p style={{ color: '#64748b' }}>
                Explore volunteer opportunities that match your interests and availability.
              </p>
            </div>
            
            <div style={{ textAlign: 'center', padding: '1.5rem' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✍️</div>
              <h3 style={{ marginBottom: '0.5rem' }}>Sign Up</h3>
              <p style={{ color: '#64748b' }}>
                Create an account and register for events with just a few clicks.
              </p>
            </div>
            
            <div style={{ textAlign: 'center', padding: '1.5rem' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🌟</div>
              <h3 style={{ marginBottom: '0.5rem' }}>Make an Impact</h3>
              <p style={{ color: '#64748b' }}>
                Show up, volunteer, and help make your community a better place.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
