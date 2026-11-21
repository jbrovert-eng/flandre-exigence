import React from 'react';
import { MapPin, Clock, ShieldCheck, Phone } from 'lucide-react';

export default function TopBar() {
  return (
    <aside className="bg-primary-dark text-slate-200 py-1.5 text-xs sm:text-sm border-b border-white/10" aria-label="Informations pratiques">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap justify-between items-center gap-2">
        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <span className="inline-flex items-center gap-1.5 text-slate-300">
            <MapPin className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
            <span>Flandre Intérieure, Maritime &amp; à distance</span>
          </span>
          <span className="hidden md:inline-flex items-center gap-1.5 text-slate-300">
            <Clock className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
            <span>Lun &ndash; Ven : 8h30 &ndash; 18h30</span>
          </span>
        </div>

        <div className="flex items-center gap-4 text-xs font-semibold">
          <span className="inline-flex items-center gap-1 text-accent">
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
            <span>Agrément Services à la personne &bull; 50% crédit d'impôt</span>
          </span>
          <a
            href="tel:0688355622"
            className="hidden sm:inline-flex items-center gap-1 text-white hover:text-accent transition-colors"
          >
            <Phone className="w-3 h-3 text-accent" />
            <span>06 88 35 56 22</span>
          </a>
        </div>
      </div>
    </aside>
  );
}
