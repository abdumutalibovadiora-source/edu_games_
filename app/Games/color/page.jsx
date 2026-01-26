"use client";

import { useEffect, useState } from "react";

const COLORS = [
  { name: "cyan", class: "bg-cyan-400" },
  { name: "pink", class: "bg-pink-400" },
  { name: "yellow", class: "bg-yellow-400" },
  { name: "purple", class: "bg-purple-500" },
];

export default function ColorSwitcher() {
  const [ball, setBall] = useState(randomColor());
  const [pos, setPos] = useState(0);
  const [score, setScore] = useState(0);
  const [speed, setSpeed] = useState(4);
  const [gameOver, setGameOver] = useState(false);

  function randomColor() {
    return COLORS[Math.floor(Math.random() * COLORS.length)];
  }

  /* ===== GAME LOOP ===== */
  useEffect(() => {
    if (gameOver) return;

    const loop = setInterval(() => {
      setPos((p) => {
        if (p > 320) {
          setGameOver(true);
          return p;
        }
        return p + speed;
      });
    }, 30);

    return () => clearInterval(loop);
  }, [speed, gameOver]);

  /* ===== LEVEL UP ===== */
  useEffect(() => {
    if (score > 0 && score % 5 === 0) {
      setSpeed((s) => s + 1);
    }
  }, [score]);

  const choose = (color) => {
    if (gameOver) return;

    if (color.name === ball.name) {
      setScore((s) => s + 1);
      setBall(randomColor());
      setPos(0);
    } else {
      setGameOver(true);
    }
  };

  const restart = () => {
    setScore(0);
    setSpeed(4);
    setPos(0);
    setBall(randomColor());
    setGameOver(false);
  };

  return (
    <main className="min-h-screen bg-black flex items-center justify-center text-white">
      <div className="w-[360px] h-[520px] relative rounded-3xl border border-purple-400/40 bg-black shadow-[0_0_60px_rgba(168,85,247,0.4)]">

        <p className="absolute top-4 left-4 tracking-widest text-purple-400 font-bold">
          SCORE {score}
        </p>

        {/* TARGET */}
        <div className="absolute top-16 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full border-4 border-gray-700 flex items-center justify-center">
          <div className={`w-24 h-24 rounded-full ${ball.class}`} />
        </div>

        {/* FALLING BALL */}
        <div
          className={`absolute w-8 h-8 rounded-full ${ball.class}`}
          style={{ top: pos, left: "50%", transform: "translateX(-50%)" }}
        />

        {/* CONTROLS */}
        <div className="absolute bottom-6 left-0 right-0 grid grid-cols-4 gap-4 px-6">
          {COLORS.map((c) => (
            <button
              key={c.name}
              onClick={() => choose(c)}
              className={`h-12 rounded-full ${c.class} hover:scale-110 transition`}
            />
          ))}
        </div>

        {/* GAME OVER */}
        {gameOver && (
          <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center">
            <p className="text-3xl font-black text-purple-400 mb-4">
              GAME OVER
            </p>
            <button
              onClick={restart}
              className="px-8 py-3 rounded-full bg-purple-400 text-black font-bold hover:scale-110 transition"
            >
              RESTART
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
