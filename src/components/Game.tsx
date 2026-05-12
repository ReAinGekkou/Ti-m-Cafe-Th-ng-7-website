import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Coffee, Play, RotateCcw, Award } from 'lucide-react';

type Cup = {
  id: number;
  x: number;
  y: number;
};

export default function Game() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [cups, setCups] = useState<Cup[]>([]);
  
  const gameAreaRef = useRef<HTMLDivElement>(null);
  const cupIdCounter = useRef(0);

  // Timer
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying && timeLeft > 0) {
      timer = setTimeout(() => setTimeLeft(prev => prev - 1), 1000);
    } else if (timeLeft === 0 && isPlaying) {
      setIsPlaying(false);
      setIsGameOver(true);
    }
    return () => clearTimeout(timer);
  }, [isPlaying, timeLeft]);

  // Spawner
  useEffect(() => {
    let spawner: NodeJS.Timeout;
    if (isPlaying) {
      const spawnRate = Math.max(400, 1000 - (30 - timeLeft) * 20); // gets faster
      
      spawner = setInterval(() => {
        if (!gameAreaRef.current) return;
        
        const areaWidth = gameAreaRef.current.clientWidth;
        const areaHeight = gameAreaRef.current.clientHeight;
        
        // Keep cups within bounds (cup size is approx 60x60)
        const x = Math.random() * (areaWidth - 80) + 10;
        const y = Math.random() * (areaHeight - 80) + 10;
        
        const newCup: Cup = {
          id: cupIdCounter.current++,
          x,
          y
        };
        
        setCups(prev => [...prev, newCup]);
        
        // Auto remove cup after a while if not clicked
        setTimeout(() => {
          setCups(prev => prev.filter(c => c.id !== newCup.id));
        }, 1500);
        
      }, spawnRate);
    }
    return () => clearInterval(spawner);
  }, [isPlaying, timeLeft]);

  const startGame = () => {
    setIsPlaying(true);
    setIsGameOver(false);
    setScore(0);
    setTimeLeft(30);
    setCups([]);
    cupIdCounter.current = 0;
  };

  const handleCupClick = (id: number, e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault(); // Prevent double firing on touch devices
    if (!isPlaying) return;
    
    setScore(prev => prev + 1);
    setCups(prev => prev.filter(c => c.id !== id));
  };

  return (
    <section id="game" className="py-24 bg-cafe-dark text-white overflow-hidden relative">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-10 left-10"><Coffee size={120} /></div>
        <div className="absolute bottom-20 right-10"><Coffee size={180} /></div>
        <div className="absolute top-1/2 left-1/3"><Coffee size={80} /></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif text-cafe-light mb-4"
          >
            Barista Rush
          </motion.h2>
          <p className="text-cafe-light/80 max-w-2xl mx-auto">
            Tap the coffee cups as fast as you can to prepare them! Score over 20 points in 30 seconds to win a special 10% discount voucher.
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/20 shadow-2xl">
          {/* Game Header */}
          <div className="flex justify-between items-center mb-6 px-4">
            <div className="text-2xl font-serif font-bold text-cafe-light">
              Time: <span className="text-white">{timeLeft}s</span>
            </div>
            <div className="text-2xl font-serif font-bold text-cafe-light">
              Score: <span className="text-white">{score}</span>
            </div>
          </div>

          {/* Game Area */}
          <div 
            ref={gameAreaRef}
            className="relative w-full h-[400px] md:h-[500px] bg-cafe-bg rounded-2xl overflow-hidden border-4 border-cafe-accent shadow-inner cursor-crosshair"
          >
            {!isPlaying && !isGameOver && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm z-20">
                <Coffee className="h-16 w-16 text-cafe-light mb-6 animate-bounce" />
                <button 
                  onClick={startGame}
                  className="flex items-center gap-2 px-8 py-4 bg-cafe-accent text-white rounded-full font-medium hover:bg-cafe-light hover:text-cafe-dark transition-colors text-lg shadow-lg"
                >
                  <Play className="h-5 w-5" fill="currentColor" />
                  Start Game
                </button>
              </div>
            )}

            {isGameOver && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-md z-20 p-6 text-center">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="bg-cafe-bg p-8 rounded-3xl max-w-sm w-full shadow-2xl border border-cafe-accent"
                >
                  <h3 className="text-3xl font-serif text-cafe-dark mb-2">Time's Up!</h3>
                  <p className="text-cafe-text text-lg mb-6">You prepared <span className="font-bold text-2xl text-cafe-accent">{score}</span> drinks.</p>
                  
                  {score > 20 ? (
                    <div className="bg-green-100 border border-green-300 rounded-xl p-4 mb-8">
                      <Award className="h-10 w-10 text-green-600 mx-auto mb-2" />
                      <p className="text-green-800 font-bold text-lg mb-1">Congratulations!</p>
                      <p className="text-green-700 text-sm">Bạn nhận voucher 10%</p>
                      <div className="mt-3 bg-white py-2 px-4 rounded border border-dashed border-green-400 text-green-800 font-mono font-bold tracking-widest">
                        CAFE7-10OFF
                      </div>
                    </div>
                  ) : (
                    <div className="bg-cafe-light/30 rounded-xl p-4 mb-8">
                      <p className="text-cafe-dark">Good effort! Try again to score over 20 and win a 10% discount voucher.</p>
                    </div>
                  )}

                  <button 
                    onClick={startGame}
                    className="flex items-center justify-center gap-2 w-full py-4 bg-cafe-dark text-white rounded-xl font-medium hover:bg-cafe-accent transition-colors"
                  >
                    <RotateCcw className="h-5 w-5" />
                    Play Again
                  </button>
                </motion.div>
              </div>
            )}

            {/* Cups */}
            <AnimatePresence>
              {cups.map(cup => (
                <motion.div
                  key={cup.id}
                  initial={{ scale: 0, opacity: 0, rotate: -45 }}
                  animate={{ scale: 1, opacity: 1, rotate: 0 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="absolute cursor-pointer flex items-center justify-center w-16 h-16 rounded-full bg-white shadow-md border-2 border-cafe-light hover:bg-cafe-light/20 active:scale-90 transition-colors"
                  style={{ left: cup.x, top: cup.y }}
                  onMouseDown={(e) => handleCupClick(cup.id, e)}
                  onTouchStart={(e) => handleCupClick(cup.id, e)}
                >
                  <Coffee className="h-8 w-8 text-cafe-dark" />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
