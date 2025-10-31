import React, { useState } from 'react';

interface Props {
  onSplitAdded: () => void;
}

const SplitForm: React.FC<Props> = ({ onSplitAdded }) => {
  const [name, setName] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    await fetch('http://localhost:5000/splits', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name })
    });
    setName('');
    onSplitAdded();
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 14, alignItems: 'center', marginBottom: 16, background: 'rgba(255,255,255,0.7)', borderRadius: 16, boxShadow: '0 2px 12px rgba(99,102,241,0.08)', padding: '18px 16px', backdropFilter: 'blur(2px)' }}>
      <input
        type="text"
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Split name (e.g. Push, Pull, Legs)"
        required
        style={{
          padding: '12px 16px',
          borderRadius: 10,
          border: '1px solid #c7d2fe',
          fontSize: '1.05rem',
          flex: 1,
          background: '#f1f5f9',
          boxShadow: '0 1px 4px rgba(99,102,241,0.04)',
        }}
      />
      <button
        type="submit"
        style={{
          background: 'linear-gradient(90deg, #6366f1 0%, #818cf8 100%)',
          color: '#fff',
          border: 'none',
          borderRadius: 10,
          padding: '12px 24px',
          fontWeight: 700,
          fontSize: '1.05rem',
          cursor: 'pointer',
          boxShadow: '0 2px 8px rgba(99,102,241,0.10)',
          transition: 'background 0.2s',
        }}
        onMouseOver={e => (e.currentTarget.style.background = '#6366f1')}
        onMouseOut={e => (e.currentTarget.style.background = 'linear-gradient(90deg, #6366f1 0%, #818cf8 100%)')}
      >
        Add Split
      </button>
    </form>
  );
};

export default SplitForm;