import { useState, useEffect } from 'react';
import API from '../api';
import EventCard from '../components/EventCard';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filter, setFilter] = useState('all'); // all, upcoming

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const { data } = await API.get('/events');
                setEvents(data);
            } catch (error) {
                console.error('Failed to fetch events', error);
            } finally {
                setLoading(false);
            }
        };
        fetchEvents();
    }, []);

    const filteredEvents = events.filter(event => {
        const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = filter === 'all' ? true : new Date(event.date) > new Date();
        return matchesSearch && matchesFilter;
    });

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                    <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Discover Events</h1>
                    <p style={{ color: '#94a3b8' }}>Join the community and explore upcoming events.</p>
                </div>
                <Link to="/create-event" className="btn btn-primary">
                    + Create Event
                </Link>
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                <input
                    type="text"
                    placeholder="Search events..."
                    className="input"
                    style={{ maxWidth: '300px' }}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <select
                    className="input"
                    style={{ maxWidth: '150px' }}
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                >
                    <option value="all">All Dates</option>
                    <option value="upcoming">Upcoming</option>
                </select>
            </div>

            {loading ? (
                <div style={{ textAlign: 'center', padding: '4rem', color: '#94a3b8' }}>Loading...</div>
            ) : filteredEvents.length > 0 ? (
                <div className="event-grid">
                    {filteredEvents.map((event) => (
                        <EventCard key={event._id} event={event} />
                    ))}
                </div>
            ) : (
                <div style={{ textAlign: 'center', padding: '4rem', color: '#94a3b8', border: '1px dashed #334155', borderRadius: '0.5rem' }}>
                    No events found. Be the first to create one!
                </div>
            )}
        </div>
    );
};

export default Dashboard;
