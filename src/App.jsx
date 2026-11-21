import React from 'react';
import TopBar from './components/TopBar';
import Header from './components/Header';
import Footer from './components/Footer';
import MobileCallBar from './components/MobileCallBar';

import Home from './pages/Home';

// Remarque : Les autres pages (Particuliers, Professionnels, Collectivites, QuiSuisJe, Contact, DevisModal)
// restent conservées dans src/pages/ et src/components/ prêtes à être réactivées à tout moment après la démo.
import Particuliers from './pages/Particuliers';
import Professionnels from './pages/Professionnels';
import Collectivites from './pages/Collectivites';
import QuiSuisJe from './pages/QuiSuisJe';
import Contact from './pages/Contact';
import DevisModal from './components/DevisModal';

export default function App() {
  return (
    <div className="flex flex-col min-h-screen bg-cream-100 text-primary">
      {/* Lien d'évitement clavier pour l'accessibilité */}
      <a href="#contenu-principal" className="skip-link">
        Aller au contenu principal
      </a>

      {/* Barre supérieure d'informations */}
      <TopBar />

      {/* Header Sticky (seul l'onglet Accueil est actif pour la démo) */}
      <Header currentPage="accueil" />

      {/* Contenu principal : Présentation ciblée de la page d'accueil, du design et du comparateur */}
      <main id="contenu-principal" className="flex-grow pb-16 sm:pb-0">
        <Home />
      </main>

      {/* Pied de page sobre */}
      <Footer />

      {/* Barre d'appel rapide mobile */}
      <MobileCallBar />
    </div>
  );
}
