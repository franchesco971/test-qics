const STADES = [
  {
    id: "lancement",
    label: "Lancement",
    subtitle: "En vue de mes premiers clients",
    emoji: "🌱",
  },
  {
    id: "croissance",
    label: "Croissance",
    subtitle: "Business stable",
    emoji: "📈",
  },
  {
    id: "confirme",
    label: "Confirmé",
    subtitle: "Business structuré",
    emoji: "🚀",
  },
];

export default function StadeQuestion({ questionNumber, selected, onSelect }) {
  return (
    <div className="mb-6">
      <p className="text-white font-bold text-base mb-4">
        {questionNumber}.&nbsp; Où en êtes-vous ?
      </p>
      <div className="flex flex-col gap-3">
        {STADES.map((stade) => {
          const isSelected = selected === stade.id;
          return (
            <button
              key={stade.id}
              onClick={() => onSelect(stade.id)}
              className={`relative flex flex-col items-center justify-center gap-1 p-5 rounded-2xl border transition-all duration-200 cursor-pointer text-center
                ${
                  isSelected
                    ? "bg-white/25 border-white/40"
                    : "bg-white/10 border-white/20 hover:bg-white/15"
                }`}
            >
              {isSelected && (
                <span className="absolute -top-2 -right-2 w-6 h-6 bg-green-400 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-md">
                  ✓
                </span>
              )}
              <span className="text-3xl">{stade.emoji}</span>
              <span className="text-white font-bold text-base">{stade.label}</span>
              <span className="text-white/70 text-sm">{stade.subtitle}</span>

            </button>
          );
        })}
      </div>
    </div>
  );
}
