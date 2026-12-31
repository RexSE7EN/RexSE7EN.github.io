  import { useState } from 'react';
  import CounterDisplay from '@/components/CounterDisplay';
  import IncrementButton from '@/components/IncrementButton';
  import PortfolioHeading from '@/components/PortfolioHeading';

const DemoComponent = ({ num }: { num: number }) => {
  const [count, setCount] = useState(0);

  return (
    <>
      <section className="flex w-screen flex-1 flex-col items-center justify-center bg-slate-700 text-white p-7 pt-10 pb-10">
        <h1 className="text-xl font-bold">{num}</h1>
        <PortfolioHeading />
        <CounterDisplay count={count} />
        <IncrementButton onClick={() => setCount((currentCount) => currentCount + 1)} />
      </section>
    </>
  )
}

export default DemoComponent