import React, { useState } from 'react';

interface Props {
  splitId: number;
  onExerciseAdded: () => void;
}

const ExerciseForm: React.FC<Props> = ({ splitId, onExerciseAdded }) => {
  const [name, setName] = useState('');
  const [sets, setSets] = useState(0);
  const [reps, setReps] = useState(0);
  const [weight, setWeight] = useState(0);
  const [comment, setComment] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    await fetch(`http://localhost:5000/splits/${splitId}/exercises`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, sets, reps, weight, comment })
    });
    setName('');
    setSets(0);
    setReps(0);
    setWeight(0);
    setComment('');
    onExerciseAdded();
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', background: 'rgba(255,255,255,0.7)', borderRadius: 16, boxShadow: '0 2px 12px rgba(99,102,241,0.08)', padding: '16px 14px', backdropFilter: 'blur(2px)' }}>
      <input
        type="text"
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Exercise name"
        required
        style={{ padding: '10px 14px', borderRadius: 10, border: '1px solid #c7d2fe', fontSize: '1rem', background: '#f1f5f9', flex: 2, boxShadow: '0 1px 4px rgba(99,102,241,0.04)' }}
      />
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
        <label style={{ fontSize: '0.85rem', color: '#6366f1', marginBottom: 2 }}>Sets</label>
        <input
          type="number"
          value={sets === 0 ? '' : sets}
          onFocus={e => sets === 0 && setSets(NaN)}
          onChange={e => setSets(Number(e.target.value))}
          placeholder="Sets"
          min={0}
          required
          style={{ padding: '10px 14px', borderRadius: 10, border: '1px solid #c7d2fe', fontSize: '1rem', width: 80, background: '#f1f5f9', boxShadow: '0 1px 4px rgba(99,102,241,0.04)' }}
        />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
        <label style={{ fontSize: '0.85rem', color: '#6366f1', marginBottom: 2 }}>Reps</label>
        <input
          type="number"
          value={reps === 0 ? '' : reps}
          onFocus={e => reps === 0 && setReps(NaN)}
          onChange={e => setReps(Number(e.target.value))}
          placeholder="Reps"
          min={0}
          required
          style={{ padding: '10px 14px', borderRadius: 10, border: '1px solid #c7d2fe', fontSize: '1rem', width: 80, background: '#f1f5f9', boxShadow: '0 1px 4px rgba(99,102,241,0.04)' }}
        />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
        <label style={{ fontSize: '0.85rem', color: '#6366f1', marginBottom: 2 }}>Weight</label>
        <input
          type="number"
          value={weight === 0 ? '' : weight}
          onFocus={e => weight === 0 && setWeight(NaN)}
          onChange={e => setWeight(Number(e.target.value))}
          placeholder="Weight"
          min={0}
          required
          style={{ padding: '10px 14px', borderRadius: 10, border: '1px solid #c7d2fe', fontSize: '1rem', width: 80, background: '#f1f5f9', boxShadow: '0 1px 4px rgba(99,102,241,0.04)' }}
        />
      </div>
      <div style={{ width: '100%', marginTop: 8 }}>
        <label style={{ fontSize: '0.85rem', color: '#6366f1', marginBottom: 2, display: 'block' }}>Comment</label>
        <input
          type="text"
          value={comment}
          onChange={e => setComment(e.target.value)}
          placeholder="Add a note or comment"
          style={{
            padding: '10px 14px',
            borderRadius: 10,
            border: '1px solid #c7d2fe',
            fontSize: '1rem',
            background: '#f1f5f9',
            width: '100%',
            maxWidth: 320,
            boxShadow: '0 1px 4px rgba(99,102,241,0.04)',
            boxSizing: 'border-box',
            wordBreak: 'break-word',
          }}
        />
      </div>
      <button
        type="submit"
        style={{ background: 'linear-gradient(90deg, #6366f1 0%, #818cf8 100%)', color: '#fff', border: 'none', borderRadius: 10, padding: '12px 20px', fontWeight: 700, fontSize: '1rem', cursor: 'pointer', boxShadow: '0 2px 8px rgba(99,102,241,0.10)', transition: 'background 0.2s', marginLeft: 'auto' }}
        onMouseOver={e => (e.currentTarget.style.background = '#6366f1')}
        onMouseOut={e => (e.currentTarget.style.background = 'linear-gradient(90deg, #6366f1 0%, #818cf8 100%)')}
      >
        Add Exercise
      </button>
    </form>
  );
};

export default ExerciseForm;