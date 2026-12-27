# 🏝️ Battle Island Largny 1.00

★ Créé par Willem Leopold ★
© 2026 Willem Leopold — Tous droits réservés.

## 🎮 Jouer maintenant (gratuit, dans le navigateur)

👉 **https://kaboom972.github.io/Battle-Island-Largny/**

## 🌐 Jouer ensemble en multijoueur

**Code du salon : `ILE`**

1. Ouvre le lien du jeu ci-dessus.
2. Dans le lobby, section **MULTIJOUEUR EN LIGNE**, laisse le code du salon sur **`ILE`**
   (c'est le code par défaut, déjà rempli) et clique **« Rejoindre le salon »**.
3. Tous les joueurs qui mettent le même code **`ILE`** se retrouvent dans la même partie
   (jusqu'à 20 joueurs par salon) : vous vous voyez, vous pouvez discuter dans le chat
   et vous affronter.

> 💡 Pour jouer en privé entre amis, inventez votre propre code (ex. `KABOOM972`) :
> même code = même partie.

Battle Royale 3D dans le navigateur : explore l'île, élimine les bots,
reste dans la zone sûre et deviens le dernier survivant.

## Fonctions
- 🎯 **Missions** : 3 missions du jour + 8 missions de carrière par paliers.
- 🛍️ **Magasin** : 12 skins, 6 accessoires et 5 compagnons à adopter.
- 👹 **3 boss** : Golem de l'Île, Reine Phénix, Titan Cosmique, phase 2.
- ⚡ **7 pouvoirs** : Nova, Dôme, Régénération, Bond Quantique, Gel,
  Météores, Invisibilité (touches 4 à 0).
- 🎮 **4 modes** (Classique, Ruée, Boss Rush, Zen) et **4 difficultés**.
- 🔫 **20 armes** : Pistolet, Fusil, Blaster, Pompe, Sniper, Lance-grenades,
  Mitraillette, Fusil d'assaut, Magnum, Double Pompe, Arbalète,
  Lance-flammes (brûle), Canon à glace (ralentit), Fusil laser (traverse),
  Minigun, Canon plasma, Lance-roquettes, Arc explosif, Sniper lourd
  (anti-boss ×2) et **Kaboom 972** mythique. Panneau Armes pour débloquer
  avec pièces et niveau, tir automatique maintenu, munitions par arme.
  Grenades, potions, grappin, danse, ping, photo.
- 🌦️ **Météo dynamique** et jour/nuit, événements aléatoires,
  ravitaillements aériens, coffres légendaires, objets à ramasser.
- 🌀 Portails, trampolines, zones nommées, natation, voiture avec boost.
- 🛠️ **Améliorations permanentes** : vie, vitesse, dégâts, énergie, chance.
- 🏆 **12 succès**, statistiques détaillées et historique des parties.
- 🎁 Bonus quotidien, roue de la chance et pass de niveaux.
- ⚙️ Réglages : nom, volume, sensibilité, qualité, réticule, FPS,
  plein écran, export/import de sauvegarde. Sons générés, kill feed,
  hitmarker, barres de vie/bouclier/énergie, grande carte.
- 🧱 Construction mur/rampe/plateforme, menu DEV complet (F10).
- 🌐 **Vrai multijoueur** avec serveur temps réel (`server.js`) : salons par
  code jusqu'à 20 joueurs, positions/skins synchronisés, tirs et dégâts
  entre joueurs (20 armes), éliminations, réapparitions, chat et classement du salon.
  Voir `DEPLOIEMENT-MULTIJOUEUR.md` pour l'héberger gratuitement.

## Commandes
ZQSD/WASD bouger · Souris viser · Clic tirer · Molette/Tab armes ·
R recharger · N grenade · I potion · H soin · G bouclier · B construire ·
V type de construction · C dash · U grappin · Y danse · P ping · O photo ·
E coffre/ravitaillement · F voiture · Shift courir/boost · Espace sauter ·
J missions · K magasin · L pouvoirs · M carte · F10 menu DEV.
Téléphone : joystick et boutons tactiles complets.

## Multijoueur
`npm install && npm start`, puis ouvre http://localhost:3000.
Le serveur sert le jeu et le multijoueur à la même adresse.
Hébergement gratuit pas à pas : `DEPLOIEMENT-MULTIJOUEUR.md`.

Une connexion internet est nécessaire pour charger le moteur 3D (Three.js).
Progression sauvegardée localement sur l'appareil.
