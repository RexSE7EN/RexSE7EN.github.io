type IncrementButtonProps = {
  onClick: () => void;
};

function IncrementButton({ onClick }: IncrementButtonProps) {
  return (
    <button
      className="cursor-pointer rounded-lg bg-purple-800 px-4 py-2 text-white transition-colors hover:bg-purple-700"
      onClick={onClick}
    >
      Click Me!
    </button>
  );
}

export default IncrementButton;
