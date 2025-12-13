// src/pages/Profile.jsx
import { useState, useEffect } from 'react';
import { ref, onValue } from 'firebase/database';
import { database } from '../config/firebase';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { currentUser } = useAuth();
  const [stats, setStats] = useState({
    projectCount: 0,
    noteCount: 0
  });

  useEffect(() => {
    localStorage.setItem('lastSection', 'profile');

    // Count projects
    const projectsRef = ref(database, `users/${currentUser.uid}/projects`);
    const unsubProjects = onValue(projectsRef, (snapshot) => {
      const data = snapshot.val();
      setStats(prev => ({
        ...prev,
        projectCount: data ? Object.keys(data).length : 0
      }));
    });

    // Count notes
    const notesRef = ref(database, `users/${currentUser.uid}/notes`);
    const unsubNotes = onValue(notesRef, (snapshot) => {
      const data = snapshot.val();
      setStats(prev => ({
        ...prev,
        noteCount: data ? Object.keys(data).length : 0
      }));
    });

    return () => {
      unsubProjects();
      unsubNotes();
    };
  }, [currentUser.uid]);

  return (
    <div>
      <h1 style={{ marginBottom: '2rem', color: '#2c3e50' }}>👤 Profile</h1>

      <div style={{
        backgroundColor: 'white',
        padding: '2rem',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        marginBottom: '2rem'
      }}>
        <h2 style={{ marginTop: 0, marginBottom: '1.5rem', color: '#2c3e50' }}>
          Account Information
        </h2>
        
        <div style={{ marginBottom: '1rem' }}>
          <strong style={{ color: '#555' }}>Email:</strong>
          <p style={{ marginTop: '0.25rem', color: '#333', fontSize: '1.1rem' }}>
            {currentUser.email}
          </p>
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <strong style={{ color: '#555' }}>User ID:</strong>
          <p style={{ 
            marginTop: '0.25rem', 
            color: '#666', 
            fontSize: '0.9rem',
            fontFamily: 'monospace',
            backgroundColor: '#f8f9fa',
            padding: '0.5rem',
            borderRadius: '4px',
            wordBreak: 'break-all'
          }}>
            {currentUser.uid}
          </p>
        </div>

        <div>
          <strong style={{ color: '#555' }}>Account Created:</strong>
          <p style={{ marginTop: '0.25rem', color: '#333' }}>
            {new Date(currentUser.metadata.creationTime).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </p>
        </div>
      </div>

      <div style={{
        backgroundColor: 'white',
        padding: '2rem',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ marginTop: 0, marginBottom: '1.5rem', color: '#2c3e50' }}>
          Statistics
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1.5rem'
        }}>
          <div style={{
            backgroundColor: '#3498db',
            color: 'white',
            padding: '1.5rem',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
              {stats.projectCount}
            </div>
            <div style={{ fontSize: '1.1rem' }}>Projects</div>
          </div>

          <div style={{
            backgroundColor: '#9b59b6',
            color: 'white',
            padding: '1.5rem',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
              {stats.noteCount}
            </div>
            <div style={{ fontSize: '1.1rem' }}>Notes</div>
          </div>

          <div style={{
            backgroundColor: '#27ae60',
            color: 'white',
            padding: '1.5rem',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
              {stats.projectCount + stats.noteCount}
            </div>
            <div style={{ fontSize: '1.1rem' }}>Total Items</div>
          </div>
        </div>
      </div>
    </div>
  );
}