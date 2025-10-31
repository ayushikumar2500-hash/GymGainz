import React, { useState, useEffect } from 'react';
import SplitForm from './components/SplitForm';
import ProgressTracker from './components/ProgressTracker';

const App: React.FC = () => {
  const [splits, setSplits] = useState<{ id: number; name: string }[]>([]);
  const [selectedSplitId, setSelectedSplitId] = useState<number | null>(null);
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    fetch('http://localhost:5000/splits')
      .then(res => res.json())
      .then(data => {
        setSplits(data);
        if (data.length > 0 && selectedSplitId === null) {
          setSelectedSplitId(data[0].id);
        }
      });
  }, [refresh]);

  const handleSplitAdded = () => setRefresh(r => r + 1);
  const handleTabClick = (id: number) => setSelectedSplitId(id);

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #a5b4fc 0%, #6366f1 100%)',
      fontFamily: 'Inter, Arial, sans-serif',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Glassy gradient background overlays */}
      <div style={{
        position: 'absolute',
        top: '-10%',
        left: '-10%',
        width: '120%',
        height: '40vh',
        background: 'radial-gradient(circle at 20% 40%, #818cf8 0%, #f8fafc 80%)',
        opacity: 0.5,
        filter: 'blur(40px)',
        zIndex: 0,
      }} />
      <div style={{
        position: 'absolute',
        bottom: '-10%',
        right: '-10%',
        width: '120%',
        height: '40vh',
        background: 'radial-gradient(circle at 80% 60%, #6366f1 0%, #e0e7ff 80%)',
        opacity: 0.4,
        filter: 'blur(60px)',
        zIndex: 0,
      }} />
      <header style={{
        background: 'linear-gradient(90deg, #6366f1 60%, #818cf8 100%)',
        color: '#fff',
        padding: '40px 0 32px 0',
        textAlign: 'center',
        boxShadow: '0 4px 24px rgba(99,102,241,0.15)',
        borderBottomLeftRadius: 32,
        borderBottomRightRadius: 32,
        position: 'relative',
        zIndex: 2,
        overflow: 'hidden',
      }}>
        <h1 style={{
          fontSize: '2.8rem',
          margin: 0,
          fontWeight: 800,
          letterSpacing: '-1px',
          textShadow: '0 2px 16px #6366f1',
          background: 'linear-gradient(90deg, #fff 60%, #a5b4fc 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}>🏋️‍♂️ GYM GAINZ</h1>
        <p style={{
          fontSize: '1.25rem',
          marginTop: 12,
          fontWeight: 500,
          color: 'rgba(255,255,255,0.85)',
          textShadow: '0 1px 8px #6366f1',
        }}>
          Track your workouts, manage splits, and monitor your progress!
        </p>
      </header>
      <main style={{
        maxWidth: 700,
        margin: '40px auto',
        padding: '0 16px',
        position: 'relative',
        zIndex: 2,
      }}>
        <div style={{
          background: 'rgba(255,255,255,0.85)',
          borderRadius: 24,
          boxShadow: '0 8px 32px rgba(99,102,241,0.12)',
          padding: 40,
          marginBottom: 24,
          backdropFilter: 'blur(12px)',
          border: '1px solid #e0e7ff',
          position: 'relative',
          transition: 'box-shadow 0.3s',
        }}>
          <SplitForm onSplitAdded={handleSplitAdded} />
        </div>
        {/* Split Tabs */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap' }}>
          {splits.map(split => (
            <button
              key={split.id}
              onClick={() => handleTabClick(split.id)}
              style={{
                background: selectedSplitId === split.id
                  ? 'linear-gradient(90deg, #6366f1 60%, #818cf8 100%)'
                  : 'rgba(99,102,241,0.08)',
                color: selectedSplitId === split.id ? '#fff' : '#6366f1',
                border: 'none',
                borderRadius: 12,
                padding: '10px 22px',
                fontWeight: 600,
                fontSize: '1.05rem',
                cursor: 'pointer',
                boxShadow: selectedSplitId === split.id
                  ? '0 2px 8px rgba(99,102,241,0.10)'
                  : '0 1px 4px rgba(99,102,241,0.04)',
                transition: 'background 0.2s',
                outline: selectedSplitId === split.id ? '2px solid #818cf8' : 'none',
              }}
            >
              {split.name}
            </button>
          ))}
        </div>
        {/* Only show ProgressTracker for selected split */}
        {selectedSplitId && (
          <ProgressTracker splitId={selectedSplitId} />
        )}
      </main>
      <footer style={{
        textAlign: 'center',
        color: '#fff',
        padding: '20px 0',
        fontSize: '1.05rem',
        background: 'linear-gradient(90deg, #6366f1 60%, #818cf8 100%)',
        boxShadow: '0 -2px 16px rgba(99,102,241,0.10)',
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
        position: 'relative',
        zIndex: 2,
        letterSpacing: '0.5px',
      }}>
        &copy; {new Date().getFullYear()} GYM GAINZ
      </footer>
    </div>
  );
};

export default App;