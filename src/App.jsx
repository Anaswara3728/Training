import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="bg-white rounded-2xl border border-gray-200 p-16 flex flex-col items-center gap-8">
        <div className="text-center">
          <p className="text-8xl font-mono font-medium text-gray-900 tabular-nums">
            {count}
          </p>
          <p className="text-xs uppercase tracking-widest text-gray-400 mt-2">
            clicks
          </p>
        </div>
        <button
          onClick={() => setCount(count + 1)}
          className="px-10 py-3 border border-gray-300 rounded-lg text-gray-800 font-medium hover:bg-gray-100 active:scale-95 transition-all"
        >
          Count
        </button>
        <button
          onClick={() => setCount(0)}
          className="text-xs text-gray-400 hover:text-gray-600 transition-colors"
        >
          reset
        </button>
      </div>
    </div>
  );
}