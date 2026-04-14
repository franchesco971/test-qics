const SECTEURS = [
  { id: "b2b", label: "B2B", emoji: "🏢" },
  { id: "ecommerce", label: "E-COMMERCE", emoji: "🛍️" },
  { id: "conseil", label: "Conseil", emoji: "💼" },
  { id: "creatif", label: "Créatif", emoji: "🎨" },
  { id: "bien-etre", label: "Bien-être", emoji: "🤸" },
  { id: "tech", label: "Tech", emoji: "💻" },
];

export default function SecteurQuestion({ questionNumber, selected, onSelect }) {
  return (
    <div className="mb-6">
      <p className="text-white font-bold text-base mb-4">
        {questionNumber}.&nbsp; Votre secteur ?
      </p>
      <div className="grid grid-cols-2 gap-3">
        {SECTEURS.map((secteur) => {
          const isSelected = selected === secteur.id;
          return (
            <button
              key={secteur.id}
              onClick={() => onSelect(secteur.id)}
              className={`relative flex flex-col items-center justify-center gap-2 p-5 rounded-2xl border transition-all duration-200 cursor-pointer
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
              <span className="text-3xl">{secteur.emoji}</span>
              <span className="text-white font-bold text-sm">{secteur.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
