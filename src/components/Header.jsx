import React, { useState } from 'react';
import { Phone, Menu, X, FileText } from 'lucide-react';

export default function Header({ currentPage, setCurrentPage, onOpenDevis }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'accueil', label: 'Accueil' },
    { id: 'particuliers', label: 'Particuliers', badge: '-50%' },
    { id: 'professionnels', label: 'Professionnels' },
    { id: 'collectivites', label: 'Communes & Mairies' },
    { id: 'qui-suis-je', label: 'Qui suis-je' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id) => {
    setCurrentPage(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-cream-100/98 backdrop-blur-md border-b border-cream-300 shadow-xs" role="banner">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-3">
          
          {/* Logo marque & Direction */}
          <button
            type="button"
            onClick={() => handleNavClick('accueil')}
            className="flex items-center gap-3 text-left focus:outline-none shrink-0 group py-1"
            aria-label="Flandre Exigence, retour à l'accueil"
          >
            <div className="bg-gradient-to-br from-accent to-accent-hover text-primary-dark px-3 py-1.5 rounded-xl shadow-xs group-hover:shadow-md transition-all flex flex-col justify-center">
              <span className="font-extrabold text-sm sm:text-base tracking-wider uppercase font-sans leading-tight text-primary-dark whitespace-nowrap">
                Flandre Exigence
              </span>
              <span className="font-handwriting text-sm sm:text-base font-bold text-amber-950 italic leading-none mt-0.5 whitespace-nowrap">
                Une relation de confiance
              </span>
            </div>

            <div className="hidden xl:flex flex-col border-l border-cream-300 pl-3">
              <span className="font-bold text-xs sm:text-sm text-primary whitespace-nowrap leading-tight">
                Émilie Blondel-Monborne
              </span>
              <span className="text-[11px] text-slate-500 whitespace-nowrap leading-tight mt-0.5">
                27 ans d'expérience juridique
              </span>
            </div>
          </button>

          {/* Navigation Bureau : Tous les liens sont actifs */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2 shrink-0" role="navigation" aria-label="Menu principal">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3 py-2 rounded-lg text-sm xl:text-base font-semibold whitespace-nowrap transition-colors inline-flex items-center gap-1.5 focus:outline-none ${
                    isActive
                      ? 'bg-primary text-white shadow-xs font-bold'
                      : 'text-primary hover:text-accent-dark hover:bg-cream-200'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span className="whitespace-nowrap">{item.label}</span>
                  {item.badge && (
                    <span className={`text-[10px] font-black px-1.5 py-0.2 rounded-full uppercase tracking-wider whitespace-nowrap ${
                      isActive ? 'bg-accent text-primary-dark' : 'bg-accent/25 text-primary-dark'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Boutons d'action rapide */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <a
              href="tel:0688355622"
              className="hidden sm:inline-flex items-center gap-2 bg-white border border-primary/20 hover:border-primary text-primary hover:bg-primary hover:text-white px-3.5 py-2 rounded-full font-bold text-xs sm:text-sm whitespace-nowrap transition-all shadow-xs"
              aria-label="Appeler Émilie Blondel-Monborne au 06 88 35 56 22"
            >
              <Phone className="w-3.5 h-3.5 text-accent shrink-0" />
              <span className="whitespace-nowrap">06 88 35 56 22</span>
            </a>

            {/* Bouton Devis actif */}
            <button
              type="button"
              onClick={() => onOpenDevis()}
              className="hidden sm:inline-flex items-center gap-1.5 bg-accent hover:bg-accent-hover text-primary-dark font-extrabold text-xs sm:text-sm px-4 py-2 rounded-full shadow-xs hover:shadow-md transition-all whitespace-nowrap"
            >
              <FileText className="w-3.5 h-3.5 shrink-0" />
              <span className="whitespace-nowrap">Devis gratuit</span>
            </button>

            {/* Bouton burger mobile */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-primary hover:bg-cream-200 transition-colors focus:outline-none"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Menu mobile déroulant */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b-2 border-accent px-4 pt-3 pb-6 shadow-xl animate-in slide-in-from-top">
          <div className="mb-3 pb-2 border-b border-cream-200">
            <div className="font-bold text-sm text-primary">Émilie Blondel-Monborne</div>
            <div className="text-xs text-slate-500">27 ans d'expérience juridique &bull; Flandre</div>
          </div>

          <nav className="flex flex-col gap-1.5">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`text-left px-3.5 py-2.5 rounded-xl font-bold text-sm sm:text-base flex items-center justify-between transition-colors ${
                  currentPage === item.id
                    ? 'bg-primary text-white'
                    : 'text-primary hover:bg-cream-100'
                }`}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span className={`text-xs font-black px-2 py-0.5 rounded-full ${
                    currentPage === item.id ? 'bg-accent text-primary-dark' : 'bg-accent/25 text-primary-dark'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            ))}

            <div className="pt-3 border-t border-cream-200 flex flex-col gap-2 mt-2">
              <a
                href="tel:0688355622"
                className="flex items-center justify-center gap-2 bg-primary text-white py-3 rounded-full font-bold text-sm shadow-sm"
              >
                <Phone className="w-4 h-4 text-accent" />
                <span>Appeler le 06 88 35 56 22</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenDevis();
                }}
                className="flex items-center justify-center gap-2 bg-accent text-primary-dark py-3 rounded-full font-extrabold text-sm shadow-sm"
              >
                <FileText className="w-4 h-4" />
                <span>Demander un devis gratuit</span>
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
