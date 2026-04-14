import { useState } from "react";

const WEBHOOK_URL =
  "https://www.qics.cloud/webhook/c2a72594-889f-478a-a3d3-b335fd045211";
import Header from "./components/Header";
import ProgressBar from "./components/ProgressBar";
import SecteurQuestion from "./components/SecteurQuestion";
import NomMarqueQuestion from "./components/NomMarqueQuestion";
import ActiviteQuestion from "./components/ActiviteQuestion";
import StadeQuestion from "./components/StadeQuestion";
import CASlider from "./components/CASlider";
import LienAnalyseSection from "./components/LienAnalyseSection";

function computeProgress(secteur, nom, activite, stade, lien) {
  let p = 5;
  if (secteur) p += 19;
  if (nom.trim()) p += 19;
  if (activite.trim()) p += 19;
  if (stade) p += 19;
  if (lien.trim()) p += 19;
  return Math.min(p, 100);
}

function App() {
  const [secteur, setSecteur] = useState(null);
  const [nom, setNom] = useState("");
  const [activite, setActivite] = useState("");
  const [stade, setStade] = useState(null);
  const [ca, setCA] = useState(0);
  const [lien, setLien] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const progress = computeProgress(secteur, nom, activite, stade, lien);

  const showQ2 = Boolean(secteur);
  const showQ4 = activite.trim().length > 0;
  const showCASlider = stade === "confirme";
  const showLienSection = Boolean(stade);

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    try {
      await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          secteur,
          nom_marque: nom,
          activite,
          stade,
          ca_mensuel: stade === "confirme" ? ca : null,
          lien,
        }),
      });
      setSubmitted(true);
    } catch {
      setError("Une erreur est survenue. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="gradient-bg min-h-screen flex items-center justify-center p-4">
        <div className="text-center">
          <div className="text-6xl mb-6">🚀</div>
          <h1 className="text-white text-3xl font-bold mb-3">Analyse en cours…</h1>
          <p className="text-white/70 text-base">
            Nous calculons votre potentiel — résultats dans quelques secondes.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="gradient-bg min-h-screen py-8 px-4">
      <div className="max-w-md mx-auto">
        <Header />
        <ProgressBar progress={progress} />

        <h1 className="text-white text-2xl font-bold text-center mb-1">
          Votre identité idéale
        </h1>
        <p className="text-white/70 text-sm text-center mb-8">
          Quelques infos pour une analyse précise de votre potentiel
        </p>

        {/* Question 1 — Secteur */}
        <SecteurQuestion
          questionNumber={1}
          selected={secteur}
          onSelect={setSecteur}
        />

        {/* Question 2 — Nom de marque */}
        {showQ2 && (
          <NomMarqueQuestion
            questionNumber={2}
            value={nom}
            onChange={setNom}
          />
        )}

        {/* Question 3 — Activité précise */}
        {showQ2 && (
          <ActiviteQuestion
            questionNumber={3}
            value={activite}
            onChange={setActivite}
          />
        )}

        {/* Question 4 — Stade */}
        {showQ4 && (
          <StadeQuestion
            questionNumber={4}
            selected={stade}
            onSelect={setStade}
          />
        )}

        {/* Slider CA — apparaît quand "Confirmé" est sélectionné */}
        {showCASlider && (
          <div className="bg-white/10 border border-white/20 rounded-2xl px-5 py-5 mb-6">
            <CASlider value={ca} onChange={setCA} />
          </div>
        )}

        {/* Section lien + bouton */}
        {showLienSection && (
          <LienAnalyseSection
            lien={lien}
            onLienChange={setLien}
            onSubmit={handleSubmit}
            loading={loading}
            error={error}
          />
        )}

        <div className="h-8" />
      </div>
    </div>
  );
}

export default App;

