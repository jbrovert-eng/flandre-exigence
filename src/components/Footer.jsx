import React from 'react';
import { Phone, Mail, MapPin, ShieldCheck, HeartHandshake } from 'lucide-react';

export default function Footer({ setCurrentPage }) {
  const handleNav = (page) => {
    if (setCurrentPage) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-primary-dark text-slate-200 pt-16 pb-12 mt-auto" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          
          {/* Col 1 : Identité & Philosophie */}
          <div>
            <div className="font-extrabold text-2xl uppercase tracking-wider text-white">
              Flandre Exigence
            </div>
            <div className="font-handwriting text-accent text-lg font-bold italic mb-4">
              Une relation de confiance
            </div>
            <p className="text-sm text-slate-300 leading-relaxed mb-6">
              Assistance administrative humaine, rigoureuse et de proximité. Fondée et dirigée par <strong>Émilie Blondel-Monborne</strong>, forte de 27 années d'exercice en cabinets d'avocats.
            </p>
            <div className="inline-flex items-center gap-2 bg-white/10 px-3.5 py-2 rounded-xl text-xs font-semibold text-accent border border-white/15">
              <ShieldCheck className="w-4 h-4 text-accent" />
              Déclarée officiellement Services à la Personne
            </div>
          </div>

          {/* Col 2 : Services */}
          <div>
            <div className="text-white font-bold text-lg mb-4 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-8 after:h-0.5 after:bg-accent">
              Services Dédiés
            </div>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button type="button" onClick={() => handleNav('particuliers')} className="hover:text-accent transition-colors text-left">
                  Particuliers &amp; Maintien à domicile
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleNav('particuliers')} className="hover:text-accent transition-colors text-left">
                  Accompagnement après un décès
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleNav('professionnels')} className="hover:text-accent transition-colors text-left">
                  Artisans &amp; Professions Libérales
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleNav('collectivites')} className="hover:text-accent transition-colors text-left">
                  Permanences en Mairie &amp; CCAS
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3 : L'Entreprise */}
          <div>
            <div className="text-white font-bold text-lg mb-4 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-8 after:h-0.5 after:bg-accent">
              Flandre Exigence
            </div>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button type="button" onClick={() => handleNav('qui-suis-je')} className="hover:text-accent transition-colors text-left">
                  Mon parcours (27 ans d'expérience)
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleNav('qui-suis-je')} className="hover:text-accent transition-colors text-left">
                  Nos valeurs : Écoute &amp; Confidentialité
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleNav('contact')} className="hover:text-accent transition-colors text-left">
                  Demande de devis gratuit
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleNav('particuliers')} className="hover:text-accent transition-colors text-left">
                  Avantage fiscal 50 % de crédit d'impôt sur les prestations y ouvrant droit
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4 : Coordonnées Directes */}
          <div>
            <div className="text-white font-bold text-lg mb-4 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-8 after:h-0.5 after:bg-accent">
              Contact Direct
            </div>
            <ul className="space-y-3 text-sm">
              <li className="font-semibold text-white">Émilie Blondel-Monborne</li>
              <li>
                <a href="tel:0688355622" className="flex items-center gap-2 text-accent font-bold text-base hover:underline">
                  <Phone className="w-4 h-4 shrink-0" />
                  06 88 35 56 22
                </a>
              </li>
              <li>
                <a href="mailto:contact@flandre-exigence.fr" className="flex items-center gap-2 hover:text-accent transition-colors break-all">
                  <Mail className="w-4 h-4 shrink-0 text-accent" />
                  contact@flandre-exigence.fr
                </a>
              </li>
              <li className="flex items-start gap-2 text-xs text-slate-300">
                <MapPin className="w-4 h-4 shrink-0 text-accent mt-0.5" />
                Interventions à domicile en Flandre Intérieure &amp; à distance
              </li>
            </ul>
          </div>

        </div>

        {/* Bas de page */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <div>
            &copy; 2026 Flandre Exigence &bull; Dirigée par Émilie Blondel-Monborne &bull; Tous droits réservés.
          </div>
          <div className="flex items-center gap-2">
            <HeartHandshake className="w-4 h-4 text-accent" />
            <span>Site accessible et optimisé pour le confort des seniors.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
