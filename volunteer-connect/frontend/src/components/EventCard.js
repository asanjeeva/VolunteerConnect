import React from 'react';
import { Link } from 'react-router-dom';

const EventCard = ({ event }) => {
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getSpotsClass = () => {
    if (event.spotsAvailable === 0) return 'spots-badge full';
    if (event.spotsAvailable <= 5) return 'spots-badge low';
    return 'spots-badge';
  };

  const truncateText = (text, maxLength) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  return (
    <div className="card event-card">
      <div className="card-body">
        <span className="event-type-badge">{event.volunteerType}</span>
        
        <h3 className="event-title">{event.title}</h3>
        
        <div className="event-meta">
          <div className="event-meta-item">
            📅 {formatDate(event.date)}
          </div>
          <div className="event-meta-item">
            ⏰ {event.startTime} - {event.endTime}
          </div>
          <div className="event-meta-item">
            📍 {event.location.city}, {event.location.state}
          </div>
          <div className="event-meta-item">
            ⏱️ {event.hoursNeeded} hours commitment
          </div>
        </div>
        
        <p className="event-description">
          {truncateText(event.description, 150)}
        </p>
        
        <div className="event-footer">
          <span className={getSpotsClass()}>
            {event.spotsAvailable === 0 
              ? '❌ Full' 
              : `✓ ${event.spotsAvailable} spots left`}
          </span>
          <Link to={`/events/${event._id}`} className="btn btn-primary btn-sm">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
