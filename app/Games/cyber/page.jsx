"use client";

import { useEffect, useState } from "react";

const SIZE = 40;
const GRID = 6;

function randomLasers() {
  return Array.from({ length: GRID }, () => Math.random() > 0.5);
}

export default function CyberDodge() {
  const [player, setPlayer] = useState({ x: 0, y: 0 });
  const [lasers, setLasers] = useState(randomLasers());
  const [time, setTime] = useState(0);
  const [speed, setSpeed] = useState(800);
  const [over, setOver] = useState(false);

  /* LASER TOGGLE */
  useEffect(() => {
    if (over) return;

    const t = setInterval(() => {
      setLasers(randomLasers());
      setTime((v) => v + 1);
      if (time % 5 === 0 && speed > 250) {
        setSpeed((s) => s - 80);
      }
    }, speed);

    return () => clearInterval(t);
  }, [speed, time, over]);

  /* KEYBOARD */
  useEffect(() => {
    const key = (e) => {
      if (over) return;

      setPlayer((p) => {
        let nx = p.x;
        let ny = p.y;

        if (e.key === "ArrowUp") ny--;
        if (e.key === "ArrowDown") ny++;
        if (e.key === "ArrowLeft") nx--;
        if (e.key === "ArrowRight") nx++;

        if (nx < 0 || ny < 0 || nx >= GRID || ny >= GRID) return p;

        // HIT LASER ROW
        if (lasers[ny]) {
          setOver(true);
          return p;
        }

        return { x: nx, y: ny };
      });
    };

    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [lasers, over]);

  const restart = () => {
    setPlayer({ x: 0, y: 0 });
    setLasers(randomLasers());
    setTime(0);
    setSpeed(800);
    setOver(false);
  };

  return (
    <main className="min-h-screen bg-black flex items-center justify-center text-white">
      <div className="p-6 rounded-3xl border border-cyan-400/30 shadow-[0_0_60px_rgba(6,182,212,0.4)]">

        <h1 className="text-center font-black text-cyan-400 mb-4 tracking-widest">
          CYBER DODGE
        </h1>

        {/* GRID */}
        <div
          className="relative"
          style={{
            width: GRID * SIZE,
            height: GRID * SIZE,
          }}
        >
          {/* LASERS */}
          {lasers.map(
            (on, y) =>
              on && (
                <div
                  key={y}
                  className="absolute left-0 right-0 h-1 bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.9)]"
                  style={{ top: y * SIZE + SIZE / 2 }}
                />
              )
          )}

          {/* PLAYER */}
          <div
            className="absolute bg-cyan-400 rounded-sm shadow-[0_0_20px_rgba(6,182,212,0.9)]"
            style={{
              width: SIZE - 8,
              height: SIZE - 8,
              left: player.x * SIZE + 4,
              top: player.y * SIZE + 4,
            }}
          />
        </div>

        <p className="mt-4 text-xs text-gray-400 tracking-widest text-center">
          SURVIVED: {time}
        </p>

        {over && (
          <div className="mt-4 text-center">
            <p className="text-red-400 font-bold mb-2">SYSTEM FAILURE</p>
            <button
              onClick={restart}
              className="px-6 py-2 rounded-full bg-cyan-400 text-black font-bold hover:scale-110 transition"
            >
              RESTART
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
