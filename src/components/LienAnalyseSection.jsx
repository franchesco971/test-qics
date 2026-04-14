export default function LienAnalyseSection({ lien, onLienChange, onSubmit, loading, error }) {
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
      {error && (
        <p className="text-red-400 text-sm text-center mb-3">{error}</p>
      )}
      <button
        onClick={onSubmit}
        disabled={loading}
        className="w-full bg-blue-500 hover:bg-blue-600 active:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold text-base rounded-full py-4 transition-colors duration-200 shadow-lg flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
            Envoi en cours…
          </>
        ) : (
          "Voir mon potentiel →"
        )}
      </button>
    </div>
  );
}
