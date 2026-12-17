import React from 'react';
import {
  FileText,
  Heart,
  Percent,
  CheckCircle2,
  Calendar,
  Phone,
  ArrowRight,
  ShieldAlert,
  HelpCircle,
  Clock
} from 'lucide-react';
import TaxSimulator from '../components/TaxSimulator';

export default function Particuliers({ onOpenDevis }) {
  return (
    <div className="space-y-16 sm:space-y-20 py-8 sm:py-12">
      
      {/* En-tête Particuliers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl">
        <span className="text-xs font-extrabold text-accent-dark uppercase tracking-widest bg-accent/20 px-3.5 py-1.5 rounded-full">
          Assistance Particuliers &amp; Seniors
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-primary mt-4 tracking-tight">
          Votre assistante administrative personnelle à domicile en Flandre
        </h1>
        <p className="text-base sm:text-lg text-slate-600 mt-4 leading-relaxed">
          La dématérialisation vous paraît complexe ? Vos proches travaillent ou sont éloignés ? Je viens à votre rencontre avec patience et bienveillance pour sécuriser vos démarches et vous apporter une vraie tranquillité d'esprit.
        </p>

        <div className="flex flex-wrap justify-center gap-3 pt-6">
          <button
            type="button"
            onClick={() => onOpenDevis('particulier')}
            className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-primary-dark font-extrabold px-6 py-3.5 rounded-full shadow-lg text-sm"
          >
            <span>Demander un devis gratuit</span>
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

      {/* Bloc 1 : Maintien à Domicile & Quotidien */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-bold text-primary uppercase tracking-wider bg-cream-200 px-3 py-1 rounded-full">
              Sérénité &amp; Autonomie
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-primary">
              Accompagnement au quotidien &amp; maintien à domicile
            </h2>
            <p className="text-slate-600 italic font-semibold text-base sm:text-lg text-primary/80">
              « Vivre dans son environnement n'a pas de prix. Alors pourquoi s'en priver quand on peut être bien accompagné ? »
            </p>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Vos proches sont géographiquement éloignés ? Ils travaillent, ne peuvent poser congé, ou tout simplement, vous ne souhaitez pas les déranger.
            </p>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Une personne de confiance passe chaque semaine ou chaque mois pour faire le point sur vos papiers, anticiper les échéances et, au besoin, vous accompagner lors de vos rendez-vous. <strong>C'est rassurant, et cela permet de rompre l'isolement.</strong>
            </p>

            <div className="pt-2">
              <img
                src="/assets/images/mains-entraide.jpg"
                alt="Mains bienveillantes, entraide à domicile"
                className="rounded-2xl shadow-md border border-cream-300 w-full max-w-md"
              />
            </div>
          </div>

          {/* Carte prestations détaillées */}
          <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-cream-300 shadow-xl space-y-4">
            <h3 className="text-xl font-bold text-primary border-b border-cream-200 pb-3 flex items-center gap-2">
              <FileText className="w-5 h-5 text-accent-dark" />
              <span>Prestations administratives courantes</span>
            </h3>

            <ul className="space-y-3.5 text-sm sm:text-base text-slate-700">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                <div><strong>Aide à la déclaration d'impôts :</strong> vérification des cases, calcul frais réels, réduction/déduction.</div>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                <div><strong>Dossiers de retraite :</strong> liquidation de vos droits, relevés de carrière, formalités caisses de retraite.</div>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                <div><strong>Démarches en ligne (ANTS) :</strong> carte grise, permis de conduire, carte d'identité, passeport, paiements sécurisés.</div>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                <div><strong>Relations avec les organismes :</strong> CPAM, Caisses de retraite, assurances, mutuelles santé, DGFIP, hôpitaux.</div>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                <div><strong>Gestion du budget mensuel :</strong> suivi et paiement des factures d'énergie, d'eau, de loyer, pour éviter tout retard.</div>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                <div><strong>Accompagnement physique aux rendez-vous :</strong> Médecin, banque, assurances, opérateur téléphonie.</div>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                <div><strong>Assistance invalidité temporaire :</strong> accident, hospitalisation, convalescence pour maintenir vos droits à jour.</div>
              </li>
            </ul>
          </div>

        </div>
      </section>

      {/* Bloc 2 : Accompagnement après un décès */}
      <section className="bg-cream-200/60 border-y border-cream-300 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border-t-6 border-t-primary shadow-xl space-y-4">
              <span className="text-xs font-bold text-accent-dark uppercase tracking-widest bg-accent/20 px-3 py-1 rounded-full">
                Soutien délicat &amp; rigueur légale
              </span>
              <h3 className="text-2xl font-black text-primary">
                Démarches après la perte d'un proche
              </h3>
              <p className="text-sm text-slate-500">
                Flandre Exigence prend en charge l'ensemble des courriers, déclarations et résiliations obligatoires.
              </p>

              <ul className="space-y-3 text-sm text-slate-700 pt-2">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                  <div><strong>Répondre rapidement aux exigences administratives :</strong> respecter les délais stricts fixés par la loi.</div>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                  <div><strong>Mettre fin aux contrats et services en place :</strong> résiliation des abonnements, baux, assurances, téléphonie, énergie.</div>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                  <div><strong>Demande de prestations &amp; pensions :</strong> montage dossier de pension de réversion (régime de base et complémentaire), demande éventuel capital décès.</div>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                  <div><strong>Mettre en place de nouvelles aides :</strong> financières et matérielles pour le conjoint ou les proches survivants.</div>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                  <div><strong>Pallier l'éloignement géographique des enfants :</strong> soulager les familles qui ne peuvent être sur place au quotidien.</div>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-bold text-primary uppercase tracking-wider bg-white px-3 py-1 rounded-full border border-cream-300">
                Ne restez pas seul(e) face aux formalités
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-primary">
                Perdre un proche amène malheureusement à effectuer de nombreuses démarches pas toujours évidentes.
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Le deuil est un moment où l'on a besoin de recueillement et de paix, alors que les administrations exigent des dizaines de formalités urgentes.
              </p>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Forte de <strong>27 années d'expérience en cabinets d'avocats</strong>, je connais chaque procédure et vous accompagne pas à pas, avec une écoute bienveillante, délicate et confidentielle.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onOpenDevis('particulier')}
                  className="bg-primary hover:bg-primary-light text-white font-bold px-6 py-3.5 rounded-full text-sm shadow-md transition-all"
                >
                  Demander un accompagnement deuil
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Bloc 3 : Simulateur Fiscal */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <TaxSimulator onOpenDevis={onOpenDevis} />
      </section>

    </div>
  );
}
