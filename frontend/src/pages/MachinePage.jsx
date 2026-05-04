import React, { useState } from 'react';
import CoinSlot from '../components/CoinSlot';
import ScoreBar from '../components/ScoreBar';
import Game from '../components/Game';
import QRTicketModal from '../components/QRTicketModal';
import { finishGame } from '../api/ticketApi';

const MachinePage = () => {
  const [phase, setPhase] = useState('idle');
  const [result, setResult] = useState(null);

  const handleGameOver = async (ticketsWon) => {
    const { data, error } = await finishGame(ticketsWon);
    if (data) {
      setResult({ 
        ticketsWon, 
        claimUrl: data.claimUrl, 
        token: data.token 
      });
      setPhase('result');
    } else {
      console.error(error);
      // Fallback for demo if API is down
      setResult({ ticketsWon, claimUrl: window.location.href, token: 'offline' });
      setPhase('result');
    }
  };

  const handlePlayAgain = () => {
    setResult(null);
    setPhase('idle');
  };

  return (
    <div className="scanline grid-bg" style={{ minHeight: '100vh' }}>
      {phase === 'idle' && <CoinSlot onStart={() => setPhase('playing')} />}
      
      {phase === 'playing' && (
        <Game onGameOver={handleGameOver} />
      )}

      {phase === 'result' && (
        <>
            <div style={{ opacity: 0.3, pointerEvents: 'none' }}>
                <Game onGameOver={() => {}} />
            </div>
            <QRTicketModal 
                ticketsWon={result.ticketsWon}
                claimUrl={result.claimUrl}
                token={result.token}
                onClose={() => setPhase('idle')}
                onPlayAgain={handlePlayAgain}
            />
        </>
      )}
    </div>
  );
};

export default MachinePage;
