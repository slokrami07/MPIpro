import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { claimTickets, markViewed } from '../api/ticketApi';
import TicketWallet from '../components/TicketWallet';

const ClaimPage = () => {
  const { token } = useParams();
  const [wallet, setWallet] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWallet = async () => {
      const { data, error } = await claimTickets(token);
      if (data) {
        setWallet(data);
        setLoading(false);
        // Mark as viewed after small delay
        setTimeout(() => markViewed(token), 2000);
      } else {
        setNotFound(true);
        setLoading(false);
      }
    };

    fetchWallet();
  }, [token]);

  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
        <div style={{ 
            width: '40px', 
            height: '40px', 
            border: '4px solid var(--teal)', 
            borderTopColor: 'transparent',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
        }} />
      </div>
    );
  }

  if (notFound) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', textAlign: 'center', padding: '20px' }}>
        <div style={{ fontSize: '4rem', marginBottom: '20px' }}>🔍</div>
        <h1 style={{ fontWeight: 800, marginBottom: '10px' }}>QR Code Not Found</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '30px' }}>This ticket QR code is invalid or expired.</p>
        <Link to="/" className="btn btn-teal">Play Now</Link>
      </div>
    );
  }

  return (
    <div className="grid-bg" style={{ minHeight: '100vh', padding: '20px' }}>
      <header style={{ 
          maxWidth: '1200px', 
          margin: '0 auto 40px', 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          padding: '20px 0'
      }}>
        <Link to="/" style={{ textDecoration: 'none', color: 'var(--text)', fontWeight: 800, fontSize: '1.2rem' }}>
            🎟 TICKET MACHINE
        </Link>
        <Link to="/" style={{ textDecoration: 'none', color: 'var(--teal)', fontWeight: 700 }}>
            Play Again →
        </Link>
      </header>

      <main>
        <TicketWallet wallet={wallet} />
      </main>
    </div>
  );
};

export default ClaimPage;
