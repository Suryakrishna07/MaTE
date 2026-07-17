import React, { useState, useEffect, useRef } from 'react';
import { Gamepad2, Play, RotateCcw, Award, ShieldAlert, Sparkles } from 'lucide-react';

export default function OfflineGame() {
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'gameover'>('idle');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    return Number(localStorage.getItem('mate_game_high_score') || '0');
  });
  const [playerX, setPlayerX] = useState(50); // percentage 0-100
  const [items, setItems] = useState<{ id: number; x: number; y: number; type: 'samosa' | 'maggi' | 'bomb'; speed: number }[]>([]);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const animationFrameId = useRef<number | null>(null);
  const itemCounter = useRef(0);

  // Play synthetic retro game sound
  const playSound = (type: 'catch' | 'explosion' | 'start') => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      if (type === 'catch') {
        osc.frequency.setValueAtTime(440, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.1);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.12);
        osc.start();
        osc.stop(ctx.currentTime + 0.12);
      } else if (type === 'explosion') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(150, ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(40, ctx.currentTime + 0.4);
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.45);
        osc.start();
        osc.stop(ctx.currentTime + 0.45);
      } else if (type === 'start') {
        osc.frequency.setValueAtTime(300, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(600, ctx.currentTime + 0.25);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
        osc.start();
        osc.stop(ctx.currentTime + 0.3);
      }
    } catch (e) {
      // Ignored if blocked by browser autoplay policy
    }
  };

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameState !== 'playing') return;
      if (e.key === 'ArrowLeft') {
        setPlayerX((prev) => Math.max(5, prev - 10));
      } else if (e.key === 'ArrowRight') {
        setPlayerX((prev) => Math.min(95, prev + 10));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState]);

  // Touch/Mouse click controls on container
  const handleContainerInteraction = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    if (gameState !== 'playing' || !containerRef.current) return;
    
    let clientX = 0;
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
    } else {
      clientX = e.clientX;
    }
    
    const rect = containerRef.current.getBoundingClientRect();
    const relativeX = ((clientX - rect.left) / rect.width) * 100;
    setPlayerX(Math.max(5, Math.min(95, relativeX)));
  };

  // Main game loop
  useEffect(() => {
    if (gameState !== 'playing') {
      if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
      return;
    }

    const loop = () => {
      // Spawn items
      if (Math.random() < 0.03 && items.length < 5) {
        itemCounter.current += 1;
        const types: ('samosa' | 'maggi' | 'bomb')[] = ['samosa', 'samosa', 'maggi', 'bomb'];
        const chosenType = types[Math.floor(Math.random() * types.length)];
        
        setItems((prev) => [
          ...prev,
          {
            id: itemCounter.current,
            x: Math.random() * 90 + 5,
            y: 0,
            type: chosenType,
            speed: Math.random() * 1.5 + 1.5 + (score * 0.05), // speed increases with score
          },
        ]);
      }

      // Update positions
      setItems((prev) => {
        const nextItems: typeof prev = [];
        let hitBomb = false;
        let caughtCount = 0;

        for (const item of prev) {
          const nextY = item.y + item.speed;

          // Check hit/collision (Y is around 82% to 90%, X is close to playerX)
          if (nextY >= 82 && nextY <= 90 && Math.abs(item.x - playerX) < 12) {
            if (item.type === 'bomb') {
              hitBomb = true;
            } else {
              caughtCount += item.type === 'maggi' ? 20 : 10;
              playSound('catch');
            }
            continue; // Item caught or exploded, don't keep in list
          }

          // If item falls off screen
          if (nextY > 100) {
            continue;
          }

          nextItems.push({ ...item, y: nextY });
        }

        if (hitBomb) {
          playSound('explosion');
          setGameState('gameover');
          setItems([]);
          return [];
        }

        if (caughtCount > 0) {
          setScore((s) => {
            const nextScore = s + caughtCount;
            if (nextScore > highScore) {
              setHighScore(nextScore);
              localStorage.setItem('mate_game_high_score', String(nextScore));
            }
            return nextScore;
          });
        }

        return nextItems;
      });

      animationFrameId.current = requestAnimationFrame(loop);
    };

    animationFrameId.current = requestAnimationFrame(loop);
    return () => {
      if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
    };
  }, [gameState, playerX, score, highScore]);

  const startGame = () => {
    setScore(0);
    setItems([]);
    setPlayerX(50);
    setGameState('playing');
    playSound('start');
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 text-white max-w-lg mx-auto overflow-hidden shadow-2xl relative">
      {/* Absolute Header Decoration */}
      <div className="absolute top-2 right-4 flex items-center gap-1.5 text-[10px] font-mono text-emerald-400">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
        OFFLINE SANDBOX MODE
      </div>

      <div className="flex items-center gap-2 mb-4">
        <Gamepad2 className="text-amber-500 w-6 h-6" />
        <h3 className="font-display font-bold text-lg text-amber-500">
          No Internet? Play Samosa Run!
        </h3>
      </div>

      <p className="text-slate-300 text-xs mb-4">
        Your hostel network died! Help the hungry hostelite catch falling <b className="text-amber-400">Samosas (10 pts)</b> & <b className="text-yellow-400">Maggis (20 pts)</b>. Avoid the <b className="text-red-500">Spicy Chillies 🌶</b>!
      </p>

      {/* Game Window Area */}
      <div
        ref={containerRef}
        onMouseMove={handleContainerInteraction}
        onTouchMove={handleContainerInteraction}
        className="relative h-64 bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden cursor-crosshair select-none"
      >
        {gameState === 'idle' && (
          <div className="absolute inset-0 bg-slate-950/90 flex flex-col items-center justify-center p-4 text-center">
            <Award className="w-12 h-12 text-amber-500 animate-bounce mb-2" />
            <span className="text-xs font-mono text-slate-400">HIGH SCORE</span>
            <span className="text-2xl font-display font-extrabold text-white mb-4">₹ {highScore} pts</span>
            
            <button
              onClick={startGame}
              className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 font-bold rounded-xl text-black flex items-center gap-2 text-sm transition-all shadow-lg hover:shadow-amber-500/20"
            >
              <Play className="w-4 h-4 fill-black" />
              Start Samosa Run
            </button>
            <p className="text-[10px] text-slate-500 mt-4">
              Use Left/Right arrow keys or slide your finger/cursor to play.
            </p>
          </div>
        )}

        {gameState === 'gameover' && (
          <div className="absolute inset-0 bg-slate-950/90 flex flex-col items-center justify-center p-4 text-center animate-fade-in">
            <ShieldAlert className="w-12 h-12 text-red-500 mb-2" />
            <h4 className="font-display font-extrabold text-xl text-red-500">CHILLI BOMB EXPLODED!</h4>
            <p className="text-slate-300 text-xs mt-1">You got too much spice!</p>
            
            <div className="my-4">
              <span className="text-[10px] font-mono block text-slate-500">SCORE REACHED</span>
              <span className="text-3xl font-display font-extrabold text-amber-400">{score} pts</span>
            </div>

            <button
              onClick={startGame}
              className="px-6 py-2 bg-slate-800 hover:bg-slate-700 font-bold rounded-xl text-white flex items-center gap-2 text-sm transition-all"
            >
              <RotateCcw className="w-4 h-4" />
              Play Again
            </button>
          </div>
        )}

        {gameState === 'playing' && (
          <>
            {/* Live Dashboard Overlay */}
            <div className="absolute top-2 left-3 right-3 flex justify-between items-center pointer-events-none">
              <div className="bg-slate-900/80 px-2.5 py-1 rounded-lg border border-slate-800/50">
                <span className="text-[10px] font-mono text-slate-400 block">SCORE</span>
                <span className="text-sm font-bold font-mono text-amber-400">{score}</span>
              </div>
              <div className="bg-slate-900/80 px-2.5 py-1 rounded-lg border border-slate-800/50">
                <span className="text-[10px] font-mono text-slate-400 block">BEST</span>
                <span className="text-sm font-bold font-mono text-white">{highScore}</span>
              </div>
            </div>

            {/* Falling Items */}
            {items.map((item) => (
              <div
                key={item.id}
                style={{
                  left: `${item.x}%`,
                  top: `${item.y}%`,
                  transform: 'translate(-50%, -50%)',
                }}
                className="absolute text-2xl pointer-events-none transition-all duration-75 select-none"
              >
                {item.type === 'samosa' && '🥟'}
                {item.type === 'maggi' && '🍜'}
                {item.type === 'bomb' && '🌶️'}
              </div>
            ))}

            {/* Ground / Hostel Table */}
            <div className="absolute bottom-0 left-0 right-0 h-4 bg-amber-800/80 border-t border-amber-700"></div>

            {/* Hungry Student Player Bucket */}
            <div
              style={{
                left: `${playerX}%`,
              }}
              className="absolute bottom-4 -translate-x-1/2 flex flex-col items-center pointer-events-none select-none transition-all duration-75"
            >
              {/* Bowl/Plate held by student */}
              <div className="w-14 h-4 bg-slate-200 border-2 border-slate-400 rounded-b-xl flex items-center justify-center relative shadow-lg">
                <span className="text-[8px] font-bold text-slate-600 font-mono">PLATE</span>
              </div>
              {/* Animated avatar body */}
              <div className="text-2xl mt-0.5 animate-float">👨‍🎓</div>
            </div>
          </>
        )}
      </div>

      <div className="flex justify-between items-center mt-4 text-xs text-slate-400">
        <span className="flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          Offline High Score: <b>{highScore} pts</b>
        </span>
        <span className="font-mono text-[10px]">MaTE Mini-Games v1.0</span>
      </div>
    </div>
  );
}
