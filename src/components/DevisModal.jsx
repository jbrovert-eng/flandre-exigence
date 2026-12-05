import React, { useState, useEffect } from 'react';
import { X, CheckCircle, Send, ShieldCheck } from 'lucide-react';

export default function DevisModal({ isOpen, onClose, initialProfile = 'particulier' }) {
  const [profile, setProfile] = useState(initialProfile);
  const [nom, setNom] = useState('');
  const [tel, setTel] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // Synchronisation dynamique dès que le profil ou l'ouverture change
  useEffect(() => {
    if (initialProfile) {
      setProfile(initialProfile);
    }
  }, [initialProfile, isOpen]);

  if (!isOpen) return null;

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
          profile: getProfileDisplayName(),
          message,
          source: 'Modal Devis'
        })
      });
    } catch (err) {
      console.warn('Envoi formulaire contact.php :', err);
    } finally {
      setLoading(false);
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        onClose();
      }, 5000);
    }
  };

  const getProfileDisplayName = () => {
    if (profile === 'professionnel') return 'Professionnel';
    if (profile === 'mairie') return 'Commune / Mairie';
    return 'Particulier';
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary-dark/65 backdrop-blur-xs animate-in fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-devis-title"
    >
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto border border-cream-300">
        
        {/* Bouton fermeture */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-cream-200 hover:bg-slate-200 text-primary transition-colors focus:outline-none"
          aria-label="Fermer la fenêtre de devis"
        >
          <X className="w-5 h-5" />
        </button>

        {isSubmitted ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-green-100 text-green-700 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-primary mb-2">Demande bien reçue !</h3>
            <p className="text-slate-600 mb-4 leading-relaxed">
              Merci <strong>{nom || 'M./Mme'}</strong>. Émilie Blondel-Monborne prend connaissance de votre besoin pour votre profil <em>{getProfileDisplayName()}</em> et vous recontactera sous 24h ouvrées au <strong>{tel}</strong>.
            </p>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-primary bg-accent/20 px-3 py-1.5 rounded-full">
              <ShieldCheck className="w-4 h-4 text-accent-dark" />
              Devis 100% gratuit et sans engagement
            </div>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <span className="text-xs font-bold text-accent-dark uppercase tracking-wider bg-accent/15 px-3 py-1 rounded-full">
                Devis gratuit sans engagement
              </span>
              <h3 id="modal-devis-title" className="text-2xl font-extrabold text-primary mt-2">
                Demander votre devis personnalisé
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Émilie vous répond avec bienveillance et adapte son intervention à votre situation.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Choix profil pré-sélectionné dynamiquement */}
              <div>
                <label className="block text-sm font-bold text-primary mb-1.5">
                  Votre profil sélectionné :
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setProfile('particulier')}
                    className={`py-2 px-2 text-xs font-bold rounded-xl border-2 transition-all ${
                      profile === 'particulier'
                        ? 'border-accent bg-accent/20 text-primary-dark shadow-xs'
                        : 'border-cream-300 bg-white text-slate-600 hover:border-slate-400'
                    }`}
                  >
                    Particulier (-50%)
                  </button>
                  <button
                    type="button"
                    onClick={() => setProfile('professionnel')}
                    className={`py-2 px-2 text-xs font-bold rounded-xl border-2 transition-all ${
                      profile === 'professionnel'
                        ? 'border-accent bg-accent/20 text-primary-dark shadow-xs'
                        : 'border-cream-300 bg-white text-slate-600 hover:border-slate-400'
                    }`}
                  >
                    Professionnel
                  </button>
                  <button
                    type="button"
                    onClick={() => setProfile('mairie')}
                    className={`py-2 px-2 text-xs font-bold rounded-xl border-2 transition-all ${
                      profile === 'mairie'
                        ? 'border-sage-dark bg-sage/25 text-sage-dark shadow-xs'
                        : 'border-cream-300 bg-white text-slate-600 hover:border-slate-400'
                    }`}
                  >
                    Mairie / CCAS
                  </button>
                </div>
              </div>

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
                  className="w-full px-3.5 py-2.5 rounded-xl border border-cream-300 focus:outline-none focus:ring-2 focus:ring-accent text-sm bg-cream-50"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-bold text-primary mb-1">
                    Téléphone <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={tel}
                    onChange={(e) => setTel(e.target.value)}
                    placeholder="06 .. .. .. .."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-cream-300 focus:outline-none focus:ring-2 focus:ring-accent text-sm bg-cream-50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-primary mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nom@exemple.fr"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-cream-300 focus:outline-none focus:ring-2 focus:ring-accent text-sm bg-cream-50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-primary mb-1">
                  En quoi puis-je vous aider ?
                </label>
                <textarea
                  rows="3"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Précisez vos démarches (déclaration impôts, deuil, retraite, classement pro, permanence en mairie...)"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-cream-300 focus:outline-none focus:ring-2 focus:ring-accent text-sm bg-cream-50 resize-y"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-primary-dark font-extrabold py-3.5 px-6 rounded-full shadow-lg transition-transform hover:-translate-y-0.5 disabled:opacity-60 cursor-pointer"
              >
                {loading ? (
                  <span className="inline-flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-primary-dark border-t-transparent rounded-full animate-spin"></span>
                    Envoi en cours...
                  </span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Recevoir mon devis gratuit
                  </>
                )}
              </button>

              <p className="text-[11px] text-center text-slate-500 mt-2">
                🔒 Vos informations sont confidentielles et ne seront jamais partagées.
              </p>
            </form>
          </>
        )}

      </div>
    </div>
  );
}
