"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [screen, setScreen] = useState("start");

  // ===== GAME STATE =====
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  const [op, setOp] = useState("+");
  const [input, setInput] = useState("");
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState(null);

  const level = Math.floor(score / 3) + 1;

  // ===== QUESTION GENERATOR =====
  const generate = () => {
    let x, y, operation;

    if (level < 3) {
      // BIG ADDITION
      operation = "+";
      x = Math.floor(Math.random() * 900) + 100;
      y = Math.floor(Math.random() * 900) + 100;
    } 
    else if (level < 5) {
      // MULTIPLICATION
      operation = "*";
      x = Math.floor(Math.random() * 90) + 10;
      y = Math.floor(Math.random() * 20) + 5;
    } 
    else {
      // LOGARITHM (clean result)
      operation = "log";
      y = Math.floor(Math.random() * 3) + 2; // base 2–4
      const power = Math.floor(Math.random() * 3) + 2; // 2–4
      x = Math.pow(y, power); // log_y(x) = power
    }

    setA(x);
    setB(y);
    setOp(operation);
    setInput("");
    setFeedback(null);
  };

  useEffect(() => {
    if (screen === "math") {
      setScore(0);
      generate();
    }
  }, [screen]);

  // ===== CHECK ANSWER =====
  const check = () => {
    let correct;

    if (op === "+") correct = a + b;
    if (op === "*") correct = a * b;
    if (op === "log") correct = Math.log(a) / Math.log(b);

    if (Number(input) === correct) {
      setScore(score + 1);
      setFeedback("ok");
      generate();
    } else {
      setFeedback("bad");
    }
  };

  const press = (v) => {
    if (v === "C") setInput("");
    else if (v === "OK") check();
    else setInput(input + v);
  };

  return (
    <main className="min-h-screen bg-black text-white overflow-hidden">

      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,255,0.1),transparent_65%)]" />

      {/* START */}
      {screen === "start" && (
        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen gap-12 text-center">
          <h1 className="text-7xl font-black">
            MATH<span className="block text-pink-400">STORM</span>
          </h1>

          <button
            onClick={() => setScreen("math")}
            className="px-16 py-5 rounded-full border border-pink-400 text-pink-400 tracking-widest hover:bg-pink-400 hover:text-black transition"
          >
            ENTER HARD MODE
          </button>
        </div>
      )}

      {/* GAME */}
      {screen === "math" && (
        <div className="relative z-10 min-h-screen flex items-center justify-center">

          <div className="w-[360px] rounded-[36px] border border-bg-pink-400 bg-black/70 backdrop-blur-xl p-6 shadow-[0_0_45px_rgba(236,72,153,0.35)]">

            {/* HUD */}
            <div className="flex justify-between  text-xs tracking-widest text-pink-400 mb-6">
              <span>LEVEL {level}</span>
              <span>SCORE {score}</span>
            </div>

            {/* QUESTION */}
            <div className="text-center text-3xl font-black mb-6">
              {op === "log" ? (
                <>
                  log<sub className="text-pink-400">{b}</sub> ({a})
                </>
              ) : (
                <>
                  {a} {op} {b}
                </>
              )}
            </div>

            {/* DISPLAY */}
            <div className="mb-6 h-14 rounded-xl border border-pink-400 flex items-center justify-center text-2xl tracking-widest">
              {input || "—"}
            </div>

            {/* KEYPAD */}
            <div className="grid grid-cols-3 gap-3">
              {[1,2,3,4,5,6,7,8,9].map(n => (
                <button
                  key={n}
                  onClick={() => press(n)}
                  className="py-3 rounded-xl border border-pink-400 hover:bg-pink-400 hover:text-black transition"
                >
                  {n}
                </button>
              ))}
              <button onClick={() => press("C")} className="py-3 rounded-xl border border-red-400/40 text-red-400">
                C
              </button>
              <button onClick={() => press(0)} className="py-3 rounded-xl border border-pink-400/30">
                0
              </button>
              <button onClick={() => press("OK")} className="py-3 rounded-xl bg-pink-400 text-black font-bold">
                OK
              </button>
            </div>

            {/* FEEDBACK */}
            {feedback === "ok" && (
              <p className="mt-4 text-center text-green-400 tracking-widest">
                ✔ CORRECT
              </p>
            )}
            {feedback === "bad" && (
              <p className="mt-4 text-center text-red-400 tracking-widest">
                ✖ WRONG
              </p>
            )}

            <button
              onClick={() => setScreen("start")}
              className="mt-6 w-full text-xs tracking-widest text-gray-400"
            >
              EXIT STORM
            </button>
          </div>

        </div>
      )}
    </main>
  );
}
