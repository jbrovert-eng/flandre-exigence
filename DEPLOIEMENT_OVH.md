# Guide de Déploiement sur Hébergement OVH (Flandre Exigence)

Ce guide pas-à-pas vous explique comment mettre en ligne le site sur votre **Hébergement Web Perso OVH** en moins de 3 minutes.

---

## Étape 1 : Préparer les fichiers de production

Dans le terminal de votre projet, lancez la commande suivante :

```bash
npm run build
```

Cette commande génère le dossier **`dist/`** qui contient l'ensemble du site optimisé, minifié et 100 % statique (aucun serveur requis).

---

## Étape 2 : Récupérer vos identifiants FTP OVH

Lors de la commande de votre hébergement chez OVH, vous recevez un e-mail intitulé :  
**« [OVHcloud] Installation de votre hébergement web »**

Cet e-mail contient :
- **Serveur / Hôte FTP** (ex: `ftp.cluster0XX.hosting.ovh.net`)
- **Identifiant / Nom d'utilisateur FTP** (ex: `votrelogin`)
- **Mot de passe FTP**

*(Vous pouvez aussi retrouver ou réinitialiser ce mot de passe depuis votre espace client OVH > Web Cloud > Hébergements > onglet FTP - SSH).*

---

## Étape 3 : Transférer les fichiers avec FileZilla

1. Téléchargez et ouvrez le logiciel gratuit **[FileZilla](https://filezilla-project.org/)**.
2. En haut de FileZilla, remplissez la barre de connexion rapide :
   - **Hôte** : votre serveur FTP OVH (ex: `ftp.cluster0XX.hosting.ovh.net`)
   - **Identifiant** : votre login FTP
   - **Mot de passe** : votre mot de passe FTP
   - **Port** : `21`
3. Cliquez sur **« Connexion rapide »**.
4. Dans la fenêtre de droite (**Site distant**), double-cliquez pour ouvrir le dossier **`www`**.
   *(S'il y a un fichier par défaut d'OVH nommé `index.html`, vous pouvez le supprimer).*
5. Dans la fenêtre de gauche (**Site local**), ouvrez le dossier **`dist`** de votre projet.
6. Sélectionnez **tout le contenu situé À L'INTÉRIEUR du dossier `dist`** :
   - `index.html`
   - `.htaccess`
   - `contact.php` (gère l'envoi direct des formulaires vers contact@flandre-exigence.fr)
   - le dossier `assets/` (avec les styles, scripts et images)
7. Glissez-déposez ces fichiers vers la fenêtre de droite dans le dossier **`www`**.

---

## Étape 4 : C'est en ligne ! 🎉

Rendez-vous sur votre nom de domaine (ex: `https://flandre-exigence.fr`) : votre site est immédiatement visible avec tous les boutons et le comparateur actifs !
