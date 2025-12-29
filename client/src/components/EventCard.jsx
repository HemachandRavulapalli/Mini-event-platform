import { Link } from 'react-router-dom';

const EventCard = ({ event }) => {
    const isFull = event.attendees.length >= event.capacity;

    return (
        <div className="event-card card">
            {event.image && (
                <img src={event.image} alt={event.title} className="event-image" />
            )}
            <div className="event-content">
                <div className="event-badges">
                    <span className={isFull ? "badge badge-danger" : "badge badge-success"}>
                        {isFull ? "Full" : "Open"}
                    </span>
                    <span className="badge">
                        {event.attendees.length} / {event.capacity} Joined
                    </span>
                </div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{event.title}</h3>
                <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '1rem', display: '-webkit-box', WebkitLineClamp: '2', WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {event.description}
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                    <span style={{ fontSize: '0.8rem', color: '#64748b' }}>
                        {new Date(event.date).toLocaleDateString()}
                    </span>
                    <Link to={`/events/${event._id}`} className="btn btn-outline" style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}>
                        Details
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default EventCard;
