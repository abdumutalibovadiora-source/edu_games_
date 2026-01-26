"use client";

import { useEffect, useState } from "react";

const icons = ["⚡", "🧠", "🔥", "💎", "🌙", "👁️", "🎯", "⭐", "🌀", "💡", "⚡", "🔥", "🌙", "🧩", "🎵", "🕹️"];

export default function MemoryPage() {
  const [cards, setCards] = useState([]);
  const [opened, setOpened] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const [streak, setStreak] = useState(0);
  const [locked, setLocked] = useState(false);
  const [timeLeft, setTimeLeft] = useState(10); // 10s per move
  const [gridSize, setGridSize] = useState(16); // default 4x4

  // GENERATE CARDS
  const generateCards = () => {
    const selectedIcons = icons.slice(0, gridSize / 2);
    const doubled = [...selectedIcons, ...selectedIcons]
      .sort(() => Math.random() - 0.5)
      .map((icon, i) => ({ id: i, icon }));
    setCards(doubled);
    setOpened([]);
    setMatched([]);
    setMoves(0);
    setStreak(0);
    setTimeLeft(10);
  };

  useEffect(() => {
    generateCards();
  }, [gridSize]);

  // TIMER
  useEffect(() => {
    if (opened.length === 1 && !locked) {
      const timer = setInterval(() => {
        setTimeLeft((t) => {
          if (t <= 1) {
            setOpened([]);
            setStreak(0);
            clearInterval(timer);
            return 10;
          }
          return t - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [opened, locked]);

  const openCard = (i) => {
    if (locked || opened.includes(i) || matched.includes(i)) return;

    const newOpened = [...opened, i];
    setOpened(newOpened);

    if (newOpened.length === 2) {
      setLocked(true);
      setMoves((m) => m + 1);

      const [a, b] = newOpened;
      if (cards[a].icon === cards[b].icon) {
        setMatched([...matched, a, b]);
        setStreak((s) => s + 1);
        setOpened([]);
        setLocked(false);
        setTimeLeft(10);
      } else {
        setStreak(0);
        setTimeout(() => {
          setOpened([]);
          setLocked(false);
          setTimeLeft(10);
        }, 900);
      }
    }
  };

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center overflow-hidden relative">

      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.12),transparent_65%)] animate-pulse"></div>

      {/* GAME PANEL */}
      <div className="relative z-10 w-[420px] p-6 rounded-[36px] bg-black/70 backdrop-blur-xl border border-cyan-400/40 shadow-[0_0_55px_rgba(6,182,212,0.35)]">

        {/* HEADER */}
        <div className="flex justify-between mb-6 text-xs tracking-widest text-cyan-300">
          <span>MOVES: {moves}</span>
          <span>STREAK: {streak}</span>
          <span>TIME: {timeLeft}s</span>
        </div>

        {/* GRID */}
        <div
          className={`grid gap-3 ${
            gridSize === 16 ? "grid-cols-4" : "grid-cols-5"
          }`}
        >
          {cards.map((card, i) => {
            const isOpen = opened.includes(i) || matched.includes(i);

            return (
              <button
                key={card.id}
                onClick={() => openCard(i)}
                className={`aspect-square rounded-2xl flex items-center justify-center text-3xl font-bold transition-all duration-300
                  ${
                    isOpen
                      ? "bg-gradient-to-br from-cyan-400 to-blue-400 text-black shadow-[0_0_30px_rgba(6,182,212,0.6)]"
                      : "bg-black border border-cyan-400/30 hover:shadow-[0_0_18px_rgba(6,182,212,0.4)]"
                  }`}
              >
                {isOpen ? card.icon : ""}
              </button>
            );
          })}
        </div>

        {/* COMPLETE */}
        {matched.length === cards.length && (
          <div className="mt-6 text-center text-cyan-400 tracking-widest animate-pulse text-xl font-bold">
            🧠 MEMORY SYNCHRONIZED
          </div>
        )}

        {/* SETTINGS */}
        <div className="flex justify-between mt-6 text-xs text-cyan-300">
          <button
            onClick={() => setGridSize(16)}
            className="px-3 py-1 border border-cyan-400 rounded hover:bg-cyan-400 hover:text-black transition"
          >
            EASY
          </button>
          <button
            onClick={() => setGridSize(25)}
            className="px-3 py-1 border border-cyan-400 rounded hover:bg-cyan-400 hover:text-black transition"
          >
            HARD
          </button>
          <button
            onClick={() => window.history.back()}
            className="px-3 py-1 border border-gray-400 rounded hover:bg-gray-400 hover:text-black transition"
          >
            EXIT
          </button>
        </div>
      </div>
    </main>
  );
}
