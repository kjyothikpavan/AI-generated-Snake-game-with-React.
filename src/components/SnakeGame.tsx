import React, { useState, useEffect, useCallback, useRef } from 'react';

interface Point {
  x: number;
  y: number;
}

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = 'UP';
const GAME_SPEED = 80; // Faster speed
const TRAIL_LENGTH = 8;

export const SnakeGame: React.FC<{ onScoreChange: (score: number) => void }> = ({ onScoreChange }) => {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [trail, setTrail] = useState<Point[]>([]);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<string>(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [score, setScore] = useState(0);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setTrail([]);
    setDirection(INITIAL_DIRECTION);
    setFood(generateFood(INITIAL_SNAKE));
    setIsGameOver(false);
    setIsPaused(false);
    setScore(0);
    onScoreChange(0);
  };

  const moveSnake = useCallback(() => {
    if (isPaused || isGameOver) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = { ...head };

      switch (direction) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      // Check collisions
      if (
        newHead.x < 0 || newHead.x >= GRID_SIZE ||
        newHead.y < 0 || newHead.y >= GRID_SIZE ||
        prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)
      ) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food
      if (newHead.x === food.x && newHead.y === food.y) {
        const newScore = score + 10;
        setScore(newScore);
        onScoreChange(newScore);
        setFood(generateFood(newSnake));
      } else {
        const removedTail = newSnake.pop();
        if (removedTail) {
          setTrail(prev => [removedTail, ...prev].slice(0, TRAIL_LENGTH));
        }
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, isPaused, score, generateFood, onScoreChange]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction !== 'DOWN') setDirection('UP'); break;
        case 'ArrowDown': if (direction !== 'UP') setDirection('DOWN'); break;
        case 'ArrowLeft': if (direction !== 'RIGHT') setDirection('LEFT'); break;
        case 'ArrowRight': if (direction !== 'LEFT') setDirection('RIGHT'); break;
        case ' ': setIsPaused(prev => !prev); break;
        case 'Enter': if (isGameOver) resetGame(); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction, isGameOver]);

  useEffect(() => {
    const interval = setInterval(moveSnake, GAME_SPEED);
    return () => clearInterval(interval);
  }, [moveSnake]);

  return (
    <div className="relative flex flex-col items-center gap-8 font-pixel">
      <div 
        className="relative bg-black pixel-border overflow-hidden"
        style={{ width: GRID_SIZE * 20, height: GRID_SIZE * 20 }}
      >
        {/* Grid Background */}
        <div 
          className="absolute inset-0 grid opacity-20"
          style={{ 
            gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
            gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)` 
          }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => (
            <div key={i} className="border-[0.5px] border-glitch-magenta" />
          ))}
        </div>

        {/* Trail */}
        {trail.map((segment, i) => (
          <div
            key={`trail-${i}`}
            className="absolute bg-glitch-magenta/40"
            style={{
              width: 14 - i,
              height: 14 - i,
              left: segment.x * 20 + 3 + (i/2),
              top: segment.y * 20 + 3 + (i/2),
              opacity: (TRAIL_LENGTH - i) / TRAIL_LENGTH * 0.5,
            }}
          />
        ))}

        {/* Snake */}
        {snake.map((segment, i) => (
          <div
            key={i}
            className={`absolute ${i === 0 ? 'bg-glitch-cyan z-20' : 'bg-glitch-magenta z-10'}`}
            style={{
              width: 18,
              height: 18,
              left: segment.x * 20 + 1,
              top: segment.y * 20 + 1,
            }}
          />
        ))}

        {/* Food */}
        <div
          className="absolute bg-glitch-yellow animate-pulse"
          style={{
            width: 14,
            height: 14,
            left: food.x * 20 + 3,
            top: food.y * 20 + 3,
          }}
        />

        {/* Overlays */}
        {(isGameOver || isPaused) && (
          <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center gap-6 z-30">
            {isGameOver ? (
              <>
                <h2 className="text-2xl font-bold text-glitch-magenta glitch-tear" data-text="SYSTEM_FAILURE">SYSTEM_FAILURE</h2>
                <p className="text-xs text-glitch-cyan">RECOVERED_DATA: {score}</p>
                <button 
                  onClick={resetGame}
                  className="pixel-button"
                >
                  REBOOT_CORE
                </button>
              </>
            ) : (
              <>
                <h2 className="text-3xl font-bold text-glitch-cyan glitch-tear" data-text="PROCESS_HALTED">PROCESS_HALTED</h2>
                <p className="text-[10px] text-glitch-magenta">INPUT_REQUIRED: [SPACE]</p>
                <button 
                  onClick={() => setIsPaused(false)}
                  className="pixel-button"
                >
                  RESUME_EXECUTION
                </button>
              </>
            )}
          </div>
        )}
      </div>
      
      <div className="flex gap-12 items-start font-pixel uppercase tracking-widest">
        <div className="flex flex-col items-center gap-2">
          <span className="text-glitch-magenta text-[10px]">DATA_STREAM</span>
          <div className="pixel-border p-4 bg-black">
            <span className="text-3xl text-glitch-cyan leading-none">
              {score.toString().padStart(4, '0')}
            </span>
          </div>
        </div>
        
        <div className="flex flex-col items-center gap-2">
          <span className="text-glitch-cyan text-[10px]">CORE_STATE</span>
          <div className="pt-4">
            <span className={`text-3xl leading-none ${isPaused ? 'text-glitch-yellow' : 'text-glitch-cyan'}`}>
              {isPaused ? 'STASIS' : 'ACTIVE'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
