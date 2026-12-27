import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section className="flex flex-col items-center justify-center h-screen bg-slate-800 text-white">
        <div>
          <h1 className="text-4xl font-bold text-center mb-4">RexSE7EN Portfolio</h1>
          <h3 className="text-xl text-center mb-8">Hello World!</h3>
        </div>
        <button
          type="button"
          className="bg-purple-800 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors cursor-pointer"
          onClick={() => setCount((count) => count + 1)}
        >
          Count: {count}
        </button>
      </section>
    </>
  )
}

export default App
