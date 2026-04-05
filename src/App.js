import React, { useState } from "react";

function App() {
  const [number, setNumber] = useState(0);
  const [dark, setDark] = useState(false);
  const [min, setMin] = useState(0);
  const [max, setMax] = useState(100);

  const generateNumber = () => {
    if (min >= max) {
      alert("Min should be less than Max");
      return;
    }
    const random = Math.floor(Math.random() * (max - min + 1)) + Number(min);
    setNumber(random);
  };

  return (
    <div
      className={`h-screen flex items-center justify-center transition-all duration-500 ${
        dark
          ? "bg-gray-900"
          : "bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600"
      }`}
    >
      <div
        className={`p-10 rounded-3xl shadow-2xl text-center w-96 backdrop-blur-xl border transition-all duration-500 ${
          dark
            ? "bg-gray-800 text-white border-gray-700"
            : "bg-white/10 text-white border-white/20"
        }`}
      >
        {/* Dark Mode Toggle */}
        <div className="flex justify-end mb-4">
          <button
            onClick={() => setDark(!dark)}
            className="text-sm px-3 py-1 rounded-lg bg-black/30 hover:bg-black/50"
          >
            {dark ? "Light ☀️" : "Dark 🌙"}
          </button>
        </div>

        <h1 className="text-3xl font-bold mb-6">
          Random Number Generator
        </h1>

        {/* Display */}
        <div className="text-6xl font-extrabold mb-6">
          {number}
        </div>

        {/* Inputs */}
        <div className="flex gap-4 mb-6">
          <input
            type="number"
            value={min}
            onChange={(e) => setMin(e.target.value)}
            className="w-1/2 px-3 py-2 rounded-lg text-black"
            placeholder="Min"
          />
          <input
            type="number"
            value={max}
            onChange={(e) => setMax(e.target.value)}
            className="w-1/2 px-3 py-2 rounded-lg text-black"
            placeholder="Max"
          />
        </div>

        {/* Button */}
        <button
          onClick={generateNumber}
          className="bg-green-500 hover:bg-green-600 px-6 py-2 rounded-xl text-white text-lg shadow-lg transition transform hover:scale-110 active:scale-95"
        >
          Generate
        </button>
      </div>
    </div>
  );
}

export default App;