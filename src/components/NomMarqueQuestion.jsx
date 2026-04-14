function analyseNom(nom) {
  const letters = nom.replaceAll(/\s/g, "").length;
  const isCourt = letters <= 8;
  return { letters, isCourt };
}

export default function NomMarqueQuestion({ questionNumber, value, onChange }) {
  const showAnalyse = value.trim().length > 0;
  const analyse = analyseNom(value);

  return (
    <div className="mb-6">
      <p className="text-white font-bold text-base mb-3">
        {questionNumber}.&nbsp; Nom de marque ?
      </p>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Ex : QICS"
        className="w-full bg-white/10 border border-white/25 rounded-full px-5 py-3 text-white placeholder-white/50 text-sm outline-none focus:border-white/50 transition-colors"
      />
      {showAnalyse && (
        <div className="mt-3 bg-purple-950/70 border border-white/15 rounded-xl px-4 py-3">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            <span className="text-white/80 text-xs font-bold uppercase tracking-wider">
              Analyse instantanée
            </span>
          </div>
          <p className="text-white/90 text-sm font-semibold mb-2">
            &ldquo;{value}&rdquo;&nbsp;
            <span className="text-white/60 font-normal">{analyse.letters} Lettres</span>
          </p>
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm">
              <span
                className={`font-bold ${analyse.isCourt ? "text-green-400" : "text-yellow-400"}`}
              >
                {analyse.isCourt ? "✓" : "~"}
              </span>
              <span className="text-white/80">
                {analyse.isCourt ? "Court = Très mémorisable" : "Long = À simplifier si possible"}
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-green-400 font-bold">✓</span>
              <span className="text-white/80">Unique = Fort impact</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
