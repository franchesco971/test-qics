export default function LienAnalyseSection({ lien, onLienChange, onSubmit }) {
  return (
    <div className="mt-2">
      <div className="bg-white/10 border border-white/20 rounded-2xl px-5 py-5 mb-4">
        <p className="text-white font-bold text-base text-center mb-1">
          Analyse encore plus précise !
        </p>
        <p className="text-white/60 text-xs text-center mb-4">
          Accepté : site.com, Linkedin.com/in/nom, instagram.com/marque
        </p>
        <input
          type="text"
          value={lien}
          onChange={(e) => onLienChange(e.target.value)}
          placeholder="Votre lien"
          className="w-full bg-white/10 border border-white/20 rounded-full px-5 py-3 text-white placeholder-white/40 text-sm outline-none focus:border-white/50 transition-colors"
        />
      </div>
      <button
        onClick={onSubmit}
        className="w-full bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white font-bold text-base rounded-full py-4 transition-colors duration-200 shadow-lg"
      >
        Voir mon potentiel →
      </button>
    </div>
  );
}
