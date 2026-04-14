function formatCA(value) {
  if (value >= 1000) {
    return `${Math.round(value / 1000)}k€/mois`;
  }
  return `${value}€/mois`;
}

export default function CASlider({ value, onChange }) {
  const max = 150000;
  const percent = (value / max) * 100;

  return (
    <div className="mt-4 px-1">
      <p className="text-white/90 text-sm font-medium mb-4 text-center">
        💰 Votre CA mensuel approximatif ?{" "}
        <span className="text-white/60">(pour affiner l&apos;estimation)</span>
      </p>
      <div className="relative mb-2">
        <input
          type="range"
          min={0}
          max={max}
          step={1000}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full"
          style={{
            background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${percent}%, rgba(255,255,255,0.25) ${percent}%, rgba(255,255,255,0.25) 100%)`,
          }}
        />
      </div>
      <div className="flex justify-between text-white/70 text-sm mt-1">
        <span>0€/mois</span>
        <span className="text-white font-semibold">{formatCA(value)}</span>
        <span>150k€/mois</span>
      </div>
    </div>
  );
}
