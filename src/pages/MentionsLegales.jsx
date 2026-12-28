import React from 'react';
import {
  Building2,
  Server,
  FileText,
  Lock,
  ShieldCheck,
  ArrowLeft,
  Phone,
  Mail
} from 'lucide-react';

export default function MentionsLegales({ setCurrentPage }) {
  return (
    <div className="space-y-12 py-8 sm:py-12">
      {/* En-tête */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => {
            if (setCurrentPage) {
              setCurrentPage('accueil');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-primary hover:text-accent-dark mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Retour à l'accueil</span>
        </button>

        <div className="text-center space-y-3">
          <span className="text-xs font-extrabold text-accent-dark uppercase tracking-widest bg-accent/20 px-3.5 py-1.5 rounded-full">
            Informations Légales &amp; RGPD
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-primary tracking-tight pt-2">
            Mentions Légales
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Conformément aux dispositions des articles 6-III et 19 de la Loi n° 2004-575 du 21 juin 2004 pour la Confiance dans l'économie numérique (LCEN), voici les informations légales relatives au site <strong>flandre-exigence.fr</strong>.
          </p>
        </div>
      </section>

      {/* Contenu structuré */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* 1. Éditeur du site */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-300 shadow-md space-y-4">
          <div className="flex items-center gap-3 border-b border-cream-200 pb-4">
            <div className="p-2.5 rounded-2xl bg-accent/20 text-accent-dark shrink-0">
              <Building2 className="w-6 h-6" />
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-primary">
              1. Éditeur du site
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm sm:text-base text-slate-700 pt-1">
            <div>
              <span className="block text-xs font-bold uppercase tracking-wider text-slate-400">Dénomination sociale</span>
              <strong className="text-primary">FLANDRE EXIGENCE</strong>
              <span className="block text-xs text-slate-500">Nom commercial : Flandre Exigence – Une relation de confiance</span>
            </div>

            <div>
              <span className="block text-xs font-bold uppercase tracking-wider text-slate-400">Forme juridique &amp; Capital</span>
              <span>SASU (Société par actions simplifiée unipersonnelle) au capital de <strong>1 000,00 €</strong></span>
            </div>

            <div>
              <span className="block text-xs font-bold uppercase tracking-wider text-slate-400">Siège social</span>
              <span>1292 Impasse du Gîte, 59190 Hondeghem, France</span>
            </div>

            <div>
              <span className="block text-xs font-bold uppercase tracking-wider text-slate-400">Présidente &amp; Directrice de la publication</span>
              <strong className="text-primary">Émilie Blondel-Monborne</strong>
            </div>

            <div>
              <span className="block text-xs font-bold uppercase tracking-wider text-slate-400">Immatriculation &amp; Identifiants</span>
              <ul className="space-y-0.5 text-sm">
                <li><strong>SIREN :</strong> 999 650 963</li>
                <li><strong>SIRET (Siège) :</strong> 999 650 963 00013</li>
                <li><strong>RCS :</strong> 999 650 963 R.C.S. Dunkerque</li>
                <li><strong>Code NAF / APE :</strong> 82.11Z (Services administratifs combinés de bureau)</li>
              </ul>
            </div>

            <div>
              <span className="block text-xs font-bold uppercase tracking-wider text-slate-400">TVA &amp; Contact</span>
              <ul className="space-y-1 text-sm">
                <li><strong>N° TVA intracommunautaire :</strong> FR21999650963</li>
                <li className="flex items-center gap-1.5 pt-1">
                  <Phone className="w-4 h-4 text-accent-dark shrink-0" />
                  <a href="tel:0688355622" className="font-bold text-primary hover:underline">06 88 35 56 22</a>
                </li>
                <li className="flex items-center gap-1.5">
                  <Mail className="w-4 h-4 text-accent-dark shrink-0" />
                  <a href="mailto:contact@flandre-exigence.fr" className="font-bold text-primary hover:underline break-all">contact@flandre-exigence.fr</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-cream-100 rounded-2xl p-4 border border-cream-300 text-xs sm:text-sm text-slate-700 mt-2">
            <strong>Déclaration Services à la Personne :</strong> FLANDRE EXIGENCE est déclarée Services à la Personne auprès des services de l'État, ouvrant droit pour les particuliers à un crédit ou une réduction d'impôt de 50 % sur les prestations éligibles effectuées à domicile (article 199 sexdecies du Code général des impôts).
          </div>
        </div>

        {/* 2. Hébergement */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-300 shadow-md space-y-4">
          <div className="flex items-center gap-3 border-b border-cream-200 pb-4">
            <div className="p-2.5 rounded-2xl bg-accent/20 text-accent-dark shrink-0">
              <Server className="w-6 h-6" />
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-primary">
              2. Hébergement du site
            </h2>
          </div>

          <div className="text-sm sm:text-base text-slate-700 space-y-1.5 leading-relaxed">
            <p>Le site <strong>flandre-exigence.fr</strong> est hébergé par :</p>
            <p className="font-bold text-primary">OVH SAS</p>
            <p>Société par actions simplifiée au capital de 10 174 560 €</p>
            <p>RCS Lille Métropole 424 761 419 00045 &bull; Code APE 2620Z &bull; N° TVA : FR 22 424 761 419</p>
            <p><strong>Siège social :</strong> 2 rue Kellermann, 59100 Roubaix, France</p>
            <p><strong>Téléphone :</strong> 1007 &bull; <strong>Site web :</strong> <a href="https://www.ovhcloud.com/fr/" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold underline hover:text-accent-dark">www.ovhcloud.com</a></p>
          </div>
        </div>

        {/* 3. Propriété intellectuelle */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-300 shadow-md space-y-4">
          <div className="flex items-center gap-3 border-b border-cream-200 pb-4">
            <div className="p-2.5 rounded-2xl bg-accent/20 text-accent-dark shrink-0">
              <FileText className="w-6 h-6" />
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-primary">
              3. Propriété intellectuelle
            </h2>
          </div>

          <div className="text-sm sm:text-base text-slate-700 space-y-3 leading-relaxed">
            <p>
              L'ensemble des éléments composant le site <strong>flandre-exigence.fr</strong> (textes, présentations, charte graphique, logo, photographies, icônes et illustrations) est la propriété exclusive de la société <strong>FLANDRE EXIGENCE</strong> ou fait l'objet d'une autorisation d'utilisation régulière.
            </p>
            <p>
              Toute reproduction, représentation, modification, publication ou adaptation, totale ou partielle, de ces éléments, quel que soit le moyen ou le procédé utilisé, est interdite sans l'autorisation écrite préalable de FLANDRE EXIGENCE, conformément aux dispositions du Code de la propriété intellectuelle.
            </p>
          </div>
        </div>

        {/* 4. Protection des données personnelles (RGPD) & Cookies */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-300 shadow-md space-y-4">
          <div className="flex items-center gap-3 border-b border-cream-200 pb-4">
            <div className="p-2.5 rounded-2xl bg-accent/20 text-accent-dark shrink-0">
              <Lock className="w-6 h-6" />
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-primary">
              4. Protection des données personnelles (RGPD) &amp; Cookies
            </h2>
          </div>

          <div className="text-sm sm:text-base text-slate-700 space-y-3 leading-relaxed">
            <p>
              <strong>Responsable du traitement :</strong> SASU FLANDRE EXIGENCE, représentée par Émilie Blondel-Monborne (1292 Impasse du Gîte, 59190 Hondeghem).
            </p>
            <p>
              <strong>Finalité et données collectées :</strong> Les informations recueillies via les formulaires de contact et de demande de devis (nom, prénom, numéro de téléphone, adresse e-mail, commune, profil et description du besoin) sont strictement nécessaires pour répondre à vos demandes, établir un devis personnalisé et assurer le suivi de la relation client.
            </p>
            <p>
              <strong>Confidentialité et durée de conservation :</strong> Vos données personnelles sont traitées dans la plus stricte confidentialité. Elles ne sont jamais vendues, louées ni cédées à des tiers. Elles sont conservées pendant la durée strictement nécessaire au traitement de votre demande (et au maximum 3 ans à compter du dernier contact pour les demandes de devis sans suite, ou selon les obligations légales et comptables pour les clients).
            </p>
            <p>
              <strong>Vos droits :</strong> Conformément au Règlement Général sur la Protection des Données (RGPD – UE 2016/679) et à la loi Informatique et Libertés modifiée, vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation et d'opposition au traitement de vos données. Pour exercer ces droits, contactez-nous à <a href="mailto:contact@flandre-exigence.fr" className="font-bold text-primary underline">contact@flandre-exigence.fr</a> ou par courrier postal au siège social. En cas de difficulté, vous avez la possibilité d'introduire une réclamation auprès de la CNIL (<a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer" className="underline">www.cnil.fr</a>).
            </p>
            <p>
              <strong>Cookies :</strong> Le site <strong>flandre-exigence.fr</strong> ne dépose aucun cookie publicitaire, de profilage ou de mesure d'audience tiers nécessitant un recueil de consentement.
            </p>
          </div>
        </div>

        {/* 5. Nature des prestations, Médiation & Droit applicable */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-300 shadow-md space-y-4">
          <div className="flex items-center gap-3 border-b border-cream-200 pb-4">
            <div className="p-2.5 rounded-2xl bg-accent/20 text-accent-dark shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-primary">
              5. Responsabilité, Médiation &amp; Droit applicable
            </h2>
          </div>

          <div className="text-sm sm:text-base text-slate-700 space-y-3 leading-relaxed">
            <p>
              <strong>Nature de l'activité :</strong> FLANDRE EXIGENCE réalise des prestations d'assistance, d'organisation et de soutien administratif courant auprès des particuliers, des professionnels et des collectivités. Ces prestations ne constituent pas des actes de conseil juridique ou de représentation en justice réservés aux professions réglementées du droit.
            </p>
            <p>
              <strong>Médiation de la consommation :</strong> Conformément aux articles L.612-1 et suivants du Code de la consommation, en cas de litige non résolu à l'amiable après réclamation écrite adressée à <a href="mailto:contact@flandre-exigence.fr" className="font-bold text-primary underline">contact@flandre-exigence.fr</a>, tout client consommateur (particulier) a la faculté de recourir gratuitement à un médiateur de la consommation en vue d'une résolution amiable.
            </p>
            <p>
              <strong>Droit applicable :</strong> Le présent site et ses mentions légales sont soumis au droit français.
            </p>
          </div>
        </div>

      </section>
    </div>
  );
}
