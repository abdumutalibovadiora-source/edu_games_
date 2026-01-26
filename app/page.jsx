"use client";

import Link from "next/link";
import { useState } from "react";

export default function Home() {
  const [screen, setScreen] = useState("start");
  // start | select

  return (
    <main className="relative min-h-screen bg-black text-white overflow-hidden">
      {/* BACKGROUND */}
      <div className="absolute inset-0">
        <div className="absolute w-[600px] h-[600px] bg-fuchsia-600/25 blur-[140px] -top-40 -left-40" />
        <div className="absolute w-[600px] h-[600px] bg-cyan-500/20 blur-[140px] -bottom-40 -right-40" />
      </div>

      {/* ================= START SCREEN ================= */}
      {screen === "start" && (
        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen gap-10 text-center">
          <div className="space-y-4">
            <p className="text-xs tracking-[0.4em] text-gray-400">
              PLAY · THINK · REMEMBER
            </p>

            <h1 className="text-6xl md:text-7xl font-black leading-none">
              EDUCATIONAL <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-cyan-400">
                GAMES
              </span>
            </h1>
          </div>

          <button
            onClick={() => setScreen("select")}
            className="w-32 h-32 rounded-full bg-gradient-to-br from-fuchsia-500 to-cyan-500 text-black font-bold text-xl shadow-2xl hover:scale-110 transition"
          >
            START
          </button>

          <p className="text-xs tracking-widest text-gray-400 animate-pulse">
            TAP TO ENTER
          </p>
        </div>
      )}

      {/* ================= GAME SELECT SCREEN ================= */}
      {screen === "select" && (
        <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6">
          <h2 className="text-4xl font-bold tracking-wide mb-14">
            CHOOSE YOUR MODE
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl w-full">
            {/* ================= MATH STORM ================= */}
            <div className="relative p-8 rounded-[26px] bg-gradient-to-br from-pink-500/20 to-purple-600/20 border border-pink-400/30 hover:scale-105 transition">
              <div className="text-5xl mb-6">⚡</div>
              <h3 className="text-2xl font-bold mb-2">Math Storm</h3>
              <p className="text-sm text-gray-300 mb-6">
                Tez hisobla. Xatoga yo‘l qo‘yma.
              </p>
              <Link href="Games/math">
                <button className="px-6 py-2 rounded-full bg-pink-500 text-black font-semibold hover:bg-pink-400 transition">
                  PLAY
                </button>
              </Link>
            </div>

            {/* ================= MEMORY PULSE ================= */}
            <div className="relative p-8 rounded-[28px] bg-black border border-cyan-400/40 hover:scale-105 transition">
              <div className="text-5xl mb-6 text-cyan-400">🧠</div>
              <h3 className="text-2xl font-bold mb-2">Memory Pulse</h3>
              <p className="text-sm text-cyan-200/80 mb-6">
                Signalni eslab qol. Ritmni buzma.
              </p>
              <Link href="Games/memory">
                <button className="px-6 py-2 rounded-full border border-cyan-400 text-cyan-300 hover:bg-cyan-400 hover:text-black transition">
                  PLAY
                </button>
              </Link>
            </div>

            {/* ================= WORD REACTOR ================= */}
            <div className="relative p-8 rounded-[22px] bg-gradient-to-br from-yellow-400/20 to-orange-500/20 border border-yellow-300/30 hover:-rotate-2 transition">
              <div className="text-5xl mb-6">🔤</div>
              <h3 className="text-2xl font-bold mb-2">Word Reactor</h3>
              <p className="text-sm text-gray-300 mb-6">
                So‘zni tez top. Reaksiyani sinovdan o‘tkaz.
              </p>
              <Link href="Games/word">
                <button className="px-6 py-2 rounded-full bg-yellow-400 text-black font-semibold hover:bg-yellow-300 transition">
                  PLAY
                </button>
              </Link>
            </div>

            {/* ================= CYBER DODGE ================= */}
            <div className="relative p-8 rounded-[26px] bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-400/30 hover:scale-105 transition">
              <div className="text-5xl mb-6">🕹️</div>
              <h3 className="text-2xl font-bold mb-2">Cyber Dodge</h3>
              <p className="text-sm text-gray-300 mb-6">
                Neon to‘siqlardan qoch.
              </p>
              <Link href="Games/cyber">
                <button className="px-6 py-2 rounded-full bg-cyan-400 text-black font-semibold hover:bg-cyan-300 transition">
                  PLAY
                </button>
              </Link>
            </div>

            {/* ================= COLOR SWITCHER ================= */}
            <div className="relative p-8 rounded-[24px] bg-gradient-to-br from-fuchsia-500/20 to-rose-500/20 border border-fuchsia-400/30 hover:rotate-1 transition">
              <div className="text-5xl mb-6">🎨</div>
              <h3 className="text-2xl font-bold mb-2">Color Switcher</h3>
              <p className="text-sm text-gray-300 mb-6">Rangni tez aniqlang.</p>
              <Link href="Games/color">
                <button className="px-6 py-2 rounded-full bg-fuchsia-500 text-black font-semibold hover:bg-fuchsia-400 transition">
                  PLAY
                </button>
              </Link>
            </div>

            {/* ================= MAZE ESCAPE ================= */}
            <div className="relative p-8 rounded-[24px] bg-gradient-to-br from-green-500/20 to-emerald-600/20 border border-green-400/30 hover:-rotate-1 transition">
              <div className="text-5xl mb-6">🧩</div>
              <h3 className="text-2xl font-bold mb-2">Maze Escape</h3>
              <p className="text-sm text-gray-300 mb-6">Yo‘lni top va chiq.</p>
              <Link href="Games/maze">
                <button className="px-6 py-2 rounded-full bg-green-400 text-black font-semibold hover:bg-green-300 transition">
                  PLAY
                </button>
              </Link>
            </div>
          </div>

          {/* BACK */}
          <button
            onClick={() => setScreen("start")}
            className="mt-16 text-sm tracking-widest text-gray-400 hover:text-white transition"
          >
            ← BACK
          </button>
        </div>
      )}
    </main>
  );
}
