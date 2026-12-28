import React, { useState } from 'react';
import TopBar from './components/TopBar';
import Header from './components/Header';
import Footer from './components/Footer';
import MobileCallBar from './components/MobileCallBar';
import DevisModal from './components/DevisModal';

import Home from './pages/Home';
import Particuliers from './pages/Particuliers';
import Professionnels from './pages/Professionnels';
import Collectivites from './pages/Collectivites';
import QuiSuisJe from './pages/QuiSuisJe';
import Contact from './pages/Contact';
import MentionsLegales from './pages/MentionsLegales';

export default function App() {
  const [currentPage, setCurrentPage] = useState('accueil');
  const [isDevisModalOpen, setIsDevisModalOpen] = useState(false);
  const [modalProfile, setModalProfile] = useState('particulier');
  const [contactDefaultProfile, setContactDefaultProfile] = useState('Particulier');

  // Navigation avec mémorisation automatique du profil selon la page active
  const handleNav = (page, profile) => {
    setCurrentPage(page);
    if (profile) {
      setContactDefaultProfile(profile);
    } else if (page === 'particuliers') {
      setContactDefaultProfile('Particulier');
    } else if (page === 'professionnels') {
      setContactDefaultProfile('Professionnel');
    } else if (page === 'collectivites') {
      setContactDefaultProfile('Commune / Mairie');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Ouverture de la modale avec détection automatique du profil de la page en cours
  const openDevis = (profile) => {
    let target = profile;
    if (!target) {
      if (currentPage === 'professionnels') target = 'professionnel';
      else if (currentPage === 'collectivites') target = 'mairie';
      else target = 'particulier';
    }
    setModalProfile(target);
    setIsDevisModalOpen(true);
  };

  return (
    <div className="flex flex-col min-h-screen bg-cream-100 text-primary">
      {/* Lien d'évitement clavier pour l'accessibilité */}
      <a href="#contenu-principal" className="skip-link">
        Aller au contenu principal
      </a>

      {/* Barre supérieure d'informations */}
      <TopBar />

      {/* Header Sticky avec navigation complète réactivée */}
      <Header
        currentPage={currentPage}
        setCurrentPage={handleNav}
        onOpenDevis={openDevis}
      />

      {/* Contenu de la vue active (toutes les pages réactivées) */}
      <main id="contenu-principal" className="flex-grow pb-16 sm:pb-0">
        {currentPage === 'accueil' && (
          <Home setCurrentPage={handleNav} onOpenDevis={openDevis} />
        )}
        {currentPage === 'particuliers' && (
          <Particuliers onOpenDevis={openDevis} />
        )}
        {currentPage === 'professionnels' && (
          <Professionnels onOpenDevis={openDevis} />
        )}
        {currentPage === 'collectivites' && (
          <Collectivites onOpenDevis={openDevis} />
        )}
        {currentPage === 'qui-suis-je' && (
          <QuiSuisJe onOpenDevis={openDevis} />
        )}
        {currentPage === 'contact' && (
          <Contact defaultProfile={contactDefaultProfile} />
        )}
        {currentPage === 'mentions-legales' && (
          <MentionsLegales setCurrentPage={handleNav} />
        )}
      </main>

      {/* Pied de page avec liens fonctionnels */}
      <Footer setCurrentPage={handleNav} />

      {/* Barre d'appel rapide mobile */}
      <MobileCallBar onOpenDevis={openDevis} />

      {/* Modal Devis Gratuit interactif */}
      <DevisModal
        isOpen={isDevisModalOpen}
        onClose={() => setIsDevisModalOpen(false)}
        initialProfile={modalProfile}
      />
    </div>
  );
}
