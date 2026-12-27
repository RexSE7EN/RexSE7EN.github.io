import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);
  const digits = [100000, 10000, 1000, 100, 10, 1].map(
    (place) => Math.floor(count / place) % 10,
  );

  return (
    <>
      <section className="flex flex-col items-center justify-center h-screen bg-slate-800 text-white">
        <div>
          <h1 className="text-4xl font-bold text-center mb-4">RexSE7EN Portfolio</h1>
          <h3 className="text-xl text-center mb-8">Hello World!</h3>
        </div>
        <div className="flex items-center justify-center gap-2 mb-8" aria-label={`Count: ${count}`}>
          {digits.map((digit, index) => (
            <div
              key={index}
              className="flex size-12 items-center justify-center rounded-lg bg-slate-700 text-xl font-bold"
            >
              {digit}
            </div>
          ))}
        </div>
        <button
          className="bg-purple-800 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors cursor-pointer"
          onClick={() => setCount((count) => count + 1)}
        >
          Click Me!
        </button>
      </section>
    </>
  )
}

export default App
