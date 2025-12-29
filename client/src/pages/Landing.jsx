import { Link } from 'react-router-dom';

const Landing = () => {
    return (
        <div className="hero">
            <h1>
                Connect, Celebrate, <br />
                <span style={{ color: '#818cf8', background: 'none', WebkitTextFillColor: '#818cf8' }}>Experience.</span>
            </h1>
            <p>
                The ultimate platform to discover events, manage RSVPs, and create unforgettable memories.
                Experience the difference with our AI-powered event management.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <Link to="/register" className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
                    Get Started
                </Link>
                <Link to="/login" className="btn btn-outline" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
                    Login
                </Link>
            </div>

            <div className="container" style={{ marginTop: '6rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', textAlign: 'left' }}>
                <div className="card" style={{ background: 'rgba(255,255,255,0.03)' }}>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: '#818cf8' }}>🚀 Seamless RSVP</h3>
                    <p style={{ color: '#94a3b8' }}>Real-time capacity tracking ensures you never overbook.</p>
                </div>
                <div className="card" style={{ background: 'rgba(255,255,255,0.03)' }}>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: '#ec4899' }}>✨ AI Powered</h3>
                    <p style={{ color: '#94a3b8' }}>Generate captivating event descriptions with one click.</p>
                </div>
                <div className="card" style={{ background: 'rgba(255,255,255,0.03)' }}>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: '#22c55e' }}>🔒 Secure & Fast</h3>
                    <p style={{ color: '#94a3b8' }}>Built with modern security standards and JWT authentication.</p>
                </div>
            </div>
        </div>
    );
};

export default Landing;
