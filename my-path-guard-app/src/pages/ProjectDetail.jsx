// src/pages/ProjectDetail.jsx
import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ref, onValue, update } from 'firebase/database';
import { database } from '../config/firebase';
import { useAuth } from '../context/AuthContext';

export default function ProjectDetail() {
  const { projectId } = useParams();
  const [project, setProject] = useState(null);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(true);
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.setItem('lastSection', 'projects');
    localStorage.setItem('lastItemId', projectId);

    const projectRef = ref(database, `users/${currentUser.uid}/projects/${projectId}`);
    const unsubscribe = onValue(projectRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        setProject(data);
        setName(data.name);
        setDescription(data.description || '');
      } else {
        setProject(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [projectId, currentUser.uid]);

  const handleSave = async (e) => {
    e.preventDefault();
    
    try {
      const projectRef = ref(database, `users/${currentUser.uid}/projects/${projectId}`);
      await update(projectRef, {
        name,
        description,
        updatedAt: Date.now()
      });
      setEditing(false);
    } catch (error) {
      console.error('Error updating project:', error);
      alert('Failed to update project');
    }
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '2rem' }}>Loading project...</div>;
  }

  if (!project) {
    return (
      <div style={{ textAlign: 'center', padding: '2rem' }}>
        <h2>Project not found</h2>
        <Link to="/projects" style={{ color: '#3498db' }}>Back to Projects</Link>
      </div>
    );
  }

  return (
    <div>
      <div style={{ marginBottom: '1.5rem' }}>
        <Link to="/projects" style={{ color: '#3498db', textDecoration: 'none' }}>
          ← Back to Projects
        </Link>
      </div>

      {!editing ? (
        <div style={{
          backgroundColor: 'white',
          padding: '2rem',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'start',
            marginBottom: '1.5rem'
          }}>
            <div>
              <h1 style={{ marginTop: 0, marginBottom: '0.5rem', color: '#2c3e50' }}>
                {project.name}
              </h1>
              <p style={{ color: '#7f8c8d', fontSize: '0.9rem' }}>
                Created: {new Date(project.createdAt).toLocaleDateString()}
              </p>
              {project.updatedAt && (
                <p style={{ color: '#7f8c8d', fontSize: '0.9rem' }}>
                  Last updated: {new Date(project.updatedAt).toLocaleDateString()}
                </p>
              )}
            </div>
            <button
              onClick={() => setEditing(true)}
              style={{
                padding: '0.5rem 1.5rem',
                backgroundColor: '#3498db',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '1rem'
              }}
            >
              Edit
            </button>
          </div>

          <div>
            <h3 style={{ color: '#2c3e50', marginBottom: '0.5rem' }}>Description</h3>
            <p style={{ 
              color: '#555', 
              lineHeight: '1.6',
              whiteSpace: 'pre-wrap'
            }}>
              {project.description || 'No description yet.'}
            </p>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSave} style={{
          backgroundColor: 'white',
          padding: '2rem',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ marginTop: 0, marginBottom: '1.5rem', color: '#2c3e50' }}>
            Edit Project
          </h2>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: '#555' }}>
              Project Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '1rem',
                boxSizing: 'border-box'
              }}
              required
            />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: '#555' }}>
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows="8"
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '1rem',
                boxSizing: 'border-box',
                fontFamily: 'inherit',
                resize: 'vertical'
              }}
              placeholder="Enter project description..."
            />
          </div>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <button
              type="submit"
              style={{
                padding: '0.75rem 1.5rem',
                backgroundColor: '#27ae60',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '1rem'
              }}
            >
              Save Changes
            </button>
            <button
              type="button"
              onClick={() => {
                setEditing(false);
                setName(project.name);
                setDescription(project.description || '');
              }}
              style={{
                padding: '0.75rem 1.5rem',
                backgroundColor: '#95a5a6',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '1rem'
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}