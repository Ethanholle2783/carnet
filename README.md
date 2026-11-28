# Mon petit carnet — version 100 % téléphone

Site statique : les données restent dans le téléphone (stockage du navigateur), rien
n'est envoyé sur internet. Marche hors connexion une fois ouvert une première fois.

## Mise en ligne gratuite (GitHub Pages, ~5 min)

1. Crée un dépôt GitHub (ex. `carnet`) et envoie-y le contenu de ce dossier
   (`index.html` à la racine).
2. Settings → Pages → Source : « Deploy from a branch », branche `main`, dossier `/ (root)`.
3. L'adresse s'affiche après 1 à 2 min : `https://<ton-pseudo>.github.io/carnet/`.

Le dépôt ne contient que le code de l'appli, aucune donnée : il peut être public.
Alternative équivalente : Cloudflare Pages (glisser-déposer du dossier).

## Sur le téléphone

1. Ouvrir l'adresse dans Safari (iPhone) ou Chrome (Android).
2. Ajouter à l'écran d'accueil :
   - iPhone : Partager → « Sur l'écran d'accueil »
   - Android : ⋮ → « Ajouter à l'écran d'accueil »
3. Toujours ouvrir le carnet depuis l'icône. Sur iPhone, c'est important : Safari peut
   effacer les données d'un site non utilisé pendant 7 jours, mais pas celles d'une
   appli installée sur l'écran d'accueil.

## Sauvegarde

Réglages → **Sauvegarder** crée un fichier `carnet-AAAA-MM-JJ.json` à ranger dans
iCloud / Google Drive / mail. **Restaurer** le recharge (sur un nouveau téléphone par
exemple). Un bandeau rappelle de sauvegarder si la dernière date de plus de 30 jours.

## Mettre à jour l'appli

Remplace les fichiers dans le dépôt. Les données du téléphone ne sont pas touchées
(elles ne dépendent que de l'adresse du site : ne la change pas).

## Rappel quotidien (Android)

Réglages → **Activer le rappel**. Fonctionne dans Chrome Android, appli ajoutée à
l'écran d'accueil. Une notification environ une fois par jour si rien n'est noté
(le matin pour la veille, l'après-midi pour le jour même). Sans serveur : c'est
Chrome qui choisit le moment, l'heure n'est pas fixe. Indisponible sur iPhone.
