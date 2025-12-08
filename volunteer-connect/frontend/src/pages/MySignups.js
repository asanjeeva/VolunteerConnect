import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signupsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { formatDateParts } from '../utils/formatters';
import { ROUTES } from '../utils/constants';

const INITIAL_SIGNUPS = { upcoming: [], past: [] };

function getErrorMessage(error) {
  return error.response?.data?.message || 'Failed to cancel signup';
}

function SignupCard({ signup, onCancel, isCancelling }) {
  const { month, day } = formatDateParts(signup.event.date);
  const { event } = signup;

  return (
    <div className="signup-card">
      <div className="signup-date">
        <div className="month">{month}</div>
        <div className="day">{day}</div>
      </div>

      <div className="signup-info">
        <h3>{event.title}</h3>
        <p>{event.startTime} - {event.endTime} - {event.location.city}, {event.location.state}</p>
        <p className="signup-meta">
          <span className="event-type-badge event-type-badge-sm">{event.volunteerType}</span>
          <span className="signup-hours">{event.hoursNeeded} hours</span>
        </p>
      </div>

      <div className="signup-actions">
        <Link to={`/events/${event._id}`} className="btn btn-secondary btn-sm">View</Link>
        {onCancel && (
          <button
            onClick={() => onCancel(signup._id)}
            disabled={isCancelling}
            className="btn btn-danger btn-sm"
          >
            {isCancelling ? 'Cancelling...' : 'Cancel'}
          </button>
        )}
      </div>
    </div>
  );
}

function MySignups() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const [signups, setSignups] = useState(INITIAL_SIGNUPS);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    if (!isAuthenticated) {
      navigate(ROUTES.LOGIN, { state: { from: ROUTES.MY_SIGNUPS } });
      return;
    }
    loadSignups();
  }, [isAuthenticated, navigate]);

  async function loadSignups() {
    try {
      const response = await signupsAPI.getMySignups();
      setSignups({
        upcoming: response.data.data.upcoming || [],
        past: response.data.data.past || []
      });
    } catch (error) {
      console.error('Error fetching signups:', error);
      setMessage({ type: 'error', text: 'Failed to load your signups' });
    } finally {
      setLoading(false);
    }
  }

  async function handleCancel(signupId) {
    setCancellingId(signupId);
    setMessage({ type: '', text: '' });

    try {
      await signupsAPI.cancel(signupId);
      setSignups((prev) => ({
        ...prev,
        upcoming: prev.upcoming.filter((s) => s._id !== signupId)
      }));
      setMessage({ type: 'success', text: 'Signup cancelled successfully' });
    } catch (error) {
      setMessage({ type: 'error', text: getErrorMessage(error) });
    } finally {
      setCancellingId(null);
    }
  }

  if (loading) {
    return (
      <div className="container section">
        <div className="loading"><div className="spinner"></div></div>
      </div>
    );
  }

  const totalSignups = signups.upcoming.length + signups.past.length;

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1>My Signups</h1>
          <p>Track your volunteer commitments</p>
        </div>
      </div>

      <div className="container section">
        {message.text && <div className={`alert alert-${message.type}`}>{message.text}</div>}

        {totalSignups === 0 ? (
          <div className="empty-state">
            <h3>No signups yet</h3>
            <p>Start making a difference by signing up for volunteer events!</p>
            <Link to={ROUTES.EVENTS} className="btn btn-primary">Browse Events</Link>
          </div>
        ) : (
          <>
            <section className="signups-section">
              <h2>Upcoming Events ({signups.upcoming.length})</h2>
              {signups.upcoming.length > 0 ? (
                signups.upcoming.map((signup) => (
                  <SignupCard
                    key={signup._id}
                    signup={signup}
                    onCancel={handleCancel}
                    isCancelling={cancellingId === signup._id}
                  />
                ))
              ) : (
                <div className="card empty-card">
                  <p>No upcoming events</p>
                  <Link to={ROUTES.EVENTS} className="btn btn-primary btn-sm">Find Events</Link>
                </div>
              )}
            </section>

            {signups.past.length > 0 && (
              <section className="signups-section">
                <h2>Past Events ({signups.past.length})</h2>
                {signups.past.map((signup) => (
                  <SignupCard key={signup._id} signup={signup} />
                ))}
              </section>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default MySignups;
