import React, { useEffect, useState } from 'react';
import ExerciseForm from './ExerciseForm';

interface Exercise {
  id: number;
  name: string;
  sets: number;
  reps: number;
  weight: number;
  comment?: string;
}

interface Split {
  id: number;
  name: string;
}

interface ProgressTrackerProps {
  splitId: number;
}

const ProgressTracker: React.FC<ProgressTrackerProps> = ({ splitId }) => {
  const [splitName, setSplitName] = useState<string>('');
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [refresh, setRefresh] = useState(0);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editValues, setEditValues] = useState<{ name: string; sets: number; reps: number; weight: number; comment: string }>({ name: '', sets: 0, reps: 0, weight: 0, comment: '' });
  const [showCommentId, setShowCommentId] = useState<number | null>(null);

  useEffect(() => {
    fetch('http://localhost:5000/splits')
      .then(res => res.json())
      .then(data => {
        const found = data.find((s: { id: number; name: string }) => s.id === splitId);
        setSplitName(found ? found.name : '');
      });
    fetch(`http://localhost:5000/splits/${splitId}/exercises`)
      .then(res => res.json())
      .then(data => setExercises(data));
  }, [splitId, refresh]);

  const handleRefresh = () => setRefresh(r => r + 1);

  const handleDeleteSplit = async (splitId: number) => {
    await fetch(`http://localhost:5000/splits/${splitId}`, { method: 'DELETE' });
    handleRefresh();
  };

  const handleDeleteExercise = async (exerciseId: number) => {
    await fetch(`http://localhost:5000/exercises/${exerciseId}`, { method: 'DELETE' });
    handleRefresh();
  };

  const handleEditClick = (ex: Exercise) => {
    setEditingId(ex.id);
    setEditValues({
      name: ex.name,
      sets: typeof ex.sets === 'number' ? ex.sets : 0,
      reps: typeof ex.reps === 'number' ? ex.reps : 0,
      weight: typeof ex.weight === 'number' ? ex.weight : 0,
      comment: ex.comment ?? ''
    });
  };

  const handleEditChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEditValues(prev => ({ ...prev, [name]: name === 'name' || name === 'comment' ? value : value === '' ? 0 : Number(value) }));
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId === null) return;
    await fetch(`http://localhost:5000/exercises/${editingId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(editValues)
    });
    setEditingId(null);
    handleRefresh();
  };

  const handleCancelEdit = () => {
    setEditingId(null);
  };

  const handleExerciseAdded = () => setRefresh(r => r + 1);

  return (
    <div style={{ background: 'rgba(255,255,255,0.85)', borderRadius: 24, boxShadow: '0 8px 32px rgba(99,102,241,0.10)', marginBottom: 36, padding: 28, backdropFilter: 'blur(4px)', border: '1px solid #e0e7ff', transition: 'box-shadow 0.2s' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
        <h3 style={{ fontSize: '1.35rem', fontWeight: 700, margin: 0, letterSpacing: '-0.5px' }}>{splitName || 'Split'}</h3>
        <button
          style={{
            background: 'rgba(239,68,68,0.08)',
            color: '#dc2626',
            border: 'none',
            borderRadius: '50%',
            padding: '4px 8px',
            fontWeight: 500,
            fontSize: '0.95rem',
            cursor: 'pointer',
            boxShadow: '0 2px 8px rgba(239,68,68,0.04)',
            minWidth: 28,
            minHeight: 28,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'background 0.2s',
            marginLeft: 12,
          }}
          title="Delete Split"
          onClick={async () => {
            await fetch(`http://localhost:5000/splits/${splitId}`, { method: 'DELETE' });
            window.location.reload();
          }}
        >
          Delete Split
        </button>
      </div>
      <ExerciseForm splitId={splitId} onExerciseAdded={handleExerciseAdded} />
      <ul style={{ listStyle: 'none', padding: 0, marginTop: 12 }}>
        {exercises.length === 0 ? (
          <li style={{ color: '#6366f1', fontSize: '1rem', padding: '12px 0', textAlign: 'center' }}>
            No exercises yet. Add your first exercise above!
          </li>
        ) : (
          exercises.map(ex => (
            <li key={ex.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(241,245,249,0.95)', borderRadius: 14, padding: '10px 16px', marginBottom: 8, boxShadow: '0 1px 6px rgba(99,102,241,0.04)', transition: 'box-shadow 0.2s' }}>
              {editingId === ex.id ? (
                <form onSubmit={handleEditSubmit} style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', width: '100%' }}>
                  <input name="name" value={editValues.name} onChange={handleEditChange} style={{ width: 100, padding: '4px 8px', borderRadius: 8, border: '1px solid #c7d2fe', fontSize: '0.95rem', background: '#fff' }} />
                  <input name="sets" type="number" value={editValues.sets} onChange={handleEditChange} style={{ width: 60, padding: '4px 8px', borderRadius: 8, border: '1px solid #c7d2fe', fontSize: '0.95rem', background: '#fff' }} />
                  <input name="reps" type="number" value={editValues.reps} onChange={handleEditChange} style={{ width: 60, padding: '4px 8px', borderRadius: 8, border: '1px solid #c7d2fe', fontSize: '0.95rem', background: '#fff' }} />
                  <input name="weight" type="number" value={editValues.weight} onChange={handleEditChange} style={{ width: 60, padding: '4px 8px', borderRadius: 8, border: '1px solid #c7d2fe', fontSize: '0.95rem', background: '#fff' }} />
                  <input name="comment" value={editValues.comment ?? ''} onChange={handleEditChange} placeholder="Comment" style={{ width: 180, padding: '4px 8px', borderRadius: 8, border: '1px solid #c7d2fe', fontSize: '0.95rem', background: '#fff' }} />
                  <button type="submit" style={{ background: 'linear-gradient(90deg, #6366f1 0%, #818cf8 100%)', color: '#fff', border: 'none', borderRadius: 8, padding: '4px 12px', fontWeight: 500, fontSize: '0.95rem', cursor: 'pointer', boxShadow: '0 2px 8px rgba(99,102,241,0.10)', marginLeft: 4 }}>Save</button>
                  <button type="button" onClick={handleCancelEdit} style={{ background: '#f1f5f9', color: '#6366f1', border: 'none', borderRadius: 8, padding: '4px 12px', fontWeight: 500, fontSize: '0.95rem', cursor: 'pointer', marginLeft: 4 }}>Cancel</button>
                </form>
              ) : (
                <>
                  <span style={{ fontSize: '1rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    <strong>{ex.name}</strong> &mdash; {ex.sets} sets x {ex.reps} reps @ {ex.weight}kg
                  </span>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button
                      type="button"
                      style={{ background: 'rgba(99,102,241,0.08)', color: '#6366f1', border: 'none', borderRadius: '50%', padding: '3px 7px', fontWeight: 500, fontSize: '1rem', cursor: 'pointer', minWidth: 24, minHeight: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 1px 4px rgba(99,102,241,0.04)' }}
                      title="Edit Exercise"
                      onClick={() => handleEditClick(ex)}
                    >
                      ✎
                    </button>
                    <button
                      type="button"
                      style={{ background: 'rgba(99,102,241,0.08)', color: '#6366f1', border: 'none', borderRadius: '50%', padding: '3px 7px', fontWeight: 500, fontSize: '1rem', cursor: 'pointer', minWidth: 24, minHeight: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 1px 4px rgba(99,102,241,0.04)' }}
                      title="Show Comment"
                      onClick={() => setShowCommentId(showCommentId === ex.id ? null : ex.id)}
                    >
                      💬
                    </button>
                    <button
                      type="button"
                      style={{ background: 'rgba(239,68,68,0.08)', color: '#dc2626', border: 'none', borderRadius: '50%', padding: '3px 7px', fontWeight: 500, fontSize: '1rem', cursor: 'pointer', minWidth: 24, minHeight: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 1px 4px rgba(239,68,68,0.04)' }}
                      title="Delete Exercise"
                      onClick={() => handleDeleteExercise(ex.id)}
                      onMouseOver={e => (e.currentTarget.style.background = 'rgba(239,68,68,0.18)')}
                      onMouseOut={e => (e.currentTarget.style.background = 'rgba(239,68,68,0.08)')}
                    >
                      ✕
                    </button>
                  </div>
                  {ex.comment && showCommentId === ex.id && (
                    <div style={{
                      marginTop: 6,
                      background: 'rgba(165,180,252,0.18)',
                      color: '#3730a3',
                      borderRadius: 10,
                      padding: '8px 12px',
                      fontSize: '0.97rem',
                      maxWidth: '100%',
                      width: '100%',
                      boxSizing: 'border-box',
                      boxShadow: '0 1px 4px rgba(99,102,241,0.04)',
                      wordBreak: 'break-word',
                      overflowWrap: 'break-word',
                      maxHeight: 120,
                      overflowY: 'auto',
                    }}>
                      <strong>Comment:</strong> {ex.comment}
                    </div>
                  )}
                </>
              )}
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

export default ProgressTracker;