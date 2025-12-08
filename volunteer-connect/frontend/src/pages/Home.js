import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { eventsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { ROUTES } from '../utils/constants';
import EventCard from '../components/EventCard';

const HOW_IT_WORKS = [
  { title: 'Browse Events', description: 'Explore volunteer opportunities that match your interests and availability.' },
  { title: 'Sign Up', description: 'Create an account and register for events with just a few clicks.' },
  { title: 'Make an Impact', description: 'Show up, volunteer, and help make your community a better place.' }
];

function Home() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    async function fetchEvents() {
      try {
        const response = await eventsAPI.getAll({ limit: 6 });
        setEvents(response.data.data);
      } catch (error) {
        console.error('Error fetching events:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchEvents();
  }, []);

  return (
    <div>
      <section className="hero">
        <div className="container">
          <h1>Make a Difference in Your Community</h1>
          <p>
            Join VolunteerConnect to discover meaningful volunteer opportunities
            and connect with organizations making an impact in your area.
          </p>
          <div className="hero-actions">
            <Link to={ROUTES.EVENTS} className="btn btn-secondary">Browse Events</Link>
            {isAuthenticated ? (
              <Link to={ROUTES.MY_SIGNUPS} className="btn btn-primary">My Signups</Link>
            ) : (
              <Link to={ROUTES.REGISTER} className="btn btn-primary">Get Started</Link>
            )}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Upcoming Opportunities</h2>
            <Link to={ROUTES.EVENTS} className="btn btn-secondary btn-sm">View All Events</Link>
          </div>

          {loading ? (
            <div className="loading"><div className="spinner"></div></div>
          ) : events.length > 0 ? (
            <div className="events-grid">
              {events.map((event) => (
                <EventCard key={event._id} event={event} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>No upcoming events</h3>
              <p>Check back soon for new volunteer opportunities!</p>
            </div>
          )}
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <h2 className="section-title section-title-center">How It Works</h2>
          <div className="how-it-works-grid">
            {HOW_IT_WORKS.map((step) => (
              <div key={step.title} className="how-it-works-item">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
