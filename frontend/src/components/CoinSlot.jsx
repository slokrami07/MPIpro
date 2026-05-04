import React, { useState } from 'react';

const CoinSlot = ({ onStart }) => {
  const [isInserting, setIsInserting] = useState(false);

  const handleStart = () => {
    setIsInserting(true);
    setTimeout(() => {
      onStart();
    }, 1000);
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      padding: '40px 20px',
      position: 'relative',
      background: 'radial-gradient(circle at center, #111 0%, #000 100%)'
    }}>
      <div className="glass-panel perspective-kiosk animate-bounce-in" style={{
        padding: '80px 40px 60px',
        width: '100%',
        maxWidth: '560px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'visible',
        border: '1px solid rgba(255,255,255,0.1)'
      }}>
        {/* Floating background glows */}
        <div style={{ position: 'absolute', top: '-10%', left: '50%', transform: 'translateX(-50%)', width: '200px', height: '200px', background: 'var(--gold-glow)', filter: 'blur(80px)', borderRadius: '50%', zIndex: -1 }} />

        {/* Decorative corner accents - More sophisticated */}
        <div style={{ position: 'absolute', top: -5, left: -5, width: 40, height: 40, borderTop: '2px solid var(--gold)', borderLeft: '2px solid var(--gold)', borderRadius: '12px 0 0 0' }} />
        <div style={{ position: 'absolute', bottom: -5, right: -5, width: 40, height: 40, borderBottom: '2px solid var(--gold)', borderRight: '2px solid var(--gold)', borderRadius: '0 0 12px 0' }} />
        
        <div style={{
            background: 'var(--gold)',
            color: '#000',
            display: 'inline-block',
            padding: '4px 14px',
            borderRadius: '4px',
            fontSize: '0.75rem',
            fontWeight: 900,
            marginBottom: '30px',
            letterSpacing: '4px',
            boxShadow: '0 0 20px var(--gold-glow)'
        }}>STATION_042_READY</div>

        <h1 style={{
          fontSize: '5.5rem',
          fontWeight: 900,
          color: '#fff',
          marginBottom: '10px',
          letterSpacing: '-3px',
          lineHeight: 0.85,
          fontFamily: 'var(--font-display)',
          textShadow: '0 10px 30px rgba(0,0,0,0.5)'
        }}>TICKET<br/><span style={{ color: 'var(--gold)' }}>MACHINE</span></h1>
        
        <p style={{ color: 'var(--text-muted)', marginBottom: '60px', fontSize: '1.2rem', letterSpacing: '1px' }}>
            Earn digital tickets. Anonymous claiming.
        </p>

        <div style={{
          width: '200px',
          height: '100px',
          background: '#000',
          margin: '0 auto 60px',
          borderRadius: '12px',
          border: '4px solid #1a1a1a',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          boxShadow: 'inset 0 0 40px #000'
        }}>
          {/* Animated slot glow */}
          <div style={{
            width: '80%',
            height: '8px',
            background: isInserting ? 'var(--gold)' : '#222',
            borderRadius: '4px',
            boxShadow: isInserting ? '0 0 30px var(--gold)' : '0 0 10px rgba(255,255,255,0.05)',
            transition: 'all 0.4s'
          }} />
          
          {isInserting && (
            <div style={{
              position: 'absolute',
              width: '45px',
              height: '45px',
              background: 'var(--gold)',
              borderRadius: '50%',
              top: '-100px',
              animation: 'coin-fall 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards',
              boxShadow: '0 0 40px var(--gold-glow)'
            }} />
          )}
        </div>

        <button 
          className="btn btn-gold"
          onClick={handleStart}
          disabled={isInserting}
          style={{ 
            width: '100%', 
            padding: '28px', 
            fontSize: '1.5rem',
            color: '#000',
            fontWeight: 900,
            background: isInserting ? '#555' : 'var(--gold)',
            boxShadow: isInserting ? 'none' : '0 15px 40px var(--gold-glow)',
            position: 'relative',
            zIndex: 10
          }}
        >
          {isInserting ? 'INITIALIZING...' : 'START GAME'}
        </button>

        <div style={{ marginTop: '50px', display: 'flex', justifyContent: 'center', gap: '40px', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '40px' }}>
            <div>
                <div style={{ color: '#fff', fontWeight: 900, fontSize: '1.4rem' }}>30S</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '2px' }}>SESSION_TIME</div>
            </div>
            <div style={{ width: '1px', background: 'rgba(255,255,255,0.1)' }} />
            <div>
                <div style={{ color: 'var(--teal)', fontWeight: 900, fontSize: '1.4rem' }}>∞</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '2px' }}>MAX_TICKETS</div>
            </div>
        </div>
      </div>

      <div className="ticker-container" style={{ position: 'fixed', bottom: 0 }}>
        <div className="ticker-text">
          🎟 CATCH COINS 🏆 WIN TICKETS ✨ SCAN QR 🎟 CATCH COINS 🏆 WIN TICKETS ✨ SCAN QR 🎟 CATCH COINS 🏆 WIN TICKETS ✨ SCAN QR 🎟 CATCH COINS 🏆 WIN TICKETS ✨ SCAN QR
        </div>
      </div>
    </div>
  );
};

export default CoinSlot;
