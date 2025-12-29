import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="container nav-content">
                <Link to="/" className="logo">
                    <img src="/logo.svg" alt="Logo" style={{ height: '32px', width: '32px' }} />
                    MiniEvent<span style={{ color: 'white' }}>Platform</span>
                </Link>

                <div className="nav-links">
                    <Link to="/" className="nav-link">Explore</Link>

                    {user ? (
                        <>
                            <Link to="/my-events" className="nav-link">My Dashboard</Link>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <span style={{ fontSize: '0.875rem', color: '#94a3b8' }}>Hi, {user.name}</span>
                                <button onClick={handleLogout} className="btn btn-outline" style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}>
                                    Logout
                                </button>
                            </div>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="nav-link">Login</Link>
                            <Link to="/register" className="btn btn-primary" style={{ marginLeft: '0.5rem' }}>
                                Sign Up
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
