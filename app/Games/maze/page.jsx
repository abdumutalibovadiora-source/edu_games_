"use client";

import { useEffect, useState } from "react";

const LEVELS = [
  [
    "########",
    "#S.....#",
    "#.###.#.#",
    "#...#.#.#",
    "###.#...#",
    "#...###E#",
    "#.......#",
    "########",
  ],
  [
    "#########",
    "#S#.....#",
    "#.#.###.#",
    "#.#...#.#",
    "#.###.#.#",
    "#.....#.E",
    "#########",
  ],
  [
    "##########",
    "#S..#....#",
    "###.#.##.#",
    "#....#...#",
    "#.######.#",
    "#......#E#",
    "##########",
  ],
];

export default function MazeEscape() {
  const [level, setLevel] = useState(0);
  const maze = LEVELS[level];
  const size = 36;

  const findStart = () => {
    for (let y = 0; y < maze.length; y++) {
      for (let x = 0; x < maze[y].length; x++) {
        if (maze[y][x] === "S") return { x, y };
      }
    }
  };

  const [player, setPlayer] = useState(findStart());

  useEffect(() => {
    setPlayer(findStart());
  }, [level]);

  const move = (dx, dy) => {
    const nx = player.x + dx;
    const ny = player.y + dy;

    const cell = maze[ny]?.[nx];
    if (!cell || cell === "#") {
      setPlayer(findStart()); // hit wall → reset
      return;
    }

    if (cell === "E") {
      setLevel((l) => (l + 1) % LEVELS.length);
      return;
    }

    setPlayer({ x: nx, y: ny });
  };

  useEffect(() => {
    const key = (e) => {
      if (e.key === "ArrowUp") move(0, -1);
      if (e.key === "ArrowDown") move(0, 1);
      if (e.key === "ArrowLeft") move(-1, 0);
      if (e.key === "ArrowRight") move(1, 0);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });

  return (
    <main className="min-h-screen bg-black flex flex-col items-center justify-center text-white">

      <h1 className="text-3xl font-black mb-4 text-green-400">
        MAZE ESCAPE
      </h1>

      <p className="text-xs text-gray-400 mb-6 tracking-widest">
        AVOID WALLS · FIND EXIT
      </p>

      {/* MAZE */}
      <div
        className="relative border border-green-400/40 rounded-xl p-2 bg-black shadow-[0_0_40px_rgba(34,197,94,0.35)]"
        style={{
          width: maze[0].length * size,
          height: maze.length * size,
        }}
      >
        {maze.map((row, y) =>
          row.split("").map((cell, x) => {
            const isPlayer = player.x === x && player.y === y;

            return (
              <div
                key={`${x}-${y}`}
                className={`absolute rounded
                  ${
                    cell === "#"
                      ? "bg-gray-800"
                      : cell === "E"
                      ? "bg-green-400 shadow-[0_0_20px_rgba(34,197,94,0.8)]"
                      : "bg-black"
                  }`}
                style={{
                  width: size,
                  height: size,
                  left: x * size,
                  top: y * size,
                }}
              >
                {isPlayer && (
                  <div className="w-full h-full rounded-full bg-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.8)]" />
                )}
              </div>
            );
          })
        )}
      </div>

      {/* CONTROLS */}
      <p className="mt-6 text-xs text-gray-400 tracking-widest">
        USE ARROW KEYS
      </p>

      <p className="mt-2 text-green-400 font-semibold">
        LEVEL {level + 1}
      </p>
    </main>
  );
}
