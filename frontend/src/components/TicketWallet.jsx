import React, { useEffect, useState } from 'react';

const TicketWallet = ({ wallet }) => {
  const [copied, setCopied] = useState(false);
  const [confetti, setConfetti] = useState([]);

  useEffect(() => {
    if (!wallet.isViewed) {
      const newConfetti = Array.from({ length: 20 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 2,
        color: ['var(--gold)', 'var(--teal)', 'var(--red)'][Math.floor(Math.random() * 3)]
      }));
      setConfetti(newConfetti);
    }
  }, [wallet.isViewed]);

  const handleCopy = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formattedDate = new Date(wallet.wonAt).toLocaleString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit'
  });

  return (
    <div className="animate-slide-up" style={{
      width: '100%',
      maxWidth: '420px',
      margin: '0 auto',
      textAlign: 'center',
      position: 'relative'
    }}>
      {confetti.map(c => (
        <div key={c.id} style={{
            position: 'absolute',
            top: '-20px',
            left: `${c.left}%`,
            width: '10px',
            height: '10px',
            background: c.color,
            borderRadius: '2px',
            animation: `slide-up 2s ease-out forwards`,
            animationDelay: `${c.delay}s`,
            opacity: 0,
            zIndex: -1
        }} />
      ))}

      <div style={{ marginBottom: '40px' }}>
        <div style={{ fontSize: '4rem', marginBottom: '10px' }}>🎟</div>
        <h2 style={{ color: 'var(--gold)', fontWeight: 800, fontSize: '1.2rem', textTransform: 'uppercase' }}>Your Tickets</h2>
        <div style={{ 
            fontSize: '6rem', 
            fontWeight: 800, 
            color: 'var(--gold)', 
            lineHeight: 1,
            textShadow: '0 0 30px rgba(245,200,66,0.3)'
        }}>
            {wallet.tickets}
        </div>
        <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>tickets won</p>
      </div>

      <div style={{ background: 'var(--surface)', padding: '30px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)' }}>
        <div style={{ marginBottom: '20px' }}>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '4px' }}>Won on</p>
            <p style={{ fontWeight: 700 }}>{formattedDate}</p>
        </div>

        <div style={{ marginBottom: '30px' }}>
            {wallet.isViewed ? (
                <span style={{ color: '#4ade80', fontSize: '0.8rem', background: 'rgba(74, 222, 128, 0.1)', padding: '4px 12px', borderRadius: '20px' }}>
                    ✓ Viewed before
                </span>
            ) : (
                <span style={{ color: 'var(--teal)', fontSize: '0.8rem', background: 'rgba(45, 212, 191, 0.1)', padding: '4px 12px', borderRadius: '20px' }}>
                    ✨ First time claimed!
                </span>
            )}
        </div>

        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '30px' }}>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '10px' }}>Share this page</p>
            <div style={{ display: 'flex', gap: '8px' }}>
                <input 
                    readOnly 
                    value={window.location.href}
                    style={{
                        flex: 1,
                        background: 'var(--surface-2)',
                        border: '1px solid var(--border)',
                        color: 'var(--text-muted)',
                        padding: '10px',
                        borderRadius: 'var(--radius)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.7rem'
                    }}
                />
                <button className="btn btn-teal" onClick={handleCopy} style={{ padding: '10px' }}>
                    {copied ? 'Copied!' : 'Copy'}
                </button>
            </div>
        </div>
      </div>

      <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '30px' }}>
        Bookmark this page to come back to your ticket balance anytime
      </p>
    </div>
  );
};

export default TicketWallet;
