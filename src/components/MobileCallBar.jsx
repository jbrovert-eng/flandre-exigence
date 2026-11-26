import React from 'react';
import { Phone, FileText } from 'lucide-react';

export default function MobileCallBar({ onOpenDevis }) {
  return (
    <aside className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t-2 border-accent shadow-2xl p-2.5 sm:hidden" aria-label="Actions rapides pour smartphone">
      <div className="flex items-center gap-2">
        <a
          href="tel:0688355622"
          className="flex-1 inline-flex items-center justify-center gap-2 bg-primary text-white py-3 px-3 rounded-full font-bold text-xs tracking-wide shadow-md active:scale-95 transition-transform"
          aria-label="Appeler Émilie Blondel-Monborne au 06 88 35 56 22"
        >
          <Phone className="w-4 h-4 text-accent shrink-0" />
          <span>06 88 35 56 22</span>
        </a>

        {/* Bouton devis actif */}
        <button
          type="button"
          onClick={() => onOpenDevis && onOpenDevis()}
          className="flex-1 inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-primary-dark py-3 px-3 rounded-full font-bold text-xs tracking-wide shadow-md active:scale-95 transition-transform"
        >
          <FileText className="w-4 h-4 shrink-0" />
          <span>Devis gratuit</span>
        </button>
      </div>
    </aside>
  );
}
