import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';

const CreateEvent = () => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        date: '',
        location: '',
        capacity: '',
        image: '',
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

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

    const handleAIEnhance = async () => {
        if (!formData.title) {
            setError('Please enter a title first for AI generation.');
            return;
        }

        setLoading(true);
        try {
            const { data } = await API.post('/ai/enhance', { title: formData.title });
            setFormData(prev => ({ ...prev, description: data.description }));
        } catch (err) {
            console.error(err);
            const msg = err.response?.data?.message || 'Failed to generate AI description.';
            setError(`AI Error: ${msg}`);
        } finally {
            setLoading(false);
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            if (!formData.title || !formData.date || !formData.capacity) {
                setError("Please fill in all required fields.");
                setLoading(false);
                return;
            }

            await API.post('/events', formData);
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to create event');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container" style={{ maxWidth: '600px', padding: '2rem 1rem' }}>
            <div className="card">
                <h2 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Create New Event</h2>
                {error && <div className="error-msg">{error}</div>}
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="label">Event Title *</label>
                        <input
                            type="text"
                            className="input"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="label">
                            Description *
                            <button type="button" onClick={handleAIEnhance} style={{ marginLeft: '0.5rem', fontSize: '0.7rem', color: '#6366f1', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}>
                                ✨ AI Enhance
                            </button>
                        </label>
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
                            <label className="label">Date & Time *</label>
                            <input
                                type="datetime-local"
                                className="input"
                                value={formData.date}
                                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label className="label">Capacity *</label>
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
                        <label className="label">Location *</label>
                        <input
                            type="text"
                            className="input"
                            value={formData.location}
                            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="label">Event Image (Max 2MB)</label>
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
                        {loading ? 'Creating...' : 'Create Event'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CreateEvent;
