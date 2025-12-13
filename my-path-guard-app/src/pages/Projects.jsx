// src/pages/Projects.jsx
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ref, push, onValue, remove } from 'firebase/database';
import { database } from '../config/firebase';
import { useAuth } from '../context/AuthContext';

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [newProjectName, setNewProjectName] = useState('');
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!currentUser) return;
    
    localStorage.setItem('lastSection', 'projects');
    
    const projectsRef = ref(database, `users/${currentUser.uid}/projects`);
    const unsubscribe = onValue(projectsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const projectsList = Object.keys(data).map(key => ({
          id: key,
          ...data[key]
        }));
        setProjects(projectsList);
      } else {
        setProjects([]);
      }
      setLoading(false);
    }, (error) => {
      console.error('Error fetching projects:', error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [currentUser]);

  const handleCreateProject = async (e) => {
    e.preventDefault();
    
    if (!newProjectName.trim()) {
      alert('Please enter a project name');
      return;
    }

    if (!currentUser) {
      alert('You must be logged in to create projects');
      return;
    }

    try {
      setCreating(true);
      console.log('Creating project:', newProjectName);
      
      const projectsRef = ref(database, `users/${currentUser.uid}/projects`);
      const newProject = await push(projectsRef, {
        name: newProjectName.trim(),
        description: '',
        createdAt: Date.now()
      });
      
      console.log('Project created with ID:', newProject.key);
      setNewProjectName('');
      navigate(`/projects/${newProject.key}`);
    } catch (error) {
      console.error('Error creating project:', error);
      alert('Failed to create project: ' + error.message);
    } finally {
      setCreating(false);
    }
  };

  const handleDeleteProject = async (projectId) => {
    if (!window.confirm('Are you sure you want to delete this project?')) return;

    try {
      const projectRef = ref(database, `users/${currentUser.uid}/projects/${projectId}`);
      await remove(projectRef);
      
      // Clear localStorage if this was the last opened item
      if (localStorage.getItem('lastItemId') === projectId) {
        localStorage.removeItem('lastItemId');
      }
    } catch (error) {
      console.error('Error deleting project:', error);
      alert('Failed to delete project: ' + error.message);
    }
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '2rem' }}>Loading projects...</div>;
  }

  return (
    <div>
      <h1 style={{ marginBottom: '2rem', color: '#2c3e50' }}>📁 Projects</h1>

      <form onSubmit={handleCreateProject} style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <input
            type="text"
            value={newProjectName}
            onChange={(e) => setNewProjectName(e.target.value)}
            placeholder="New project name..."
            disabled={creating}
            style={{
              flex: 1,
              padding: '0.75rem',
              border: '1px solid #ddd',
              borderRadius: '4px',
              fontSize: '1rem',
              opacity: creating ? 0.6 : 1
            }}
          />
          <button
            type="submit"
            disabled={creating || !newProjectName.trim()}
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: creating || !newProjectName.trim() ? '#95a5a6' : '#3498db',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              fontSize: '1rem',
              cursor: creating || !newProjectName.trim() ? 'not-allowed' : 'pointer',
              fontWeight: '600',
              minWidth: '150px'
            }}
          >
            {creating ? 'Creating...' : 'Create Project'}
          </button>
        </div>
      </form>

      {projects.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '3rem',
          backgroundColor: '#f8f9fa',
          borderRadius: '8px',
          color: '#666'
        }}>
          <p style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>No projects yet.</p>
          <p style={{ fontSize: '0.9rem' }}>Create your first project using the form above!</p>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.5rem'
        }}>
          {projects.map((project) => (
            <div
              key={project.id}
              style={{
                backgroundColor: 'white',
                padding: '1.5rem',
                borderRadius: '8px',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                border: '1px solid #e0e0e0',
                transition: 'transform 0.2s, box-shadow 0.2s'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 4px 8px rgba(0,0,0,0.15)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
              }}
            >
              <h3 style={{ marginTop: 0, marginBottom: '0.5rem', color: '#2c3e50' }}>
                {project.name}
              </h3>
              <p style={{ color: '#7f8c8d', fontSize: '0.9rem', marginBottom: '1rem' }}>
                Created: {new Date(project.createdAt).toLocaleDateString()}
              </p>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <Link
                  to={`/projects/${project.id}`}
                  style={{
                    flex: 1,
                    padding: '0.5rem',
                    backgroundColor: '#3498db',
                    color: 'white',
                    textDecoration: 'none',
                    borderRadius: '4px',
                    textAlign: 'center',
                    fontSize: '0.9rem',
                    fontWeight: '500'
                  }}
                >
                  View
                </Link>
                <button
                  onClick={() => handleDeleteProject(project.id)}
                  style={{
                    padding: '0.5rem 1rem',
                    backgroundColor: '#e74c3c',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    fontWeight: '500'
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}