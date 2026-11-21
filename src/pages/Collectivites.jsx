import React from 'react';
import {
  Building2,
  Users,
  CheckCircle2,
  Phone,
  ArrowRight,
  ShieldCheck,
  Laptop,
  HeartHandshake
} from 'lucide-react';

export default function Collectivites({ onOpenDevis }) {
  return (
    <div className="space-y-16 sm:space-y-20 py-8 sm:py-12">
      
      {/* En-tête Mairies / Vert Sauge */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl">
        <span className="text-xs font-extrabold text-sage-dark uppercase tracking-widest bg-sage/20 px-3.5 py-1.5 rounded-full">
          Un service de proximité au cœur de votre commune
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-primary mt-4 tracking-tight">
          Accompagnement administratif personnalisé pour vos habitants
        </h1>
        <p className="text-base sm:text-lg text-slate-600 mt-4 leading-relaxed">
          Face au recul des guichets physiques et à l'accélération de la dématérialisation en ligne, offrez à vos administrés un point d'accueil humain et qualifié au sein de votre mairie, sans aucune gestion de personnel pour votre collectivité.
        </p>

        <div className="flex flex-wrap justify-center gap-3 pt-6">
          <button
            type="button"
            onClick={() => onOpenDevis('mairie')}
            className="inline-flex items-center gap-2 bg-sage-dark hover:bg-slate-800 text-white font-extrabold px-6 py-3.5 rounded-full shadow-lg text-sm transition-all"
          >
            <span>Échanger sur un projet de permanence</span>
            <ArrowRight className="w-4 h-4 text-accent" />
          </button>
          <a
            href="tel:0688355622"
            className="inline-flex items-center gap-2 bg-white border-2 border-sage-dark text-sage-dark px-5 py-3 rounded-full font-bold text-sm hover:bg-sage-light transition-all"
          >
            <Phone className="w-4 h-4 text-accent-dark" />
            06 88 35 56 22
          </a>
        </div>
      </section>

      {/* Concept : Expérimentez une permanence dans votre mairie */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border-l-8 border-l-sage-dark border-y border-r border-cream-300 shadow-xl space-y-4">
          <div className="inline-flex items-center gap-2 text-sage-dark font-black text-sm uppercase tracking-wider">
            <Building2 className="w-5 h-5 text-sage-dark" />
            Dispositif Clé en Main
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-primary">
            « Expérimentez une permanence dans votre mairie »
          </h2>
          <p className="text-base sm:text-lg font-bold text-slate-700">
            Un service simple et modulable, sans gestion de personnel pour la Commune.
          </p>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Vous mettez à disposition un bureau dans votre mairie (une demi-journée par semaine, tous les 15 jours ou sur rendez-vous). Forte de mes <strong>27 années d'exercice en cabinets d'avocats</strong>, j'y accueille vos administrés pour instruire leurs dossiers, débloquer leurs téléprocédures et les rassurer avec patience et discrétion.
          </p>
        </div>
      </section>

      {/* Double Colonne : Pour vos Citoyens vs Pour votre Commune */}
      <section className="bg-sage-light/70 border-y border-sage-border py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold text-sage-dark uppercase tracking-wider bg-white px-3 py-1 rounded-full border border-sage-border">
              Double Bénéfice
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-primary mt-3">
              Un partenariat gagnant pour tous
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              Une présence physique rassurante pour vos citoyens, un vrai soulagement pour vos agents municipaux.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Colonne Citoyens */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border-t-6 border-t-accent shadow-lg flex flex-col">
              <div className="flex items-center gap-3 border-b border-cream-200 pb-4 mb-6">
                <div className="p-3 rounded-2xl bg-accent/20 text-accent-dark">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-primary">POUR VOS CITOYENS</h3>
                  <span className="text-xs text-slate-500 font-semibold">Proximité &bull; Écoute &bull; Égalité d'accès</span>
                </div>
              </div>

              <ul className="space-y-4 text-sm sm:text-base text-slate-700">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent-dark shrink-0 mt-0.5" />
                  <div>
                    <strong>Un interlocuteur de proximité :</strong> pour écouter, rassurer, dédramatiser et guider pas à pas sans jargon.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent-dark shrink-0 mt-0.5" />
                  <div>
                    <strong>Une aide concrète face à la dématérialisation :</strong> comprendre et effectuer les démarches en constante progression (ANTS, impôts, santé, retraite).
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent-dark shrink-0 mt-0.5" />
                  <div>
                    <strong>Maintien de l'égalité d'accès pour tous :</strong> sans exclusion liée à l'âge, à la mobilité géographique ou au manque d'outils numériques.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent-dark shrink-0 mt-0.5" />
                  <div>
                    <strong>Facilité d'obtenir de l'aide au quotidien :</strong> en toute sécurité, dans un cadre municipal familier et de totale confiance.
                  </div>
                </li>
              </ul>
            </div>

            {/* Colonne Commune */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border-t-6 border-t-sage-dark shadow-lg flex flex-col">
              <div className="flex items-center gap-3 border-b border-cream-200 pb-4 mb-6">
                <div className="p-3 rounded-2xl bg-sage-light text-sage-dark">
                  <Building2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-primary">POUR VOTRE COMMUNE</h3>
                  <span className="text-xs text-slate-500 font-semibold">Efficacité &bull; Lien social &bull; Attractivité</span>
                </div>
              </div>

              <ul className="space-y-4 text-sm sm:text-base text-slate-700">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-sage-dark shrink-0 mt-0.5" />
                  <div>
                    <strong>Répondre efficacement à la disparition des services publics locaux :</strong> recréer un point d'appui humain direct au village.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-sage-dark shrink-0 mt-0.5" />
                  <div>
                    <strong>Lutter contre la fracture numérique :</strong> action sociale proactive pour les administrés les plus vulnérables.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-sage-dark shrink-0 mt-0.5" />
                  <div>
                    <strong>Favoriser l'accès aux droits :</strong> éviter le non-recours aux prestations légales et aux aides financières.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-sage-dark shrink-0 mt-0.5" />
                  <div>
                    <strong>Décharger les agents municipaux d'accueil :</strong> les secrétaires de mairie sont soulagées des démarches personnelles qui ne relèvent pas de leurs missions.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-sage-dark shrink-0 mt-0.5" />
                  <div>
                    <strong>Valoriser l'image et l'attractivité de la Commune :</strong> un service public utile, moderne et salué par les habitants.
                  </div>
                </li>
              </ul>
            </div>

          </div>

          <div className="mt-12 text-center bg-white rounded-2xl p-6 sm:p-8 border border-sage-border max-w-2xl mx-auto shadow-xs">
            <h4 className="font-bold text-lg text-primary mb-2">Maires &amp; Directeurs Généraux des Services</h4>
            <p className="text-xs sm:text-sm text-slate-600 mb-4 leading-relaxed">
              Testez une permanence pilote sur une période d'essai (ex: 3 mois) pour mesurer l'intérêt et la satisfaction de vos administrés.
            </p>
            <button
              onClick={() => onOpenDevis('mairie')}
              className="inline-flex items-center gap-2 bg-sage-dark hover:bg-slate-800 text-white font-bold px-6 py-3 rounded-full text-sm shadow-md transition-all"
            >
              Organiser une permanence dans ma commune
            </button>
          </div>

        </div>
      </section>

    </div>
  );
}
