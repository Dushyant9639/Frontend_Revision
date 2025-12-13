// src/components/Navbar.jsx
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <nav style={{
      backgroundColor: '#2c3e50',
      padding: '1rem 2rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
        <h1 style={{ 
          color: '#ecf0f1', 
          margin: 0,
          fontSize: '1.5rem',
          fontWeight: 'bold'
        }}>
          🔒 PathGuard
        </h1>
        {currentUser && (
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <Link to="/projects" style={linkStyle}>Projects</Link>
            <Link to="/notes" style={linkStyle}>Notes</Link>
            <Link to="/profile" style={linkStyle}>Profile</Link>
          </div>
        )}
      </div>
      {currentUser && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ color: '#ecf0f1', fontSize: '0.9rem' }}>
            {currentUser.email}
          </span>
          <button onClick={handleLogout} style={{
            backgroundColor: '#e74c3c',
            color: 'white',
            border: 'none',
            padding: '0.5rem 1rem',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '0.9rem',
            fontWeight: '500'
          }}>
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}

const linkStyle = {
  color: '#ecf0f1',
  textDecoration: 'none',
  fontSize: '1rem',
  fontWeight: '500',
  transition: 'color 0.2s'
};