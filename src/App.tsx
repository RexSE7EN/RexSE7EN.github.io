import { useState } from 'react';
import CounterDisplay from '@/components/CounterDisplay';
import IncrementButton from '@/components/IncrementButton';
import PortfolioHeading from '@/components/PortfolioHeading';

function App() {
  const [count, setCount] = useState(0);

  return (
    <section className="flex flex-1 flex-col items-center justify-center bg-slate-700 text-white">
      <PortfolioHeading />
      <CounterDisplay count={count} />
      <IncrementButton onClick={() => setCount((currentCount) => currentCount + 1)} />
    </section>
  );
}

export default App;
