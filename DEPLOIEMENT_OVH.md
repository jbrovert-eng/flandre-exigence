# Guide de Livraison Finale sur OVH (Flandre Exigence)

> **Contexte du projet :**
> - **Phase actuelle (retours & modifications cliente) :** Déploiement rapide via **GitHub Pages** (branche `main`, dossier `/docs` mis à jour automatiquement par `npm run build`).
> - **Livraison finale :** Bascule vers l'offre **« Hébergement gratuit — Inclus (100 Mo) »** d'OVH (0 €), largement suffisante car le site compilé (`dist/`) pèse moins de **0,5 Mo**, ne nécessite aucune base de données, et bénéficie de PHP natif pour l'envoi des formulaires (`contact.php`).

---

## Étape 1 : Activer l'Hébergement gratuit OVH (100 Mo) sans couper les e-mails

La boîte mail `contact@flandre-exigence.fr` de la cliente passe par **Google Workspace** (`smtp.google.com`).

1. Dans l'espace client OVH (**Web Cloud > Noms de domaine > `flandre-exigence.fr`**), commandez/activez l'offre **Hébergement gratuit (100 Mo)** à 0,00 €.
2. ⚠️ **Attention aux e-mails :** Lors de l'activation, si OVH propose de configurer automatiquement les DNS, **décochez la configuration des e-mails / champs MX** afin de conserver intactes les entrées Google (`1 smtp.google.com.`, `google-site-verification`, etc.).
3. Une fois l'hébergement activé, allez dans **Web Cloud > Hébergements**, cliquez sur l'hébergement créé et notez l'**adresse IPv4** affichée dans *Informations générales* (ex: `213.186.33.XX` ou l'IP du cluster).

---

## Étape 2 : Basculer la Zone DNS de GitHub Pages vers OVH

Dans **Web Cloud > Noms de domaine > `flandre-exigence.fr` > Zone DNS** :

1. **Supprimez les entrées GitHub Pages :**
   - Supprimez les 4 entrées **`A`** de GitHub (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`).
   - Supprimez l'entrée **`CNAME`** du sous-domaine `www` (`jbrovert-eng.github.io.`).
   - *(Supprimez aussi `TXT "1|www.flandre-exigence.fr"` si elle est encore présente).*

2. **Ajoutez les entrées Web OVH :**
   - Créez une entrée **`A`** (sous-domaine vide) → **IPv4 de l'hébergement OVH**
   - Créez une entrée **`A`** (sous-domaine `www`) → **IPv4 de l'hébergement OVH**

3. **Autorisez OVH à envoyer les mails du formulaire sans tomber en spam (SPF) :**
   - Modifiez la ligne **`SPF`** (ou `TXT` SPF) existante pour y ajouter `include:mx.ovh.com` :
     ```text
     v=spf1 a mx include:mx.ovh.com include:_spf.google.com -all
     ```
   - ⚠️ **Ne touchez pas** aux lignes `MX` (`1 smtp.google.com.`) ni au `TXT` `google-site-verification`.

4. *(Optionnel)* Dans **GitHub > Settings > Pages**, vous pourrez retirer le domaine personnalisé ou passer la source sur `None`.

---

## Étape 3 : Activer le HTTPS (Certificat SSL gratuit) sur OVH

1. Allez dans **Web Cloud > Hébergements > `flandre-exigence.fr` > onglet Multisite**.
2. Vérifiez que `flandre-exigence.fr` et `www.flandre-exigence.fr` pointent tous les deux vers le dossier racine **`www`** et que la colonne **SSL** est activée (**Activé**).
3. Si SSL est désactivé, cliquez sur `...` > **Modifier le domaine** > cochez **SSL**, puis cliquez sur **Commander un certificat SSL gratuit (Let's Encrypt)** (une fois les DNS propagés).

---

## Étape 4 : Générer et transférer le site final avec FileZilla

1. Dans le terminal du projet, compilez la dernière version :
   ```bash
   npm run build
   ```
2. Récupérez vos identifiants FTP OVH (**Web Cloud > Hébergements > onglet FTP - SSH**) :
   - **Hôte FTP** (ex: `ftp.cluster0XX.hosting.ovh.net`)
   - **Identifiant FTP**
   - **Mot de passe FTP**
   - **Port** : `21`
3. Ouvrez **[FileZilla](https://filezilla-project.org/)**, connectez-vous, et ouvrez le dossier distant **`www`** à droite (supprimez le `index.html` par défaut d'OVH s'il existe).
4. À gauche, ouvrez le dossier local **`dist/`** du projet et glissez son contenu dans **`www`** :
   - `index.html`
   - `.htaccess` *(force le HTTPS, active le cache et la compression)*
   - `contact.php` *(envoie directement les demandes de devis vers `contact@flandre-exigence.fr`)*
   - le dossier `assets/` *(styles, scripts et images)*
   *(Vous pouvez ignorer `CNAME` et `.nojekyll` qui ne servaient que pour GitHub Pages).*

---

## Étape 5 : Vérification finale

1. Ouvrez `https://flandre-exigence.fr` (cadenas HTTPS actif).
2. Testez une demande de devis depuis le site et vérifiez sa bonne réception sur **`contact@flandre-exigence.fr`**.
