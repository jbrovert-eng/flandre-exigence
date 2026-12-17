import React from 'react';
import {
  Heart,
  Lock,
  ShieldCheck,
  MapPin,
  CheckCircle2,
  Phone,
  Mail,
  Award
} from 'lucide-react';

export default function QuiSuisJe({ onOpenDevis }) {
  return (
    <div className="space-y-16 sm:space-y-20 py-8 sm:py-12">
      
      {/* En-tête */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl">
        <span className="text-xs font-extrabold text-accent-dark uppercase tracking-widest bg-accent/20 px-3.5 py-1.5 rounded-full">
          Une professionnelle engagée à vos côtés
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-primary mt-4 tracking-tight">
          Qui suis-je ? &bull; Émilie Blondel-Monborne
        </h1>
        <p className="text-base sm:text-lg text-slate-600 mt-4 leading-relaxed">
          « Après avoir exercé 27 années au sein de divers Cabinets d'Avocats, je souhaite aujourd'hui mettre mes qualités humaines et professionnelles à votre service. »
        </p>
      </section>

      {/* Portrait & Histoire */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            <span className="text-xs font-bold text-accent-dark uppercase tracking-wider bg-accent/15 px-3 py-1 rounded-full">
              L'histoire de Flandre Exigence
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-primary">
              Pourquoi le nom « Flandre Exigence » ?
            </h2>
            <p className="text-primary font-handwriting font-bold text-xl sm:text-2xl italic leading-relaxed">
              « Tout simplement, parce que j'ai à cœur de vous offrir une prestation de qualité. »
            </p>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Mon parcours en cabinets d'avocats m'a enseigné le sens aigu du détail, la rigueur, la maîtrise absolue de la syntaxe juridique, la vigilance face aux délais et la stricte confidentialité.
            </p>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              En fondant <strong>Flandre Exigence</strong>, j'ai voulu mettre cette même excellence au service des réalités de notre région : simplifier les démarches du particulier, favoriser le maintien à domicile de nos séniors, décharger les artisans de leurs formalités nocturnes, et aider nos mairies à maintenir le lien de proximité.
            </p>
          </div>

        </div>
      </section>

      {/* Pour qui ? */}
      <section className="bg-cream-200/60 border-y border-cream-300 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold text-accent-dark uppercase tracking-wider bg-accent/20 px-3 py-1 rounded-full">
              Mission &amp; Publics
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-primary mt-3">
              Pour qui intervient Flandre Exigence ?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-300 shadow-md">
              <h3 className="text-xl font-black text-primary mb-3 flex items-center gap-2">
                <span className="w-3 h-3 bg-accent rounded-full"></span>
                LE PARTICULIER
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Qui rencontre des difficultés dans ses démarches administratives au quotidien, se sent perdu, dépassé, ou manque tout simplement de temps. Celui qui souhaite être accompagné afin d'être rassuré. Celui qui n'a pas le temps matériel suffisant à offrir à un parent et souhaite être épaulé dans la gestion de celui-ci au quotidien.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-300 shadow-md">
              <h3 className="text-xl font-black text-primary mb-3 flex items-center gap-2">
                <span className="w-3 h-3 bg-primary rounded-full"></span>
                LE PROFESSIONNEL
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Artisans, indépendants, professions libérales et chefs d'entreprise qui souhaitent se libérer du temps, gagner en productivité et optimiser leur rentabilité sans contrainte d'embauche.
              </p>
            </div>

          </div>

          {/* 3 Valeurs cardinales */}
          <div className="mt-12 text-center">
            <p className="text-base sm:text-lg font-bold text-primary mb-6">
              « Je vous accompagne pas à pas, avec Écoute, Bienveillance et Confidentialité. »
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="bg-white px-5 py-3 rounded-2xl shadow-xs border border-cream-300 flex items-center gap-2 font-bold text-sm text-primary">
                <Heart className="w-5 h-5 text-accent-dark" />
                <span>Écoute attentive</span>
              </div>
              <div className="bg-white px-5 py-3 rounded-2xl shadow-xs border border-cream-300 flex items-center gap-2 font-bold text-sm text-primary">
                <Award className="w-5 h-5 text-accent-dark" />
                <span>Bienveillance humaine</span>
              </div>
              <div className="bg-white px-5 py-3 rounded-2xl shadow-xs border border-cream-300 flex items-center gap-2 font-bold text-sm text-primary">
                <Lock className="w-5 h-5 text-accent-dark" />
                <span>Confidentialité absolue</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Secteur géographique */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-cream-300 shadow-lg text-center max-w-3xl mx-auto space-y-4">
          <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mx-auto text-accent-dark">
            <MapPin className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-black text-primary">Zone d'intervention</h3>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Je me déplace directement à votre domicile ou dans vos locaux sur toute la <strong>Flandre Intérieure</strong>.
          </p>
          <div className="py-2">
            <img
              src="/assets/images/carte-flandre-interieure.jpg"
              alt="Carte des communes de Flandre Intérieure couvertes par Flandre Exigence"
              className="w-full max-w-2xl mx-auto rounded-2xl border border-cream-200 shadow-xs"
            />
          </div>
          <p className="text-xs text-slate-500">
            Accompagnement à distance également disponible pour vos téléprocédures et secrétariat partout en France.
          </p>
          <div className="pt-4 flex flex-wrap justify-center gap-4">
            <a
              href="tel:0688355622"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary-light text-white font-bold px-6 py-3 rounded-full text-sm transition-all shadow-md"
            >
              <Phone className="w-4 h-4 text-accent" />
              06 88 35 56 22
            </a>
            <button
              onClick={() => onOpenDevis()}
              className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-primary-dark font-extrabold px-6 py-3 rounded-full text-sm transition-all shadow-md"
            >
              Demander un devis gratuit
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
