import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { eventsAPI, signupsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const EventDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [signupLoading, setSignupLoading] = useState(false);
  const [isSignedUp, setIsSignedUp] = useState(false);
  const [signupId, setSignupId] = useState(null);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    fetchEvent();
    if (isAuthenticated) {
      checkSignupStatus();
    }
  }, [id, isAuthenticated]);

  const fetchEvent = async () => {
    try {
      const response = await eventsAPI.getOne(id);
      setEvent(response.data.data);
    } catch (error) {
      console.error('Error fetching event:', error);
      setMessage({ type: 'error', text: 'Event not found' });
    } finally {
      setLoading(false);
    }
  };

  const checkSignupStatus = async () => {
    try {
      const response = await signupsAPI.checkSignup(id);
      setIsSignedUp(response.data.isSignedUp);
      if (response.data.data) {
        setSignupId(response.data.data._id);
      }
    } catch (error) {
      console.error('Error checking signup status:', error);
    }
  };

  const handleSignup = async () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: `/events/${id}` } });
      return;
    }

    setSignupLoading(true);
    setMessage({ type: '', text: '' });

    try {
      await signupsAPI.signup(id);
      setIsSignedUp(true);
      setEvent(prev => ({
        ...prev,
        spotsAvailable: prev.spotsAvailable - 1
      }));
      setMessage({ type: 'success', text: 'Successfully signed up for this event!' });
      checkSignupStatus();
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Failed to sign up';
      setMessage({ type: 'error', text: errorMsg });
    } finally {
      setSignupLoading(false);
    }
  };

  const handleCancelSignup = async () => {
    if (!signupId) return;

    setSignupLoading(true);
    setMessage({ type: '', text: '' });

    try {
      await signupsAPI.cancel(signupId);
      setIsSignedUp(false);
      setSignupId(null);
      setEvent(prev => ({
        ...prev,
        spotsAvailable: prev.spotsAvailable + 1
      }));
      setMessage({ type: 'success', text: 'Signup cancelled successfully' });
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Failed to cancel signup';
      setMessage({ type: 'error', text: errorMsg });
    } finally {
      setSignupLoading(false);
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="container" style={{ padding: '3rem 0' }}>
        <div className="loading">
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="container" style={{ padding: '3rem 0' }}>
        <div className="empty-state">
          <div className="empty-state-icon">❌</div>
          <h3>Event Not Found</h3>
          <p>This event may have been removed or doesn't exist.</p>
          <Link to="/events" className="btn btn-primary">
            Browse Events
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container event-detail">
      {/* Back Link */}
      <Link to="/events" style={{ color: '#4F46E5', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
        ← Back to Events
      </Link>

      {/* Message Alert */}
      {message.text && (
        <div className={`alert alert-${message.type}`}>
          {message.text}
        </div>
      )}

      {/* Header */}
      <div className="event-detail-header">
        <span className="event-type-badge">{event.volunteerType}</span>
        <h1 style={{ fontSize: '2rem', fontWeight: '700', marginTop: '0.75rem', marginBottom: '0.5rem' }}>
          {event.title}
        </h1>
        <p style={{ color: '#64748b', fontSize: '1.1rem' }}>
          Organized by {event.organization}
        </p>
      </div>

      {/* Main Content Grid */}
      <div className="event-detail-grid">
        {/* Left Column - Details */}
        <div className="event-detail-main">
          <div className="event-detail-section">
            <h3>📋 Description</h3>
            <p>{event.description}</p>
          </div>

          <div className="event-detail-section">
            <h3>🎯 Mission</h3>
            <p>{event.mission}</p>
          </div>

          {event.requirements && event.requirements.length > 0 && (
            <div className="event-detail-section">
              <h3>✅ Requirements</h3>
              <ul className="requirements-list">
                {event.requirements.map((req, index) => (
                  <li key={index}>{req}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="event-detail-section">
            <h3>📧 Contact</h3>
            <p>
              <a href={`mailto:${event.contactEmail}`} style={{ color: '#4F46E5' }}>
                {event.contactEmail}
              </a>
            </p>
          </div>
        </div>

        {/* Right Column - Signup Card */}
        <div className="event-detail-sidebar">
          <div style={{ marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <span style={{ fontSize: '1.25rem' }}>📅</span>
              <div>
                <div style={{ fontWeight: '600' }}>{formatDate(event.date)}</div>
                <div style={{ color: '#64748b', fontSize: '0.9rem' }}>
                  {event.startTime} - {event.endTime}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <span style={{ fontSize: '1.25rem' }}>📍</span>
              <div>
                <div style={{ fontWeight: '600' }}>{event.location.address}</div>
                <div style={{ color: '#64748b', fontSize: '0.9rem' }}>
                  {event.location.city}, {event.location.state} {event.location.zipCode}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <span style={{ fontSize: '1.25rem' }}>⏱️</span>
              <div>
                <div style={{ fontWeight: '600' }}>{event.hoursNeeded} hours</div>
                <div style={{ color: '#64748b', fontSize: '0.9rem' }}>Time commitment</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '1.25rem' }}>👥</span>
              <div>
                <div style={{ fontWeight: '600' }}>
                  {event.spotsAvailable} / {event.spotsTotal} spots
                </div>
                <div style={{ color: '#64748b', fontSize: '0.9rem' }}>Available</div>
              </div>
            </div>
          </div>

          {/* Signup Button */}
          {isSignedUp ? (
            <div>
              <div className="alert alert-success" style={{ marginBottom: '1rem' }}>
                ✓ You're signed up for this event!
              </div>
              <button
                onClick={handleCancelSignup}
                disabled={signupLoading}
                className="btn btn-danger"
                style={{ width: '100%' }}
              >
                {signupLoading ? 'Cancelling...' : 'Cancel Signup'}
              </button>
            </div>
          ) : event.spotsAvailable > 0 ? (
            <button
              onClick={handleSignup}
              disabled={signupLoading}
              className="btn btn-primary"
              style={{ width: '100%', padding: '1rem' }}
            >
              {signupLoading ? 'Signing up...' : 'Sign Up to Volunteer'}
            </button>
          ) : (
            <button
              disabled
              className="btn btn-secondary"
              style={{ width: '100%', padding: '1rem' }}
            >
              Event Full
            </button>
          )}

          {!isAuthenticated && (
            <p style={{ textAlign: 'center', marginTop: '1rem', color: '#64748b', fontSize: '0.9rem' }}>
              <Link to="/login" style={{ color: '#4F46E5' }}>Log in</Link> to sign up for this event
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventDetail;
