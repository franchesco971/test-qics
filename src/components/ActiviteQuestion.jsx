export default function ActiviteQuestion({ questionNumber, value, onChange }) {
  return (
    <div className="mb-6">
      <p className="text-white font-bold text-base mb-3">
        {questionNumber}.&nbsp; Votre activité précise
      </p>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Ex : Développeur Full stack"
        className="w-full bg-white/10 border border-white/25 rounded-full px-5 py-3 text-white placeholder-white/50 text-sm outline-none focus:border-white/50 transition-colors"
      />
    </div>
  );
}
