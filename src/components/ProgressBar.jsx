export default function ProgressBar({ progress }) {
  return (
    <div className="mb-8">
      <span className="text-white font-bold text-lg">{progress}%</span>
      <div className="w-full bg-white/20 rounded-full h-2 mt-1">
        <div
          className="bg-blue-500 h-2 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
