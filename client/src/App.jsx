import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { useContext } from 'react';
import Navbar from './components/Navbar';
import AuthContext from './context/AuthContext';

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import CreateEvent from './pages/CreateEvent';
import EditEvent from './pages/EditEvent';
import MyEvents from './pages/MyEvents';
import EventDetails from './pages/EventDetails';
import Landing from './pages/Landing';

const ProtectedRoute = ({ children }) => {
    const { user, loading } = useContext(AuthContext);
    if (loading) return <div className="container" style={{ padding: '2rem', color: '#fff' }}>Loading...</div>;
    return user ? children : <Navigate to="/login" />;
};

// Separate component to consume AuthContext inside Router
const AuthConsumer = () => {
    const { user, loading } = useContext(AuthContext);

    if (loading) return <div className="container" style={{ padding: '2rem', color: '#fff' }}>Loading...</div>;

    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            {/* Show Navbar on all pages, or conditionally if desired. Keeping it simple. */}
            <Navbar />
            <div style={{ flex: 1 }}>
                <Routes>
                    {/* Public Route: Landing. If logged in, go to Dashboard */}
                    <Route path="/" element={user ? <Navigate to="/dashboard" /> : <Landing />} />

                    {/* Auth Routes: If logged in, go to Dashboard */}
                    <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <Login />} />
                    <Route path="/register" element={user ? <Navigate to="/dashboard" /> : <Register />} />

                    {/* Protected Routes */}
                    <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                    <Route path="/create-event" element={<ProtectedRoute><CreateEvent /></ProtectedRoute>} />
                    <Route path="/edit-event/:id" element={<ProtectedRoute><EditEvent /></ProtectedRoute>} />
                    <Route path="/my-events" element={<ProtectedRoute><MyEvents /></ProtectedRoute>} />

                    {/* Publicly viewable event details? Or Protected? User asked for "View Events" as generic req. 
                        Usually details should be viewable, but RSVP requires auth. 
                        Let's keep details public for sharing, but RSVP is protected (handled in component).
                    */}
                    <Route path="/events/:id" element={<EventDetails />} />

                    <Route path="*" element={<Navigate to="/" />} />
                </Routes>
            </div>
            <footer style={{ textAlign: 'center', padding: '2rem', borderTop: '1px solid rgba(255,255,255,0.05)', color: '#64748b', fontSize: '0.875rem' }}>
                © 2025 Mini Event Platform. Built by Hemachand Ravulapalli.
            </footer>
        </div>
    );
};

function App() {
    return (
        <AuthProvider>
            <Router>
                <AuthConsumer />
            </Router>
        </AuthProvider>
    );
}

export default App;
