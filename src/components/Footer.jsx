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
              <li>
                <button type="button" onClick={() => handleNav('mentions-legales')} className="hover:text-accent transition-colors text-left">
                  Mentions légales &amp; Confidentialité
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
              <li className="pt-1">
                <a
                  href="https://www.facebook.com/profile.php?id=61570966355309"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-accent hover:text-primary-dark text-white font-semibold text-xs px-3.5 py-2 rounded-full border border-white/15 transition-all"
                  aria-label="Suivre Flandre Exigence sur Facebook (nouvel onglet)"
                >
                  <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                  </svg>
                  <span>Suivez-moi sur Facebook</span>
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bas de page */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2 gap-y-1">
            <span>&copy; 2026 Flandre Exigence &bull; Dirigée par Émilie Blondel-Monborne &bull; Tous droits réservés &bull;</span>
            <button
              type="button"
              onClick={() => handleNav('mentions-legales')}
              className="text-slate-300 hover:text-accent underline font-semibold transition-colors"
            >
              Mentions légales
            </button>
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
