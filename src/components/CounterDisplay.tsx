type CounterDisplayProps = {
  count: number;
};

function CounterDisplay({ count }: CounterDisplayProps) {
  const digits = [100000, 10000, 1000, 100, 10, 1].map(
    (place) => Math.floor(count / place) % 10,
  );

  return (
    <div className="mb-8 flex items-center justify-center gap-2" aria-label={`Count: ${count}`}>
      {digits.map((digit, index) => (
        <div
          key={index}
          className="flex size-12 items-center justify-center rounded-lg bg-slate-800 text-xl font-bold"
        >
          {digit}
        </div>
      ))}
    </div>
  );
}

export default CounterDisplay;
