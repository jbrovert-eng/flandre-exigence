import React from 'react';
import {
  Briefcase,
  CheckCircle2,
  Clock,
  UserX,
  TrendingUp,
  Percent,
  Phone,
  FileText,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

export default function Professionnels({ onOpenDevis }) {
  return (
    <div className="space-y-16 sm:space-y-20 py-8 sm:py-12">
      
      {/* En-tête B2B */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl">
        <span className="text-xs font-extrabold text-primary uppercase tracking-widest bg-primary/10 px-3.5 py-1.5 rounded-full">
          Artisans &bull; Indépendants &bull; Professions Libérales &bull; TPE
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-primary mt-4 tracking-tight">
          Secrétariat externe &amp; gestion administrative sur mesure en Flandre
        </h1>
        <p className="text-base sm:text-lg text-slate-600 mt-4 leading-relaxed">
          Gagnez du temps précieux pour développer votre activité et satisfaire vos clients. FLANDRE EXIGENCE intervient à vos côtés pour des missions régulières ou ponctuelles : <strong>c'est vous qui décidez !</strong>
        </p>

        <div className="flex flex-wrap justify-center gap-3 pt-6">
          <button
            type="button"
            onClick={() => onOpenDevis('professionnel')}
            className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-primary-dark font-extrabold px-6 py-3.5 rounded-full shadow-lg text-sm"
          >
            <span>Demander un devis pro</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <a
            href="tel:0688355622"
            className="inline-flex items-center gap-2 bg-white border-2 border-primary text-primary px-5 py-3 rounded-full font-bold text-sm hover:bg-cream-100"
          >
            <Phone className="w-4 h-4 text-accent" />
            06 88 35 56 22
          </a>
        </div>
      </section>

      {/* 1. Les 3 Besoins Couverts */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-bold text-accent-dark uppercase tracking-wider bg-accent/15 px-3 py-1 rounded-full">
            Situations Concrètes
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-primary mt-3">
            Quand faire appel à Flandre Exigence ?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-300 shadow-md flex flex-col text-center items-center">
            <div className="w-14 h-14 rounded-2xl bg-cream-200 text-primary flex items-center justify-center mb-4">
              <Clock className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-primary mb-2">Manque de temps</h3>
            <p className="text-sm text-slate-600 leading-relaxed mb-4">
              Vos journées sont consacrées à vos chantiers ou consultations. Les soirées passées à faire des devis et des factures vous épuisent ?
            </p>
            <div className="mt-auto text-xs font-bold text-primary bg-accent/20 px-3 py-1.5 rounded-full">
              Déléguez quelques heures par semaine
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-300 shadow-md flex flex-col text-center items-center">
            <div className="w-14 h-14 rounded-2xl bg-cream-200 text-primary flex items-center justify-center mb-4">
              <UserX className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-primary mb-2">Absence d'un salarié</h3>
            <p className="text-sm text-slate-600 leading-relaxed mb-4">
              Une absence pour maladie de votre secrétaire ou un congé imprévu paralyse votre suivi administratif ?
            </p>
            <div className="mt-auto text-xs font-bold text-primary bg-accent/20 px-3 py-1.5 rounded-full">
              Remplacement immédiat sans embauche
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-300 shadow-md flex flex-col text-center items-center">
            <div className="w-14 h-14 rounded-2xl bg-cream-200 text-primary flex items-center justify-center mb-4">
              <TrendingUp className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-primary mb-2">Surcroît d'activité</h3>
            <p className="text-sm text-slate-600 leading-relaxed mb-4">
              Un pic saisonnier de commandes ou une clôture comptable exige un renfort administratif ponctuel ?
            </p>
            <div className="mt-auto text-xs font-bold text-primary bg-accent/20 px-3 py-1.5 rounded-full">
              Flexibilité totale selon votre charge
            </div>
          </div>

        </div>
      </section>

      {/* 2. Tableau Comparatif & Avantages Clés */}
      <section className="bg-cream-200/60 border-y border-cream-300 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold text-accent-dark uppercase tracking-wider bg-accent/20 px-3 py-1 rounded-full">
              Efficacité = Rentabilité
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-primary mt-3">
              Vos avantages clés en synthèse
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              Une solution légère, opérationnelle dès le premier jour, sans aucune lourdeur contractuelle.
            </p>
          </div>

          <div className="bg-white rounded-3xl overflow-hidden shadow-xl border border-cream-300">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-primary text-white text-sm sm:text-base">
                    <th className="p-4 sm:p-5 font-bold">Critères de gestion</th>
                    <th className="p-4 sm:p-5 font-bold">Embauche Salarié / Intérim</th>
                    <th className="p-4 sm:p-5 font-bold bg-accent text-primary-dark">Flandre Exigence</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-cream-300 text-sm sm:text-base text-slate-700">
                  <tr className="hover:bg-cream-50">
                    <td className="p-4 sm:p-5 font-bold text-primary">Charges salariales</td>
                    <td className="p-4 sm:p-5 text-red-600">+42% à +50% de cotisations sociales</td>
                    <td className="p-4 sm:p-5 font-extrabold text-green-700 bg-amber-50/50">0 € de charge sociale (facture de prestation)</td>
                  </tr>
                  <tr className="hover:bg-cream-50">
                    <td className="p-4 sm:p-5 font-bold text-primary">Facturation &amp; Coût</td>
                    <td className="p-4 sm:p-5">Heures payées même en période creuse</td>
                    <td className="p-4 sm:p-5 font-extrabold text-primary bg-amber-50/50">Facturation stricte au temps réellement passé</td>
                  </tr>
                  <tr className="hover:bg-cream-50">
                    <td className="p-4 sm:p-5 font-bold text-primary">Contraintes légales</td>
                    <td className="p-4 sm:p-5">Contrat de travail, médecine du travail, congés payés, rupture complexe</td>
                    <td className="p-4 sm:p-5 font-extrabold text-green-700 bg-amber-50/50">Moins de contraintes légales, convention simple</td>
                  </tr>
                  <tr className="hover:bg-cream-50">
                    <td className="p-4 sm:p-5 font-bold text-primary">Flexibilité de volume</td>
                    <td className="p-4 sm:p-5">Volume horaire figé par contrat</td>
                    <td className="p-4 sm:p-5 font-extrabold text-primary bg-amber-50/50">Plus de flexibilité (quelques heures ou missions régulières)</td>
                  </tr>
                  <tr className="hover:bg-cream-50">
                    <td className="p-4 sm:p-5 font-bold text-primary">Fiscalité</td>
                    <td className="p-4 sm:p-5">Gestion comptable complexe de paie</td>
                    <td className="p-4 sm:p-5 font-extrabold text-primary bg-amber-50/50">Déductible à 100% en charges d'exploitation</td>
                  </tr>
                  <tr className="hover:bg-cream-50">
                    <td className="p-4 sm:p-5 font-bold text-primary">Compétence opérationnelle</td>
                    <td className="p-4 sm:p-5">Temps de formation souvent nécessaire</td>
                    <td className="p-4 sm:p-5 font-extrabold text-primary bg-amber-50/50">27 ans de rigueur juridique immédiatement à l'œuvre</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-10 text-center">
            <button
              onClick={() => onOpenDevis('professionnel')}
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary-light text-white font-extrabold px-8 py-4 rounded-full shadow-lg text-base"
            >
              <FileText className="w-5 h-5 text-accent" />
              Demander un devis professionnel personnalisé
            </button>
          </div>

        </div>
      </section>

    </div>
  );
}
