import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: "Comment fonctionne concrètement le crédit d'impôt de 50 % ?",
      a: "En tant que particulier, vous bénéficiez d'une réduction ou d'un crédit d'impôt de 50 % sur l'ensemble de mes prestations à domicile grâce au statut agréé Services à la Personne. Si vous payez 100 €, 50 € sont déduits de votre impôt ou remboursés par virement bancaire du Trésor Public si vous n'êtes pas imposable. Une attestation fiscale annuelle simplifiée vous est fournie en début d'année."
    },
    {
      q: "Vous déplacez-vous à domicile en Flandre ou travaillez-vous à distance ?",
      a: "Les deux formules sont possibles selon vos préférences ! Je me déplace volontiers à votre domicile sur toute la Flandre Intérieure (Bailleul, Hazebrouck, Cassel, Steenvoorde...) et la Flandre Maritime (Dunkerque, Bergues, Wormhout...). Pour les professionnels ou les démarches en ligne urgentes, nous pouvons également travailler à distance en toute sécurité."
    },
    {
      q: "Y a-t-il un engagement de durée ou un forfait obligatoire ?",
      a: "Non, aucun engagement imposé. Vous pouvez me solliciter pour une mission ponctuelle (déclaration d'impôts, dossier après un deuil, remplacement maladie) ou pour un accompagnement régulier (hebdomadaire ou mensuel). Vous gardez une totale maîtrise de votre budget."
    },
    {
      q: "Comment garantissez-vous la confidentialité de mes papiers et données personnelles ?",
      a: "Avec 27 années d'exercice au sein de divers cabinets d'avocats, le secret professionnel et la discrétion sont une seconde nature. Vos documents, identifiants et dossiers sont traités dans le respect le plus strict des règles de confidentialité et de sécurité."
    },
    {
      q: "Comment se déroule le premier contact pour établir le devis gratuit ?",
      a: "Il suffit de m'appeler directement au 06 88 35 56 22 ou de m'envoyer un message via le formulaire. Nous faisons un premier point bienveillant sur vos besoins, puis je vous transmets un devis clair et transparent, 100% gratuit et sans engagement."
    }
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-3">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            className={`border rounded-2xl overflow-hidden transition-all bg-white shadow-xs ${
              isOpen ? 'border-accent shadow-md' : 'border-cream-300 hover:border-slate-300'
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              className="w-full flex items-center justify-between text-left p-5 font-bold text-primary text-base sm:text-lg gap-4 focus:outline-none"
              aria-expanded={isOpen}
            >
              <span>{faq.q}</span>
              <ChevronDown
                className={`w-5 h-5 text-accent shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-primary' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-5 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-cream-200 pt-3">
                {faq.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
