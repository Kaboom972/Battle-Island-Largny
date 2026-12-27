# 🌐 Battle Island Largny 1.00 — Mettre le multijoueur en ligne

★ Créé par Willem Leopold ★ · © 2026 Willem Leopold

Le serveur sert **le jeu et le multijoueur à la même adresse** : une fois
hébergé, tu partages un seul lien, tes amis ouvrent le jeu, choisissent le
même **code de salon** (par exemple `KABOOM`) et vous jouez ensemble :
positions, skins, tirs, dégâts, éliminations, réapparitions, chat et
classement synchronisés en temps réel, jusqu'à 20 joueurs par salon.

## Option 1 — Render (gratuit, recommandé)

1. Crée un compte sur https://render.com (connexion avec GitHub possible).
2. Clique **New +** → **Web Service**.
3. Connecte ton GitHub et choisis le dépôt **Kaboom972/Battle-Island-Largny**
   (il peut rester privé, Render demande juste l'autorisation d'accès).
4. Render détecte `render.yaml` : laisse les réglages proposés
   (Node, build `npm install`, start `npm start`, plan **Free**).
5. Clique **Create Web Service** et attends la fin du déploiement.
6. Tu obtiens une adresse du type `https://battle-island-xxxx.onrender.com`.
   C'est ton lien de jeu multijoueur : partage-le à tes amis.
7. Dans le lobby du jeu, l'adresse du serveur est détectée automatiquement.
   Choisissez tous le même code de salon, puis **Rejoindre le salon**.

⚠️ Plan gratuit Render : le serveur s'endort après ~15 minutes sans joueur.
Le premier chargement peut prendre environ une minute, ensuite c'est fluide.

## Option 2 — Sur ton PC (test local / même Wi-Fi)

```bash
npm install
npm start
```

Puis ouvre http://localhost:3000. Tes amis sur le même Wi-Fi peuvent ouvrir
`http://ADRESSE-IP-DE-TON-PC:3000`. Pour jouer depuis internet, il faut
ouvrir le port 3000 sur ta box ou utiliser un tunnel (Tailscale, ngrok…).

## Option 3 — VPS ou Docker

```bash
docker build -t battle-island .
docker run -p 3000:3000 battle-island
```

Ou sur un VPS Node.js : `npm install && npm start`
(variable `PORT` respectée automatiquement).

## Jouer depuis l'APK, l'installateur ou GitHub Pages

Dans le lobby, colle l'adresse de ton serveur dans le champ
**« Adresse du serveur »**, mets ton code de salon, clique
**Rejoindre le salon**. L'adresse est mémorisée sur l'appareil.

## Vérifier que le serveur tourne

Ouvre `https://TON-ADRESSE/health` : tu dois voir
`{"ok":true,"game":"Battle Island Largny 1.00",...}`.

## Sécurité intégrée

Dégâts plafonnés par arme, cadence de tir vérifiée côté serveur, portée
maximale, anti-téléportation, noms et chat nettoyés, 20 joueurs par salon.
