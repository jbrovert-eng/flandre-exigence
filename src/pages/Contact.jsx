import React, { useState, useEffect } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  ShieldCheck,
  FileText
} from 'lucide-react';

export default function Contact({ defaultProfile = 'Particulier' }) {
  const [profile, setProfile] = useState(defaultProfile);
  const [nom, setNom] = useState('');
  const [tel, setTel] = useState('');
  const [email, setEmail] = useState('');
  const [commune, setCommune] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // Synchronise automatiquement le profil si le visiteur arrive depuis une page spécifique
  useEffect(() => {
    if (defaultProfile) {
      setProfile(defaultProfile);
    }
  }, [defaultProfile]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await fetch('/contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nom,
          tel,
          email,
          commune,
          profile,
          message,
          source: 'Page Contact'
        })
      });
    } catch (err) {
      console.warn('Envoi formulaire contact.php :', err);
    } finally {
      setLoading(false);
      setSubmitted(true);
    }
  };

  return (
    <div className="space-y-16 sm:space-y-20 py-8 sm:py-12">
      
      {/* En-tête */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl">
        <span className="text-xs font-extrabold text-accent-dark uppercase tracking-widest bg-accent/20 px-3.5 py-1.5 rounded-full">
          Une question ? Un devis ?
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-primary mt-4 tracking-tight">
          Contactez Émilie Blondel-Monborne
        </h1>
        <p className="text-base sm:text-lg text-slate-600 mt-4 leading-relaxed">
          Je suis à votre écoute pour échanger sur votre situation en toute confidentialité. Devis 100% gratuit et sans engagement.
        </p>
      </section>

      {/* Grille Contact & Formulaire */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Panneau Coordonnées directes */}
          <div className="lg:col-span-5 bg-primary text-white rounded-3xl p-6 sm:p-10 shadow-2xl flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-black text-white">Coordonnées Directes</h3>
                <p className="text-sm text-slate-300 mt-1 leading-relaxed">
                  N'hésitez pas à me joindre directement par téléphone pour une réponse immédiate.
                </p>
              </div>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-white/10 text-accent shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-slate-300 font-bold">Téléphone direct</div>
                    <a href="tel:0688355622" className="text-xl sm:text-2xl font-black text-accent hover:underline">
                      06 88 35 56 22
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-white/10 text-accent shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-slate-300 font-bold">Courriel</div>
                    <a href="mailto:contact@flandre-exigence.fr" className="text-sm sm:text-base font-bold text-white hover:text-accent transition-colors break-all">
                      contact@flandre-exigence.fr
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-white/10 text-accent shrink-0">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-slate-300 font-bold">Disponibilité</div>
                    <div className="text-sm sm:text-base font-semibold text-slate-100">
                      Du lundi au vendredi : 8h30 – 18h30
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-white/10 text-accent shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-slate-300 font-bold">Déplacements</div>
                    <div className="text-sm sm:text-base font-semibold text-slate-100">
                      Flandre Intérieure &amp; à distance
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4 pt-1">
                  <div className="p-3 rounded-2xl bg-white/10 text-accent shrink-0">
                    <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-slate-300 font-bold">Suivez-moi</div>
                    <a
                      href="https://www.facebook.com/profile.php?id=61570966355309"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm sm:text-base font-bold text-accent hover:underline mt-0.5"
                    >
                      <span>Retrouvez Flandre Exigence sur Facebook</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/10 p-5 rounded-2xl border border-white/15">
              <div className="flex items-center gap-2 text-accent font-extrabold text-sm mb-1">
                <ShieldCheck className="w-5 h-5 text-accent" />
                Devis 100% gratuit
              </div>
              <p className="text-xs text-slate-300 leading-relaxed m-0">
                Chaque prestation fait l'objet d'un cadrage précis sans engagement de durée.
              </p>
            </div>
          </div>

          {/* Formulaire de Contact */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-cream-300 shadow-xl">
            
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-20 h-20 bg-green-100 text-green-700 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle className="w-12 h-12" />
                </div>
                <h3 className="text-3xl font-black text-primary">Merci beaucoup {nom} !</h3>
                <p className="text-base text-slate-600 max-w-lg mx-auto leading-relaxed">
                  Votre message pour votre demande <strong>{profile}</strong> a bien été transmis à Émilie Blondel-Monborne. Vous serez recontacté(e) avec bienveillance au <strong>{tel}</strong> sous 24h ouvrées.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setMessage('');
                  }}
                  className="bg-cream-200 text-primary font-bold px-6 py-2.5 rounded-full text-sm hover:bg-cream-300"
                >
                  Envoyer une autre demande
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h3 className="text-2xl font-black text-primary">Formulaire de demande de devis</h3>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    Profil pré-sélectionné selon votre visite. Vous pouvez l'ajuster ci-dessous.
                  </p>
                </div>

                {/* Choix profil avec sélection dynamique */}
                <div>
                  <label className="block text-sm font-bold text-primary mb-2">
                    Vous êtes : <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      { key: 'Particulier', sub: '-50% Impôt' },
                      { key: 'Professionnel', sub: 'Artisan / TPE' },
                      { key: 'Commune / Mairie', sub: 'Permanence' }
                    ].map((item) => (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => setProfile(item.key)}
                        className={`py-3 px-3 rounded-2xl border-2 font-bold text-sm transition-all text-center ${
                          profile === item.key
                            ? 'border-accent bg-accent/20 text-primary-dark shadow-sm'
                            : 'border-cream-300 bg-cream-50 text-slate-600 hover:border-slate-400'
                        }`}
                      >
                        {item.key}
                        <span className="block text-[11px] text-accent-dark font-extrabold mt-0.5">
                          {item.sub}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-primary mb-1">
                      Nom et Prénom <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={nom}
                      onChange={(e) => setNom(e.target.value)}
                      placeholder="M./Mme..."
                      className="w-full px-4 py-3 rounded-xl border border-cream-300 focus:outline-none focus:ring-2 focus:ring-accent text-sm bg-cream-50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-primary mb-1">
                      Numéro de téléphone <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={tel}
                      onChange={(e) => setTel(e.target.value)}
                      placeholder="06 .. .. .. .."
                      className="w-full px-4 py-3 rounded-xl border border-cream-300 focus:outline-none focus:ring-2 focus:ring-accent text-sm bg-cream-50"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-primary mb-1">
                      Adresse email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nom@exemple.fr"
                      className="w-full px-4 py-3 rounded-xl border border-cream-300 focus:outline-none focus:ring-2 focus:ring-accent text-sm bg-cream-50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-primary mb-1">
                      Votre commune
                    </label>
                    <input
                      type="text"
                      value={commune}
                      onChange={(e) => setCommune(e.target.value)}
                      placeholder="Ex: Bailleul, Hazebrouck, Cassel..."
                      className="w-full px-4 py-3 rounded-xl border border-cream-300 focus:outline-none focus:ring-2 focus:ring-accent text-sm bg-cream-50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-primary mb-1">
                    Expliquez votre besoin ou démarche <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    rows="4"
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Précisez votre demande (aide retraite, déclaration impôts, formalités succession, renfort secrétariat entreprise, permanence municipale...)"
                    className="w-full px-4 py-3 rounded-xl border border-cream-300 focus:outline-none focus:ring-2 focus:ring-accent text-sm bg-cream-50 resize-y"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-primary-dark font-black py-4 px-8 rounded-full shadow-lg transition-transform hover:-translate-y-0.5 text-base disabled:opacity-60 cursor-pointer"
                >
                  {loading ? (
                    <span className="inline-flex items-center gap-2">
                      <span className="w-5 h-5 border-2 border-primary-dark border-t-transparent rounded-full animate-spin"></span>
                      Envoi en cours...
                    </span>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Envoyer ma demande de devis gratuit
                    </>
                  )}
                </button>

                <p className="text-xs text-center text-slate-500">
                  🔒 Données strictement confidentielles conformément au secret professionnel.
                </p>
              </form>
            )}

          </div>

        </div>
      </section>

    </div>
  );
}
