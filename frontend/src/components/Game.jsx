import React, { useEffect, useRef, useState } from 'react';

const Game = ({ onGameOver }) => {
  const canvasRef = useRef(null);
  const [tickets, setTickets] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [gameState, setGameState] = useState('countdown');
  const [countdown, setCountdown] = useState(3);
  
  const ticketsRef = useRef(0);
  const basketX = useRef(160);
  const coins = useRef([]);
  const animFrameRef = useRef(null);
  const lastCoinSpawn = useRef(0);
  const coinCount = useRef(0);
  const keys = useRef({});
  const gameStartTime = useRef(null);
  const lastFrameTime = useRef(Date.now());
  const particles = useRef([]);

  const moveLeft = useRef(false);
  const moveRight = useRef(false);

  useEffect(() => {
    if (gameState === 'countdown') {
      const timer = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            setGameState('playing');
            gameStartTime.current = Date.now();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }

    if (gameState !== 'playing') return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    const update = () => {
      const now = Date.now();
      const deltaTime = (now - lastFrameTime.current) / 16.67;
      lastFrameTime.current = now;

      const elapsed = (now - gameStartTime.current) / 1000;
      
      const remaining = Math.max(0, 30 - Math.floor(elapsed));
      if (remaining !== timeLeft) setTimeLeft(remaining);
      if (remaining <= 0) {
        setGameState('finished');
        setTimeout(() => onGameOver(ticketsRef.current), 800);
        return;
      }

      const moveSpeed = 10 * deltaTime;
      if (keys.current['ArrowLeft'] || moveLeft.current) {
        basketX.current = Math.max(0, basketX.current - moveSpeed);
      }
      if (keys.current['ArrowRight'] || moveRight.current) {
        basketX.current = Math.min(320, basketX.current + moveSpeed);
      }

      const spawnInterval = 700 - (elapsed * 15); 
      if (now - lastCoinSpawn.current > spawnInterval) {
        coinCount.current++;
        const isGold = coinCount.current % 5 === 0;
        coins.current.push({
          x: Math.random() * 370 + 15,
          y: -20,
          speed: (4 + (elapsed * 0.1)) * deltaTime,
          type: isGold ? 'gold' : 'normal',
          radius: isGold ? 20 : 15,
          rot: Math.random() * Math.PI * 2
        });
        lastCoinSpawn.current = now;
      }

      coins.current = coins.current.filter(coin => {
        coin.y += coin.speed;
        coin.rot += 0.08 * deltaTime;

        const basketY = 460;
        const caught = coin.y + coin.radius > basketY && 
                       coin.x > basketX.current - 15 && 
                       coin.x < basketX.current + 95;

        if (caught) {
          const points = coin.type === 'gold' ? 50 : 10;
          ticketsRef.current += points;
          setTickets(ticketsRef.current);
          
          for(let i=0; i<12; i++) {
            particles.current.push({
                x: coin.x,
                y: basketY,
                vx: (Math.random() - 0.5) * 6,
                vy: -Math.random() * 8,
                life: 40,
                color: coin.type === 'gold' ? '#f5c842' : '#2dd4bf',
                size: Math.random() * 5 + 2
            });
          }
          return false;
        }

        return coin.y < 520;
      });

      particles.current = particles.current.filter(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.3;
        p.life--;
        return p.life > 0;
      });

      ctx.clearRect(0, 0, 400, 500);
      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, 400, 500);

      // Grid for game background
      ctx.strokeStyle = '#111';
      ctx.lineWidth = 1;
      for(let x=0; x<400; x+=40) { ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,500); ctx.stroke(); }
      for(let y=0; y<500; y+=40) { ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(400,y); ctx.stroke(); }

      coins.current.forEach(coin => {
        ctx.save();
        ctx.translate(coin.x, coin.y);
        ctx.rotate(coin.rot);
        
        ctx.beginPath();
        ctx.arc(0, 0, coin.radius, 0, Math.PI * 2);
        ctx.fillStyle = coin.type === 'gold' ? '#f5c842' : '#2dd4bf';
        ctx.fill();
        
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = coin.type === 'gold' ? '#fff' : '#050505';
        ctx.font = `bold ${coin.radius}px Syne`;
        ctx.textAlign = 'center';
        ctx.fillText(coin.type === 'gold' ? '★' : '$', 0, coin.radius/3);
        ctx.restore();
      });

      ctx.shadowBlur = 20;
      ctx.shadowColor = '#2dd4bf';
      ctx.fillStyle = '#2dd4bf';
      ctx.beginPath();
      ctx.roundRect(basketX.current, 460, 80, 24, 8);
      ctx.fill();
      ctx.shadowBlur = 0;

      particles.current.forEach(p => {
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.life / 40;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      });
      ctx.globalAlpha = 1;

      animFrameRef.current = requestAnimationFrame(update);
    };

    lastFrameTime.current = Date.now();
    animFrameRef.current = requestAnimationFrame(update);

    const handleKeyDown = (e) => { keys.current[e.key] = true; };
    const handleKeyUp = (e) => { keys.current[e.key] = false; };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [gameState]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: '100px', height: '100vh', position: 'relative' }}>
      <div style={{ position: 'fixed', top: '30px', left: '50%', transform: 'translateX(-50%)', zIndex: 60, display: 'flex', gap: '40px', background: 'var(--surface)', padding: '10px 30px', borderRadius: '40px', border: '1px solid var(--border-bright)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '1.2rem' }}>🎟</span>
            <span style={{ fontFamily: 'Space Mono', fontSize: '1.5rem', fontWeight: 800, color: 'var(--gold)' }}>{tickets.toString().padStart(4, '0')}</span>
        </div>
        <div style={{ width: '1px', background: 'var(--border)' }} />
        <div style={{ fontFamily: 'Space Mono', fontSize: '1.5rem', fontWeight: 800, color: timeLeft < 10 ? 'var(--red)' : '#fff' }}>
            00:{timeLeft.toString().padStart(2, '0')}
        </div>
      </div>

      <div style={{ position: 'relative' }}>
        <canvas 
            ref={canvasRef} 
            width={400} 
            height={500} 
            style={{ 
                background: '#000', 
                borderRadius: '20px', 
                border: '8px solid var(--surface-2)',
                maxWidth: '90vw',
                boxShadow: '0 0 40px rgba(0,0,0,0.5)'
            }} 
        />

        {gameState === 'countdown' && (
            <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                fontSize: '10rem',
                fontWeight: 900,
                color: 'var(--gold)',
                textShadow: '0 0 60px var(--gold-glow)',
                zIndex: 100,
                fontFamily: 'Syne'
            }}>
                {countdown}
            </div>
        )}

        {gameState === 'finished' && (
            <div className="animate-bounce-in" style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                background: 'var(--gold)',
                padding: '20px 60px',
                borderRadius: '12px',
                fontSize: '2.5rem',
                fontWeight: 900,
                color: 'var(--bg)',
                zIndex: 100,
                boxShadow: '0 0 50px var(--gold-glow)'
            }}>
                TIME'S UP!
            </div>
        )}
      </div>

      <div style={{ display: 'flex', gap: '20px', marginTop: '30px', width: '100%', maxWidth: '400px', padding: '0 20px' }}>
        <button 
          className="btn btn-teal" 
          style={{ flex: 1, padding: '25px', fontSize: '2.5rem' }}
          onPointerDown={() => { moveLeft.current = true; }}
          onPointerUp={() => { moveLeft.current = false; }}
        >←</button>
        <button 
          className="btn btn-teal" 
          style={{ flex: 1, padding: '25px', fontSize: '2.5rem' }}
          onPointerDown={() => { moveRight.current = true; }}
          onPointerUp={() => { moveRight.current = false; }}
        >→</button>
      </div>
      
      <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '20px' }}>
        USE ARROW KEYS OR BUTTONS TO MOVE
      </p>
    </div>
  );
};

export default Game;
