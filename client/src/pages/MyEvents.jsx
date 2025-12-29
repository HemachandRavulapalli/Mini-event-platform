import { useState, useEffect, useContext } from 'react';
import API from '../api';
import EventCard from '../components/EventCard';
import AuthContext from '../context/AuthContext';

const MyEvents = () => {
    const [events, setEvents] = useState([]);
    const [myRsvps, setMyRsvps] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useContext(AuthContext);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const { data } = await API.get('/events');
                const created = data.filter(e => e.creator && ((e.creator._id === user._id) || (e.creator === user._id)));
                const attending = data.filter(e => e.attendees.includes(user._id));
                setEvents(created);
                setMyRsvps(attending);
            } catch (error) {
                console.error('Failed to fetch', error);
            } finally {
                setLoading(false);
            }
        };
        if (user) fetchData();
    }, [user]);

    if (loading) return <div className="container" style={{ padding: '2rem' }}>Loading...</div>;

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <h1 style={{ fontSize: '2rem', marginBottom: '2rem' }}>My Dashboard</h1>

            <div style={{ marginBottom: '3rem' }}>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', borderBottom: '1px solid #334155', paddingBottom: '0.5rem' }}>Events I'm Hosting</h2>
                {events.length > 0 ? (
                    <div className="event-grid">
                        {events.map((event) => (
                            <EventCard key={event._id} event={event} />
                        ))}
                    </div>
                ) : (
                    <p style={{ color: '#94a3b8' }}>You haven't created any events yet.</p>
                )}
            </div>

            <div>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', borderBottom: '1px solid #334155', paddingBottom: '0.5rem' }}>Attending</h2>
                {myRsvps.length > 0 ? (
                    <div className="event-grid">
                        {myRsvps.map((event) => (
                            <EventCard key={event._id} event={event} />
                        ))}
                    </div>
                ) : (
                    <p style={{ color: '#94a3b8' }}>You are not attending any upcoming events.</p>
                )}
            </div>
        </div>
    );
};

export default MyEvents;
