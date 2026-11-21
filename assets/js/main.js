/**
 * FLANDRE EXIGENCE - Script Principal
 * Fonctions d'accessibilité (zoom texte, contraste), simulateur fiscal,
 * menu mobile, accordéon FAQ, et gestion du devis / contact.
 */

document.addEventListener('DOMContentLoaded', () => {
  // -------------------------------------------------------------
  // 1. Outils d'accessibilité (Zoom de texte & Contraste Senior)
  // -------------------------------------------------------------
  const a11yBtns = document.querySelectorAll('.a11y-zoom-btn');
  const contrastBtn = document.getElementById('toggle-contrast-btn');
  const body = document.body;

  // Restaurer les préférences utilisateur enregistrées
  const savedZoom = localStorage.getItem('fe_text_zoom') || 'normal';
  if (savedZoom === 'large') {
    body.classList.add('text-zoom-large');
  } else if (savedZoom === 'xlarge') {
    body.classList.add('text-zoom-xlarge');
  }
  updateZoomButtons(savedZoom);

  const savedContrast = localStorage.getItem('fe_contrast') === 'true';
  if (savedContrast) {
    body.classList.add('high-contrast');
    if (contrastBtn) contrastBtn.classList.add('active');
  }

  // Événements zoom
  a11yBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const zoomLevel = btn.dataset.zoom;
      body.classList.remove('text-zoom-large', 'text-zoom-xlarge');
      
      if (zoomLevel === 'large') {
        body.classList.add('text-zoom-large');
      } else if (zoomLevel === 'xlarge') {
        body.classList.add('text-zoom-xlarge');
      }
      
      localStorage.setItem('fe_text_zoom', zoomLevel);
      updateZoomButtons(zoomLevel);
    });
  });

  function updateZoomButtons(activeZoom) {
    a11yBtns.forEach(b => {
      if (b.dataset.zoom === activeZoom) {
        b.classList.add('active');
        b.setAttribute('aria-pressed', 'true');
      } else {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      }
    });
  }

  // Événement contraste renforcé
  if (contrastBtn) {
    contrastBtn.addEventListener('click', () => {
      body.classList.toggle('high-contrast');
      const isHighContrast = body.classList.contains('high-contrast');
      localStorage.setItem('fe_contrast', isHighContrast);
      contrastBtn.classList.toggle('active', isHighContrast);
      contrastBtn.setAttribute('aria-pressed', isHighContrast ? 'true' : 'false');
    });
  }

  // -------------------------------------------------------------
  // 2. Menu Navigation Mobile
  // -------------------------------------------------------------
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.getElementById('main-nav');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('active');
      navToggle.setAttribute('aria-expanded', isOpen);
      navToggle.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
      
      // Changer icône burger / croix
      const icon = navToggle.querySelector('svg');
      if (icon) {
        if (isOpen) {
          icon.innerHTML = '<path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>';
        } else {
          icon.innerHTML = '<path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>';
        }
      }
    });

    // Fermer le menu lors du clic sur un lien
    const navLinks = mainNav.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 820) {
          mainNav.classList.remove('active');
          navToggle.setAttribute('aria-expanded', 'false');
          const icon = navToggle.querySelector('svg');
          if (icon) {
            icon.innerHTML = '<path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>';
          }
        }
      });
    });
  }

  // -------------------------------------------------------------
  // 3. Simulateur Interactif Crédit d'Impôt 50%
  // -------------------------------------------------------------
  const hoursSlider = document.getElementById('tax-hours-slider');
  const hoursDisplay = document.getElementById('tax-hours-display');
  const totalCostDisplay = document.getElementById('tax-total-cost');
  const creditDisplay = document.getElementById('tax-credit-amount');
  const netCostDisplay = document.getElementById('tax-net-cost');

  if (hoursSlider && hoursDisplay) {
    const hourlyRate = 38; // Taux indicatif de référence horaire

    function updateTaxCalculation() {
      const hours = parseInt(hoursSlider.value, 10);
      hoursDisplay.textContent = `${hours}h / mois`;

      const grossTotal = hours * hourlyRate;
      const taxCredit = grossTotal * 0.50;
      const netTotal = grossTotal - taxCredit;

      if (totalCostDisplay) totalCostDisplay.textContent = `${grossTotal} €`;
      if (creditDisplay) creditDisplay.textContent = `- ${taxCredit} €`;
      if (netCostDisplay) netCostDisplay.textContent = `${netTotal} €`;
    }

    hoursSlider.addEventListener('input', updateTaxCalculation);
    updateTaxCalculation();
  }

  // -------------------------------------------------------------
  // 4. Accordéon FAQ
  // -------------------------------------------------------------
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    if (questionBtn) {
      questionBtn.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        // Optionnel : fermer les autres questions
        faqItems.forEach(other => {
          if (other !== item) {
            other.classList.remove('open');
            const otherBtn = other.querySelector('.faq-question');
            if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          }
        });

        item.classList.toggle('open', !isOpen);
        questionBtn.setAttribute('aria-expanded', !isOpen);
      });
    }
  });

  // -------------------------------------------------------------
  // 5. Modal Devis Gratuit
  // -------------------------------------------------------------
  const modal = document.getElementById('modal-devis');
  const openModalBtns = document.querySelectorAll('.btn-open-modal');
  const closeModalBtns = document.querySelectorAll('.modal-close, .modal-cancel');

  function openModal(defaultProfile = null) {
    if (modal) {
      modal.classList.add('active');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';

      if (defaultProfile) {
        const radio = modal.querySelector(`input[name="modal_profil"][value="${defaultProfile}"]`);
        if (radio) radio.checked = true;
      }

      // Focus premier champ
      const firstInput = modal.querySelector('input, select, textarea');
      if (firstInput) setTimeout(() => firstInput.focus(), 100);
    }
  }

  function closeModal() {
    if (modal) {
      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  }

  openModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const profile = btn.dataset.profile;
      openModal(profile);
    });
  });

  closeModalBtns.forEach(btn => {
    btn.addEventListener('click', closeModal);
  });

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
      }
    });
  }

  // -------------------------------------------------------------
  // 6. Gestion du Formulaire de Contact & Devis
  // -------------------------------------------------------------
  const handleFormSubmit = (formId, alertId) => {
    const form = document.getElementById(formId);
    const alertBox = document.getElementById(alertId);

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Récupérer données de base
        const nom = form.querySelector('[name="nom"]') ? form.querySelector('[name="nom"]').value : '';
        const telephone = form.querySelector('[name="telephone"]') ? form.querySelector('[name="telephone"]').value : '';
        const profil = form.querySelector('input[name="profil"]:checked, input[name="modal_profil"]:checked');
        const profilVal = profil ? profil.value : 'votre profil';

        if (alertBox) {
          alertBox.className = 'form-alert success';
          alertBox.innerHTML = `<strong>Merci beaucoup M./Mme ${nom || ''} !</strong><br>Votre demande pour <em>${profilVal}</em> a bien été transmise à <strong>Émilie Blondel-Monborne</strong>. Vous serez recontacté(e) avec bienveillance sous 24h ouvrées au <strong>${telephone || 'votre numéro'}</strong> pour votre devis gratuit et personnalisé.`;
          alertBox.style.display = 'block';
          alertBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }

        form.reset();

        // Si c'est la modale, fermer après 4 secondes
        if (formId === 'form-modal-devis') {
          setTimeout(() => {
            closeModal();
            if (alertBox) alertBox.style.display = 'none';
          }, 4500);
        }
      });
    }
  };

  handleFormSubmit('contact-form', 'contact-form-alert');
  handleFormSubmit('form-modal-devis', 'modal-form-alert');
});
