export default function Header() {
  return (
    <div className="flex justify-center gap-3 mb-6">
      <div className="flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2">
        <span className="text-sm">🕐</span>
        <span className="text-white text-sm font-medium">5 min</span>
      </div>
      <div className="flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2">
        <span className="text-sm">👥</span>
        <span className="text-white text-sm font-medium">1,247 cette semaine</span>
      </div>
    </div>
  );
}
