import React, { useState } from 'react';
import { Calculator, Sparkles } from 'lucide-react';

export default function TaxSimulator({ onOpenDevis }) {
  const [hours, setHours] = useState(4);
  const hourlyRate = 36.3; // 33 € HT, soit 36,30 € TTC / heure

  const minHours = 1;
  const maxHours = 16;

  const grossTotal = Math.round(hours * hourlyRate * 100) / 100;
  const taxCredit = Math.round(grossTotal * 0.5 * 100) / 100;
  const netCost = Math.round((grossTotal - taxCredit) * 100) / 100;

  const formatEuro = (val) =>
    val.toLocaleString('fr-FR', {
      minimumFractionDigits: Number.isInteger(val) ? 0 : 2,
      maximumFractionDigits: 2,
    });

  // Repères calibrés mathématiquement avec la barre
  const presets = [
    { val: 1, label: '1h' },
    { val: 4, label: '4h (1h/sem)' },
    { val: 8, label: '8h (2h/sem)' },
    { val: 12, label: '12h' },
    { val: 16, label: '16h' }
  ];

  const getPositionPercent = (val) => {
    return ((val - minHours) / (maxHours - minHours)) * 100;
  };

  return (
    <div className="bg-gradient-to-br from-cream-50 via-white to-amber-50/40 border-2 border-accent rounded-3xl p-6 sm:p-8 md:p-10 shadow-lg">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Explication & Slider interactif */}
        <div className="lg:col-span-7 space-y-4">
          <div className="inline-flex items-center gap-2 bg-accent/20 text-primary-dark font-extrabold text-xs uppercase tracking-wider px-3 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5 text-accent-dark" />
            Avantage Fiscal Services à la Personne
          </div>

          <h3 className="text-2xl sm:text-3xl font-extrabold text-primary leading-tight">
            Simulateur : Estimez votre coût réel après déduction de 50 %
          </h3>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            <strong>FLANDRE EXIGENCE</strong> est déclarée <strong>Services à la Personne</strong> par les services de l'État. Les Particuliers bénéficient ainsi, et selon les prestations effectuées, de <strong>50 % de crédit/réduction d'impôt remboursés par le Trésor Public</strong> (art. 199 sexdecies du CGI).
          </p>

          <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 bg-amber-50 border border-accent/40 text-primary-dark text-xs sm:text-sm font-bold px-4 py-2 rounded-xl">
            <span>Tarif : 33 € HT, soit 36,30 € TTC / heure</span>
            <span className="text-accent-dark">&bull;</span>
            <span className="text-slate-700 font-semibold">Possibilité de forfait dégressif</span>
          </div>

          <div className="bg-white rounded-2xl p-5 sm:p-6 border border-cream-300 shadow-xs space-y-5 mt-4">
            
            <div className="flex justify-between items-center text-sm sm:text-base font-bold text-primary">
              <span>Volume d'accompagnement souhaité :</span>
              <span className="text-accent-dark text-lg sm:text-xl font-extrabold bg-accent/20 px-3.5 py-1 rounded-xl shadow-xs">
                {hours} h / mois
              </span>
            </div>

            {/* Slider de sélection dynamique */}
            <div className="relative pt-2 pb-1">
              <input
                type="range"
                min={minHours}
                max={maxHours}
                step="1"
                value={hours}
                onChange={(e) => setHours(parseInt(e.target.value, 10))}
                className="w-full accent-accent h-3 bg-cream-200 rounded-lg cursor-pointer"
                aria-label="Nombre d'heures mensuelles estimées"
              />

              {/* Repères sous la barre positionnés en pourcentage exact */}
              <div className="relative w-full h-6 text-xs text-slate-500 font-semibold mt-2 select-none">
                {presets.map((p) => {
                  const leftPercent = getPositionPercent(p.val);
                  const isSelected = hours === p.val;
                  return (
                    <button
                      key={p.val}
                      type="button"
                      onClick={() => setHours(p.val)}
                      style={{
                        left: `${leftPercent}%`,
                        transform: p.val === minHours ? 'none' : p.val === maxHours ? 'translateX(-100%)' : 'translateX(-50%)'
                      }}
                      className={`absolute top-0 text-xs transition-colors hover:text-accent-dark cursor-pointer ${
                        isSelected ? 'text-accent-dark font-extrabold scale-110' : 'text-slate-500'
                      }`}
                      title={`Sélectionner ${p.label}`}
                    >
                      {p.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Raccourcis d'heures cliquables pour une sélection directe */}
            <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-cream-200/80">
              <span className="text-xs text-slate-400 font-semibold mr-1">Exemples fréquents :</span>
              {[
                { h: 2, label: '2h (Ponctuel)' },
                { h: 4, label: '4h (1h / semaine)' },
                { h: 8, label: '8h (2h / semaine)' },
                { h: 12, label: '12h (Soutien renforcé)' }
              ].map((preset) => (
                <button
                  key={preset.h}
                  type="button"
                  onClick={() => setHours(preset.h)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                    hours === preset.h
                      ? 'bg-accent text-primary-dark shadow-xs'
                      : 'bg-cream-100 hover:bg-cream-200 text-slate-700 border border-cream-300'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>

          </div>
        </div>

        {/* Résultat visuel & Badge */}
        <div className="lg:col-span-5 flex flex-col items-center text-center bg-primary text-white rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
          
          <div className="w-24 h-24 rounded-full bg-white p-2 shadow-lg mb-3">
            <img
              src="/assets/images/badge-services-personne.png"
              alt="Services à la personne 50%"
              className="w-full h-full object-contain"
            />
          </div>

          <div className="text-xs uppercase tracking-widest text-slate-300 font-semibold mb-1">
            Coût réel restant à votre charge :
          </div>

          <div className="text-4xl sm:text-5xl font-black text-accent mb-2">
            {formatEuro(netCost)} € <span className="text-lg font-bold text-slate-300">/ mois</span>
          </div>

          <div className="w-full border-t border-white/15 my-3 pt-3 flex justify-between text-xs sm:text-sm text-slate-300">
            <span>Montant facturé : <strong>{formatEuro(grossTotal)} €</strong></span>
            <span className="text-green-400 font-bold">Économie d'impôt : -{formatEuro(taxCredit)} €</span>
          </div>

          <p className="text-[11px] text-slate-300 font-medium mb-1">
            Base 33 € HT (36,30 € TTC / h) &bull; Possibilité de forfait dégressif.
          </p>
          <p className="text-[11px] text-slate-400 mb-4">
            Attestation fiscale délivrée chaque année pour votre déclaration d'impôts.
          </p>

          {/* Bouton de devis actif */}
          <button
            type="button"
            onClick={() => onOpenDevis && onOpenDevis('particulier')}
            className="w-full inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-primary-dark font-extrabold py-3 px-6 rounded-full shadow-md transition-transform hover:-translate-y-0.5 text-sm"
          >
            <Calculator className="w-4 h-4" />
            Demander un devis personnalisé
          </button>

        </div>

      </div>
    </div>
  );
}
