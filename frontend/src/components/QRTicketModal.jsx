import React, { useEffect, useRef } from 'react';
import QRCode from 'qrcode';

const QRTicketModal = ({ ticketsWon, claimUrl, token, onClose, onPlayAgain }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (claimUrl && canvasRef.current) {
      QRCode.toCanvas(canvasRef.current, claimUrl, {
        width: 240,
        margin: 2,
        color: {
          dark: '#000000',
          light: '#ffffff'
        }
      });
    }
  }, [claimUrl]);

  const copyUrl = () => {
    navigator.clipboard.writeText(claimUrl);
    alert('Claim link copied to clipboard!');
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, width: '100%', height: '100%',
      background: 'rgba(0,0,0,0.95)',
      zIndex: 1000,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      backdropFilter: 'blur(15px)'
    }}>
      <div className="glass-panel animate-bounce-in" style={{
        width: '100%',
        maxWidth: '440px',
        overflow: 'hidden',
        textAlign: 'center',
        border: '1px solid var(--gold)'
      }}>
        <div style={{ 
            background: 'var(--gold)', 
            padding: '40px 20px', 
            color: 'var(--bg)',
            position: 'relative'
        }}>
            <div style={{ 
                position: 'absolute', 
                top: 0, left: 0, width: '100%', height: '100%',
                background: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(0,0,0,0.03) 10px, rgba(0,0,0,0.03) 20px)'
            }} />
            <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{ fontSize: '1.2rem', fontWeight: 800, letterSpacing: '2px' }}>WIN_CLAIMED</div>
                <div style={{ fontSize: '5rem', fontWeight: 900, lineHeight: 1, margin: '10px 0' }}>
                    {ticketsWon}
                </div>
                <div style={{ fontSize: '1.2rem', fontWeight: 800 }}>TICKETS_TOTAL</div>
            </div>
        </div>

        <div style={{ padding: '40px' }}>
            <div style={{
                background: '#fff',
                padding: '12px',
                borderRadius: '16px',
                display: 'inline-block',
                marginBottom: '25px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
            }}>
                <canvas ref={canvasRef} style={{ borderRadius: '8px' }} />
            </div>

            <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginBottom: '30px' }}>
                Scan to claim your balance.<br/>Works on any device.
            </p>

            <button 
                className="btn btn-teal" 
                onClick={onPlayAgain} 
                style={{ width: '100%', marginBottom: '15px', padding: '20px' }}
            >
                Play Again
            </button>
            <button 
                className="btn btn-ghost" 
                onClick={onClose} 
                style={{ width: '100%', background: 'transparent', color: 'var(--text-muted)', fontSize: '0.9rem' }}
            >
                Dismiss
            </button>

            <div style={{ marginTop: '30px', paddingTop: '20px', borderTop: '1px solid var(--border)' }}>
                <div 
                    onClick={copyUrl}
                    style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.7rem',
                        color: 'var(--gold)',
                        cursor: 'pointer',
                        textTransform: 'uppercase',
                        letterSpacing: '1px'
                    }}
                >
                    Copy claim URL instead →
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default QRTicketModal;
