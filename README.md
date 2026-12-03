# Finger Picker Jean

Une petite application Android et web qui choisit au hasard qui commence une partie.

## Fonctionnalités

- De 2 à 8 joueurs posent un doigt dans la zone de jeu.
- Chaque doigt reçoit un cercle de couleur distinct.
- Un compte à rebours de 3 secondes redémarre quand la liste des doigts change.
- Les cercles clignotent à des rythmes différents pendant environ 2,5 secondes avant le tirage.
- Le gagnant reste affiché après que les doigts sont retirés. Un nouveau toucher commence la manche suivante.
- Une courte fanfare annonce le gagnant; le son peut être activé ou désactivé.

## Lancer dans un navigateur

```bash
npm install
npm run start
```

## Préparer Android

Prérequis : Android Studio et un JDK compatible (JDK 21 convient à la configuration actuelle).

```bash
npm install
npm run build
npx cap sync android
npx cap open android
```

Dans Android Studio, sélectionnez un appareil ou un émulateur, puis cliquez sur **Run**.