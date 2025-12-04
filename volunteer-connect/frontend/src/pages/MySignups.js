import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signupsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const MySignups = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  
  const [signups, setSignups] = useState({ upcoming: [], past: [] });
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: '/my-signups' } });
      return;
    }
    fetchSignups();
  }, [isAuthenticated, navigate]);

  const fetchSignups = async () => {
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
  };

  const handleCancel = async (signupId) => {
    setCancellingId(signupId);
    setMessage({ type: '', text: '' });

    try {
      await signupsAPI.cancel(signupId);
      setSignups(prev => ({
        ...prev,
        upcoming: prev.upcoming.filter(s => s._id !== signupId)
      }));
      setMessage({ type: 'success', text: 'Signup cancelled successfully' });
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Failed to cancel signup';
      setMessage({ type: 'error', text: errorMsg });
    } finally {
      setCancellingId(null);
    }
  };

  const formatDate = (date) => {
    const d = new Date(date);
    return {
      month: d.toLocaleDateString('en-US', { month: 'short' }),
      day: d.getDate()
    };
  };

  const SignupCard = ({ signup, showCancel = false }) => {
    const { month, day } = formatDate(signup.event.date);
    
    return (
      <div className="signup-card">
        <div className="signup-date">
          <div className="month">{month}</div>
          <div className="day">{day}</div>
        </div>
        
        <div className="signup-info">
          <h3>{signup.event.title}</h3>
          <p>
            {signup.event.startTime} - {signup.event.endTime} • {signup.event.location.city}, {signup.event.location.state}
          </p>
          <p style={{ marginTop: '0.25rem' }}>
            <span className="event-type-badge" style={{ fontSize: '0.75rem', padding: '0.25rem 0.5rem' }}>
              {signup.event.volunteerType}
            </span>
            <span style={{ marginLeft: '0.5rem' }}>
              {signup.event.hoursNeeded} hours
            </span>
          </p>
        </div>
        
        <div className="signup-actions">
          <Link 
            to={`/events/${signup.event._id}`} 
            className="btn btn-secondary btn-sm"
          >
            View
          </Link>
          {showCancel && (
            <button
              onClick={() => handleCancel(signup._id)}
              disabled={cancellingId === signup._id}
              className="btn btn-danger btn-sm"
            >
              {cancellingId === signup._id ? 'Cancelling...' : 'Cancel'}
            </button>
          )}
        </div>
      </div>
    );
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

  const totalSignups = signups.upcoming.length + signups.past.length;

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1>My Signups</h1>
          <p>Track your volunteer commitments</p>
        </div>
      </div>

      <div className="container" style={{ paddingTop: '1.5rem', paddingBottom: '3rem' }}>
        {/* Message Alert */}
        {message.text && (
          <div className={`alert alert-${message.type}`}>
            {message.text}
          </div>
        )}

        {totalSignups === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📋</div>
            <h3>No signups yet</h3>
            <p>Start making a difference by signing up for volunteer events!</p>
            <Link to="/events" className="btn btn-primary">
              Browse Events
            </Link>
          </div>
        ) : (
          <>
            {/* Upcoming Events */}
            <section className="signups-section">
              <h2>📅 Upcoming Events ({signups.upcoming.length})</h2>
              
              {signups.upcoming.length > 0 ? (
                signups.upcoming.map(signup => (
                  <SignupCard 
                    key={signup._id} 
                    signup={signup} 
                    showCancel={true} 
                  />
                ))
              ) : (
                <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
                  <p style={{ color: '#64748b' }}>No upcoming events</p>
                  <Link to="/events" className="btn btn-primary btn-sm" style={{ marginTop: '1rem' }}>
                    Find Events
                  </Link>
                </div>
              )}
            </section>

            {/* Past Events */}
            {signups.past.length > 0 && (
              <section className="signups-section">
                <h2>✓ Past Events ({signups.past.length})</h2>
                
                {signups.past.map(signup => (
                  <SignupCard 
                    key={signup._id} 
                    signup={signup} 
                    showCancel={false} 
                  />
                ))}
              </section>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default MySignups;
