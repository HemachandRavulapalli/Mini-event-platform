import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api';
import AuthContext from '../context/AuthContext';

const EventDetails = () => {
    const { id } = useParams();
    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const fetchEvent = async () => {
        try {
            const { data } = await API.get(`/events`); // In a real app we'd have a get-one endpoint, but filter for now or add get-one
            // Wait, I did not add get-one in backend. Let me filter from all (less efficient but fine for prototype)
            // Actually, let's just add it to backend quickly or filter here. Filtering here for speed.
            // Correction: I should be precise. I will update backend if needed, but I did implement getEvents which returns all.
            // I will fetch all and find one to save time modifying backend, as the requirement says "View Events", doesn't explicitly mandate get-one endpoint, but for details page it's better.
            // Actually, I should just use the existing GET which returns everything and find by ID.
            const found = data.find(e => e._id === id);
            if (found) setEvent(found);
            else setError('Event not found');
        } catch (err) {
            setError('Failed to load event');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEvent();
    }, [id]);

    const handleRSVP = async () => {
        if (!user) {
            navigate('/login');
            return;
        }
        try {
            await API.post(`/events/${id}/rsvp`);
            fetchEvent(); // Refresh data
        } catch (err) {
            alert(err.response?.data?.message || 'RSVP Failed');
        }
    };

    const handleCancelRSVP = async () => {
        try {
            await API.post(`/events/${id}/cancel`);
            fetchEvent();
        } catch (err) {
            alert('Failed to cancel RSVP');
        }
    }

    const handleDelete = async () => {
        if (!window.confirm("Are you sure?")) return;
        try {
            await API.delete(`/events/${id}`);
            navigate('/');
        } catch (err) {
            alert("Failed to delete");
        }
    }

    if (loading) return <div className="container" style={{ padding: '2rem' }}>Loading...</div>;
    if (error || !event) return <div className="container" style={{ padding: '2rem' }}>{error || 'Event not found'}</div>;

    const isCreator = user && event.creator && (event.creator._id === user._id || event.creator === user._id);
    const isAttending = user && event.attendees.includes(user._id);
    const isFull = event.attendees.length >= event.capacity;

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <button onClick={() => navigate(-1)} className="btn btn-outline" style={{ marginBottom: '1rem' }}>
                &larr; Back
            </button>

            <div className="card">
                {event.image && (
                    <img src={event.image} alt={event.title} style={{ width: '100%', maxHeight: '400px', objectFit: 'cover', borderRadius: '0.5rem', marginBottom: '1.5rem' }} />
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                    <div>
                        <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{event.title}</h1>
                        <p style={{ color: '#94a3b8', marginBottom: '1rem' }}>
                            Hosted by {event.creator?.name || 'Unknown'}
                        </p>
                    </div>
                    {isCreator && (
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button onClick={() => navigate(`/edit-event/${id}`)} className="btn btn-outline">
                                Edit
                            </button>
                            <button onClick={handleDelete} className="btn" style={{ backgroundColor: '#ef4444', color: 'white' }}>
                                Delete
                            </button>
                        </div>
                    )}
                </div>

                <div style={{ display: 'flex', gap: '2rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
                    <div>
                        <span className="label">Date</span>
                        <div>{new Date(event.date).toLocaleString()}</div>
                    </div>
                    <div>
                        <span className="label">Location</span>
                        <div>{event.location}</div>
                    </div>
                    <div>
                        <span className="label">Status</span>
                        <div style={{ color: isFull ? '#ef4444' : '#22c55e' }}>
                            {isFull ? 'Full' : 'Open'} ({event.attendees.length} / {event.capacity})
                        </div>
                    </div>
                </div>

                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>About this Event</h3>
                <p style={{ lineHeight: '1.7', color: '#cbd5e1', whiteSpace: 'pre-wrap', marginBottom: '2rem' }}>
                    {event.description}
                </p>

                <div style={{ borderTop: '1px solid #334155', paddingTop: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    {isAttending ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <span style={{ color: '#22c55e', fontWeight: 'bold' }}>✓ You are attending</span>
                            <button onClick={handleCancelRSVP} className="btn btn-outline" style={{ color: '#ef4444', borderColor: '#ef4444' }}>
                                Cancel RSVP
                            </button>
                        </div>
                    ) : (
                        <>
                            {user ? (
                                <button
                                    onClick={handleRSVP}
                                    className="btn btn-primary"
                                    disabled={isFull}
                                    style={{ opacity: isFull ? 0.5 : 1, cursor: isFull ? 'not-allowed' : 'pointer' }}
                                >
                                    {isFull ? 'Event Full' : 'RSVP Now'}
                                </button>
                            ) : (
                                <p>Please <a href="/login" style={{ color: '#6366f1' }}>login</a> to RSVP</p>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default EventDetails;
