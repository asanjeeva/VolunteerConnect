import React from 'react';
import { Link } from 'react-router-dom';
import { formatDate, truncateText } from '../utils/formatters';
import { SPOT_THRESHOLDS } from '../utils/constants';

function getSpotsBadgeClass(spotsAvailable) {
  if (spotsAvailable === SPOT_THRESHOLDS.EMPTY) return 'spots-badge full';
  if (spotsAvailable <= SPOT_THRESHOLDS.LOW) return 'spots-badge low';
  return 'spots-badge';
}

function getSpotsLabel(spotsAvailable) {
  if (spotsAvailable === SPOT_THRESHOLDS.EMPTY) return 'Full';
  return `${spotsAvailable} spots left`;
}

function EventCard({ event }) {
  const spotsClass = getSpotsBadgeClass(event.spotsAvailable);
  const spotsLabel = getSpotsLabel(event.spotsAvailable);

  return (
    <div className="card event-card">
      <div className="card-body">
        <span className="event-type-badge">{event.volunteerType}</span>

        <h3 className="event-title">{event.title}</h3>

        <div className="event-meta">
          <div className="event-meta-item">{formatDate(event.date)}</div>
          <div className="event-meta-item">{event.startTime} - {event.endTime}</div>
          <div className="event-meta-item">{event.location.city}, {event.location.state}</div>
          <div className="event-meta-item">{event.hoursNeeded} hours commitment</div>
        </div>

        <p className="event-description">
          {truncateText(event.description, 150)}
        </p>

        <div className="event-footer">
          <span className={spotsClass}>{spotsLabel}</span>
          <Link to={`/events/${event._id}`} className="btn btn-primary btn-sm">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}

export default EventCard;
