import React from 'react';
import {
  ShieldCheck,
  UserCheck,
  Lock,
  Percent,
  CheckCircle2,
  ArrowRight,
  Phone,
  FileText,
  Home as HomeIcon,
  Briefcase,
  Building2,
  Heart,
  Quote
} from 'lucide-react';
import TaxSimulator from '../components/TaxSimulator';
import FaqAccordion from '../components/FaqAccordion';

export default function Home({ setCurrentPage, onOpenDevis }) {
  const handleNav = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-16 sm:space-y-24">
      
      {/* 1. HERO SECTION */}
      <section className="pt-8 sm:pt-14 pb-12 sm:pb-16 bg-gradient-to-b from-amber-50/60 via-cream-100 to-cream-100 border-b border-cream-300/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Colonne texte Hero */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="inline-flex items-center gap-2 bg-white px-4 py-1.5 rounded-full border border-cream-300 shadow-xs text-xs sm:text-sm font-bold text-primary">
                <span className="w-2.5 h-2.5 bg-accent rounded-full animate-ping" />
                <span>Proximité &bull; Rigueur &bull; Écoute bienveillante</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-primary tracking-tight leading-[1.15]">
                Une relation de confiance pour{' '}
                <span className="relative whitespace-nowrap">
                  <span className="relative z-10 text-primary">simplifier</span>
                  <span className="absolute bottom-1 sm:bottom-2 left-0 right-0 h-3 sm:h-4 bg-accent/40 rounded-sm -rotate-1 z-0" />
                </span>{' '}
                votre administratif.
              </h1>

              <p className="text-base sm:text-lg lg:text-xl text-slate-600 leading-relaxed max-w-2xl">
                Après <strong>27 années d'exercice au sein de divers cabinets d'avocats</strong>, je mets mon exigence et mon humanité au service des <strong>particuliers</strong>, des <strong>professionnels</strong> et des <strong>communes</strong> en Flandre.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('profils-select');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-primary-dark font-extrabold px-6 py-3.5 rounded-full shadow-lg shadow-accent/25 hover:-translate-y-0.5 transition-all text-base"
                >
                  <span>Découvrir mes services</span>
                  <ArrowRight className="w-5 h-5" />
                </button>

                <button
                  type="button"
                  onClick={() => onOpenDevis()}
                  className="inline-flex items-center gap-2 bg-primary hover:bg-primary-light text-white font-extrabold px-6 py-3.5 rounded-full shadow-md hover:-translate-y-0.5 transition-all text-base"
                >
                  <FileText className="w-5 h-5 text-accent" />
                  <span>Me contacter / Devis</span>
                </button>
              </div>

              {/* Puces gages rapides */}
              <div className="pt-4 flex flex-wrap gap-y-2 gap-x-6 text-xs sm:text-sm text-slate-600 font-semibold border-t border-cream-300/80">
                <span className="flex items-center gap-1.5 text-primary">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  Devis 100% gratuit
                </span>
                <span className="flex items-center gap-1.5 text-primary">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  50% de crédit d'impôt (Particuliers)
                </span>
                <span className="flex items-center gap-1.5 text-primary">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  Déplacement à domicile en Flandre
                </span>
              </div>

            </div>

            {/* Colonne Visuel Portrait Hero */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative max-w-sm sm:max-w-md w-full">
                
                {/* Badge Services à la personne 50% flottant */}
                <div className="absolute -top-6 -right-4 sm:-right-6 z-20 w-24 h-24 sm:w-28 sm:h-28 bg-white rounded-full p-2 shadow-xl border border-cream-300" title="50% de crédit d'impôt Services à la personne">
                  <img
                    src="/assets/images/badge-services-personne.png"
                    alt="Badge officiel Services à la personne 50% réduction ou crédit d'impôt"
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Cadre photo */}
                <div className="bg-white p-3 sm:p-4 rounded-3xl shadow-2xl border border-cream-300 relative">
                  <div className="aspect-4/5 rounded-2xl overflow-hidden bg-slate-200">
                    <img
                      src="/assets/images/emilie-portrait.jpg"
                      alt="Portrait d'Émilie Blondel-Monborne, fondatrice de Flandre Exigence"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>

                  {/* Citation flottante */}
                  <div className="mt-3 bg-primary text-white p-3.5 sm:p-4 rounded-xl shadow-md flex items-center gap-3">
                    <Quote className="w-6 h-6 text-accent shrink-0" />
                    <p className="text-xs sm:text-sm font-semibold italic text-slate-100 leading-snug m-0">
                      « Et si on remettait de l'humain au cœur de votre quotidien ? »
                    </p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. BANDEAU DE RÉASSURANCE */}
      <section className="bg-white border-y border-cream-300 py-8 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            
            <div className="flex items-start gap-3.5">
              <div className="p-3 rounded-2xl bg-accent/20 text-primary-dark shrink-0">
                <ShieldCheck className="w-6 h-6 text-accent-dark" />
              </div>
              <div>
                <h4 className="font-bold text-base text-primary">27 ans d'expertise</h4>
                <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                  Rigueur professionnelle forgée au sein de divers cabinets d'avocats.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="p-3 rounded-2xl bg-accent/20 text-primary-dark shrink-0">
                <UserCheck className="w-6 h-6 text-accent-dark" />
              </div>
              <div>
                <h4 className="font-bold text-base text-primary">Interlocuteur unique</h4>
                <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                  Un contact direct, disponible et bienveillant, sans standard impersonnel.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="p-3 rounded-2xl bg-accent/20 text-primary-dark shrink-0">
                <Lock className="w-6 h-6 text-accent-dark" />
              </div>
              <div>
                <h4 className="font-bold text-base text-primary">Confidentialité totale</h4>
                <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                  Le respect absolu du secret professionnel sur tous vos dossiers.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="p-3 rounded-2xl bg-sage/25 text-sage-dark shrink-0">
                <Percent className="w-6 h-6 text-sage-dark" />
              </div>
              <div>
                <h4 className="font-bold text-base text-primary">Crédit d'impôt 50 %</h4>
                <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                  Déclaration officielle Services à la personne pour les particuliers.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. SÉLECTEUR DE PROFIL : 3 CARTES AVEC NAVIGATION COMPLETE */}
      <section id="profils-select" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs font-extrabold text-accent-dark uppercase tracking-widest bg-accent/15 px-3 py-1 rounded-full">
            Des formules adaptées à chacun
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-primary mt-3">
            Sélectionnez votre situation
          </h2>
          <p className="text-slate-600 text-base sm:text-lg mt-2">
            Chaque accompagnement est unique. Cliquez sur votre profil pour découvrir l'offre qui vous correspond.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Carte 1 : Particulier */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-cream-300 hover:border-accent shadow-lg hover:shadow-2xl transition-all flex flex-col relative group">
            <span className="absolute top-5 right-5 text-xs font-black bg-accent/20 text-accent-dark px-2.5 py-1 rounded-full">
              -50% d'impôt
            </span>
            <div className="w-14 h-14 rounded-2xl bg-cream-200 text-primary flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
              <HomeIcon className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-2xl font-black text-primary mb-2">
              Vous êtes un Particulier
            </h3>
            <p className="text-sm text-slate-500 mb-6 min-h-[48px]">
              Séniors, familles, personnes actives, convalescentes, ayant besoin d'aide dans les démarches du quotidien.
            </p>
            <ul className="space-y-3 text-sm text-slate-700 mb-8 flex-grow">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                <span>Maintien à domicile &amp; visite hebdomadaire</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                <span>Accompagnement aux rendez-vous</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                <span>Impôts, dossiers retraite, démarches ANTS, dossier d'aides financières ANAH, carte d'identité, passeport, dossier MDPH, déclaration URSSAF chèques CESU, suivi de factures et paiements, etc…</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                <span>Accompagnement après le décès d'un proche (pension de réversion)</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                <span>Livraison de courses, médicaments, etc…</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                <span>Accompagnement / conduite personnes présentant une invalidité temporaire</span>
              </li>
            </ul>
            <button
              type="button"
              onClick={() => handleNav('particuliers')}
              className="w-full inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-primary-dark font-extrabold py-3.5 px-4 rounded-full shadow-md hover:-translate-y-0.5 transition-all text-sm"
            >
              <span>Découvrir l'offre Particuliers</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Carte 2 : Professionnel */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-cream-300 hover:border-primary shadow-lg hover:shadow-2xl transition-all flex flex-col relative group">
            <span className="absolute top-5 right-5 text-xs font-black bg-primary/10 text-primary px-2.5 py-1 rounded-full">
              0€ de charge
            </span>
            <div className="w-14 h-14 rounded-2xl bg-cream-200 text-primary flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
              <Briefcase className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-2xl font-black text-primary mb-2">
              Vous êtes un Professionnel
            </h3>
            <p className="text-sm text-slate-500 mb-6 min-h-[48px]">
              Artisans, indépendants, professions libérales et chefs de TPE submergés par le volet administratif.
            </p>
            <ul className="space-y-3 text-sm text-slate-700 mb-8 flex-grow">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                <span>Facturation, devis &amp; relances clients</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                <span>Accroissement temporaire d'activité</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                <span>Remplacement maladie ou congé d'un salarié</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                <span>Facturation au temps passé, sans engagement</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                <span>Déductible à 100% en charges d'exploitation</span>
              </li>
            </ul>
            <button
              type="button"
              onClick={() => handleNav('professionnels')}
              className="w-full inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-light text-white font-extrabold py-3.5 px-4 rounded-full shadow-md hover:-translate-y-0.5 transition-all text-sm"
            >
              <span>Découvrir l'offre Professionnels</span>
              <ArrowRight className="w-4 h-4 text-accent" />
            </button>
          </div>

          {/* Carte 3 : Collectivité / Mairie */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-sage-border hover:border-sage-dark shadow-lg hover:shadow-2xl transition-all flex flex-col relative group">
            <span className="absolute top-5 right-5 text-xs font-black bg-sage/20 text-sage-dark px-2.5 py-1 rounded-full">
              Service public
            </span>
            <div className="w-14 h-14 rounded-2xl bg-sage-light text-sage-dark flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
              <Building2 className="w-7 h-7 text-sage-dark" />
            </div>
            <h3 className="text-2xl font-black text-primary mb-2">
              Vous êtes une Mairie
            </h3>
            <p className="text-sm text-slate-500 mb-6 min-h-[48px]">
              Élus locaux et DGS soucieux de maintenir un lien de proximité et lutter contre la fracture numérique.
            </p>
            <ul className="space-y-3 text-sm text-slate-700 mb-8 flex-grow">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-sage-dark shrink-0 mt-0.5" />
                <span>Permanence administrative dans votre mairie</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-sage-dark shrink-0 mt-0.5" />
                <span>Aide directe face à la dématérialisation</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-sage-dark shrink-0 mt-0.5" />
                <span>Décharge des agents municipaux d'accueil</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-sage-dark shrink-0 mt-0.5" />
                <span>Sans gestion de personnel pour la commune</span>
              </li>
            </ul>
            <button
              type="button"
              onClick={() => handleNav('collectivites')}
              className="w-full inline-flex items-center justify-center gap-2 bg-sage-dark hover:bg-slate-800 text-white font-extrabold py-3.5 px-4 rounded-full shadow-md hover:-translate-y-0.5 transition-all text-sm"
            >
              <span>Découvrir l'offre Communes</span>
              <ArrowRight className="w-4 h-4 text-accent" />
            </button>
          </div>

        </div>
      </section>

      {/* 4. SIMULATEUR / COMPARATEUR FISCAL 50% */}
      <section id="comparateur" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <TaxSimulator onOpenDevis={onOpenDevis} />
      </section>

      {/* 5. APERÇU "QUI SUIS-JE ?" */}
      <section className="bg-cream-200/70 border-y border-cream-300 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative max-w-sm w-full">
                <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-3/4">
                  <img
                    src="/assets/images/emilie-portrait.jpg"
                    alt="Émilie Blondel-Monborne"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs font-extrabold text-accent-dark uppercase tracking-widest bg-accent/20 px-3 py-1 rounded-full">
                À propos de votre interlocutrice
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-primary">
                Bonjour, je suis Émilie Blondel-Monborne
              </h2>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                Après avoir exercé pendant <strong>27 années au sein de divers cabinets d'avocats</strong>, j'ai souhaité mettre directement mes compétences et mes qualités humaines au service des habitants et entrepreneurs de Flandre.
              </p>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Pourquoi le nom <strong>« Flandre Exigence »</strong> ? Tout simplement parce que j'ai à cœur de vous offrir une prestation de qualité : une rigueur sans faille dans le traitement des dossiers, associée à une écoute bienveillante et chaleureuse.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <span className="inline-flex items-center gap-1.5 bg-white border border-cream-300 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold text-primary shadow-xs">
                  <Heart className="w-4 h-4 text-accent-dark" />
                  Écoute &amp; Bienveillance
                </span>
                <span className="inline-flex items-center gap-1.5 bg-white border border-cream-300 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold text-primary shadow-xs">
                  <Lock className="w-4 h-4 text-accent-dark" />
                  Confidentialité stricte
                </span>
                <span className="inline-flex items-center gap-1.5 bg-white border border-cream-300 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold text-primary shadow-xs">
                  <ShieldCheck className="w-4 h-4 text-accent-dark" />
                  Professionnalisme rassurant
                </span>
              </div>

              <div className="pt-4 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => handleNav('qui-suis-je')}
                  className="bg-primary hover:bg-primary-light text-white font-bold px-6 py-3 rounded-full text-sm transition-all"
                >
                  Découvrir mon parcours complet
                </button>
                <a
                  href="tel:0688355622"
                  className="inline-flex items-center gap-2 bg-white border-2 border-primary text-primary px-5 py-3 rounded-full font-bold text-sm hover:bg-cream-100 transition-all"
                >
                  <Phone className="w-4 h-4 text-accent" />
                  06 88 35 56 22
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. FAQ ACCORDÉON */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-extrabold text-accent-dark uppercase tracking-widest bg-accent/15 px-3 py-1 rounded-full">
            Réponses Claires
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-primary mt-3">
            Foire aux questions
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Tout ce qu'il faut savoir pour démarrer un accompagnement serein et sans surprise.
          </p>
        </div>

        <FaqAccordion />
      </section>

    </div>
  );
}
