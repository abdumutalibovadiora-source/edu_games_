"use client";

import { useEffect, useState, useRef } from "react";

export default function CyberDodge() {
  const [playerX, setPlayerX] = useState(180); // Player horizontal position
  const [obstacles, setObstacles] = useState([]);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  const gameArea = useRef();

  const width = 400;
  const height = 600;
  const playerSize = 40;
  const obstacleSize = 40;

  // MOVE PLAYER
  const handleKey = (e) => {
    if (gameOver) return;
    if (e.key === "ArrowLeft") setPlayerX((x) => Math.max(0, x - 20));
    if (e.key === "ArrowRight") setPlayerX((x) => Math.min(width - playerSize, x + 20));
  };

  useEffect(() => {
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [gameOver]);

  // SPAWN & MOVE OBSTACLES
  useEffect(() => {
    if (gameOver) return;

    const interval = setInterval(() => {
      setObstacles((prev) => {
        const newObs = prev.map((o) => ({ ...o, y: o.y + 5 }));
        // remove off-screen
        const filtered = newObs.filter((o) => o.y < height);
        // spawn new obstacle
        if (Math.random() < 0.03) {
          filtered.push({ x: Math.floor(Math.random() * (width - obstacleSize)), y: 0 });
        }
        return filtered;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [gameOver]);

  // COLLISION CHECK
  useEffect(() => {
    const check = () => {
      for (let o of obstacles) {
        if (
          o.x < playerX + playerSize &&
          o.x + obstacleSize > playerX &&
          o.y < height - playerSize &&
          o.y + obstacleSize > height - playerSize
        ) {
          setGameOver(true);
        }
      }
    };
    const interval = setInterval(check, 20);
    return () => clearInterval(interval);
  }, [playerX, obstacles]);

  // SCORE
  useEffect(() => {
    if (gameOver) return;
    const scoreInterval = setInterval(() => setScore((s) => s + 1), 100);
    return () => clearInterval(scoreInterval);
  }, [gameOver]);

  const restart = () => {
    setObstacles([]);
    setScore(0);
    setPlayerX(180);
    setGameOver(false);
  };

  return (
    <main className="min-h-screen bg-black flex items-center justify-center relative overflow-hidden">

      {/* GAME AREA */}
      <div
        ref={gameArea}
        className="relative w-[400px] h-[600px] bg-black/70 border border-cyan-400 rounded-xl overflow-hidden shadow-[0_0_55px_rgba(6,182,212,0.35)]"
      >
        {/* PLAYER */}
        <div
          className="absolute bottom-0 w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-400 rounded-full shadow-[0_0_25px_rgba(6,182,212,0.6)] transition-all"
          style={{ left: playerX }}
        ></div>

        {/* OBSTACLES */}
        {obstacles.map((o, i) => (
          <div
            key={i}
            className="absolute w-10 h-10 bg-gradient-to-br from-pink-400 to-purple-400 rounded shadow-[0_0_20px_rgba(236,72,153,0.6)]"
            style={{ left: o.x, top: o.y }}
          ></div>
        ))}

        {/* SCORE */}
        <div className="absolute top-2 left-2 text-cyan-400 font-bold tracking-widest">
          SCORE: {score}
        </div>

        {/* GAME OVER */}
        {gameOver && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 text-cyan-400 font-bold text-center tracking-widest">
            <p className="text-3xl mb-4">GAME OVER</p>
            <p className="mb-4">FINAL SCORE: {score}</p>
            <button
              onClick={restart}
              className="px-6 py-2 rounded-xl bg-cyan-400 text-black font-bold hover:scale-105 transition"
            >
              RESTART
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
