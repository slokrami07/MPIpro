import React from 'react';

const ScoreBar = ({ tickets, timeLeft, coinsTotal }) => {
  const isWarning = timeLeft < 10;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      background: 'rgba(13, 13, 13, 0.8)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid var(--border)',
      padding: '15px 20px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      zIndex: 50
    }}>
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: '8px',
        transform: `scale(${tickets > 0 ? 1.1 : 1})`,
        transition: 'transform 0.1s ease-out'
      }}>
        <span style={{ fontSize: '1.5rem' }}>🎟</span>
        <span style={{ 
            fontFamily: 'var(--font-mono)', 
            fontSize: '1.2rem', 
            fontWeight: 700, 
            color: 'var(--gold)',
            minWidth: '60px'
        }}>
            {tickets.toString().padStart(4, '0')}
        </span>
      </div>

      <div style={{
        fontFamily: 'var(--font-mono)',
        fontSize: '1.5rem',
        fontWeight: 700,
        color: isWarning ? 'var(--red)' : 'var(--text)',
        background: isWarning ? 'rgba(239, 68, 68, 0.1)' : 'transparent',
        padding: '2px 10px',
        borderRadius: '4px'
      }}>
        00:{timeLeft.toString().padStart(2, '0')}
      </div>

      <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
        COINS: <span style={{ color: 'var(--text)' }}>{coinsTotal}</span>
      </div>
    </div>
  );
};

export default ScoreBar;
