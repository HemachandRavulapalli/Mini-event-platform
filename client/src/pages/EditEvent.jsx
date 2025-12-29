import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import API from '../api';

const EditEvent = () => {
    const { id } = useParams();
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        date: '',
        location: '',
        capacity: '',
        image: '',
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchEvent = async () => {
            try {
                const { data } = await API.get('/events');
                const found = data.find(e => e._id === id);
                if (found) {
                    // Format date for datetime-local input (YYYY-MM-DDTHH:MM)
                    const d = new Date(found.date);
                    const formattedDate = d.toISOString().slice(0, 16);

                    setFormData({
                        title: found.title,
                        description: found.description,
                        date: formattedDate,
                        location: found.location,
                        capacity: found.capacity,
                        image: found.image
                    });
                }
                else setError('Event not found');
            } catch (err) {
                setError('Failed to load event');
            } finally {
                setLoading(false);
            }
        };
        fetchEvent();
    }, [id]);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 2000000) { // 2MB
                setError('Image must be less than 2MB');
                return;
            }
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData({ ...formData, image: reader.result });
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await API.put(`/events/${id}`, formData);
            navigate(`/events/${id}`);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to update event');
            setLoading(false);
        }
    };

    if (loading) return <div className="container">Loading...</div>;

    return (
        <div className="container" style={{ maxWidth: '600px', padding: '2rem 1rem' }}>
            <button onClick={() => navigate(-1)} className="btn btn-outline" style={{ marginBottom: '1rem' }}>
                &larr; Cancel
            </button>
            <div className="card">
                <h2 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Edit Event</h2>
                {error && <div className="error-msg">{error}</div>}
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="label">Event Title</label>
                        <input
                            type="text"
                            className="input"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="label">Description</label>
                        <textarea
                            className="input"
                            rows="4"
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            required
                        ></textarea>
                    </div>

                    <div className="grid-preview">
                        <div className="form-group">
                            <label className="label">Date & Time</label>
                            <input
                                type="datetime-local"
                                className="input"
                                value={formData.date}
                                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label className="label">Capacity</label>
                            <input
                                type="number"
                                className="input"
                                min="1"
                                value={formData.capacity}
                                onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="label">Location</label>
                        <input
                            type="text"
                            className="input"
                            value={formData.location}
                            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="label">Change Image (Optional)</label>
                        <input
                            type="file"
                            className="input"
                            accept="image/*"
                            onChange={handleImageChange}
                        />
                        {formData.image && (
                            <img src={formData.image} alt="Preview" style={{ width: '100%', height: '200px', objectFit: 'cover', marginTop: '0.5rem', borderRadius: '0.5rem' }} />
                        )}
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} disabled={loading}>
                        Save Changes
                    </button>
                </form>
            </div>
        </div>
    );
};

export default EditEvent;
