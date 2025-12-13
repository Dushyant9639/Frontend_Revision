// src/pages/NoteDetail.jsx
import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ref, onValue, update } from 'firebase/database';
import { database } from '../config/firebase';
import { useAuth } from '../context/AuthContext';

export default function NoteDetail() {
  const { noteId } = useParams();
  const [note, setNote] = useState(null);
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.setItem('lastSection', 'notes');
    localStorage.setItem('lastItemId', noteId);

    const noteRef = ref(database, `users/${currentUser.uid}/notes/${noteId}`);
    const unsubscribe = onValue(noteRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        setNote(data);
        setTitle(data.title);
        setContent(data.content || '');
      } else {
        setNote(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [noteId, currentUser.uid]);

  const handleSave = async (e) => {
    e.preventDefault();
    
    try {
      const noteRef = ref(database, `users/${currentUser.uid}/notes/${noteId}`);
      await update(noteRef, {
        title,
        content,
        updatedAt: Date.now()
      });
      setEditing(false);
    } catch (error) {
      console.error('Error updating note:', error);
      alert('Failed to update note');
    }
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '2rem' }}>Loading note...</div>;
  }

  if (!note) {
    return (
      <div style={{ textAlign: 'center', padding: '2rem' }}>
        <h2>Note not found</h2>
        <Link to="/notes" style={{ color: '#9b59b6' }}>Back to Notes</Link>
      </div>
    );
  }

  return (
    <div>
      <div style={{ marginBottom: '1.5rem' }}>
        <Link to="/notes" style={{ color: '#9b59b6', textDecoration: 'none' }}>
          ← Back to Notes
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
                {note.title}
              </h1>
              <p style={{ color: '#7f8c8d', fontSize: '0.9rem' }}>
                Created: {new Date(note.createdAt).toLocaleDateString()}
              </p>
              {note.updatedAt && (
                <p style={{ color: '#7f8c8d', fontSize: '0.9rem' }}>
                  Last updated: {new Date(note.updatedAt).toLocaleDateString()}
                </p>
              )}
            </div>
            <button
              onClick={() => setEditing(true)}
              style={{
                padding: '0.5rem 1.5rem',
                backgroundColor: '#9b59b6',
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
            <h3 style={{ color: '#2c3e50', marginBottom: '0.5rem' }}>Content</h3>
            <div style={{ 
              color: '#555', 
              lineHeight: '1.8',
              whiteSpace: 'pre-wrap',
              minHeight: '200px',
              padding: '1rem',
              backgroundColor: '#f8f9fa',
              borderRadius: '4px'
            }}>
              {note.content || 'No content yet.'}
            </div>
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
            Edit Note
          </h2>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: '#555' }}>
              Note Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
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
              Content
            </label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows="15"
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
              placeholder="Write your note content here..."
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
                setTitle(note.title);
                setContent(note.content || '');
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