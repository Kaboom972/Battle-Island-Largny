/*
 * Battle Island Largny 1.00 — Serveur multijoueur
 * ★ Créé par Willem Leopold ★
 * © 2026 Willem Leopold — Tous droits réservés.
 *
 * Sert le jeu (index.html) et synchronise les joueurs en temps réel :
 * salons par code, positions, skins, tirs, dégâts, éliminations,
 * réapparitions, chat et classement.
 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const { Server } = require('socket.io');

const PORT = process.env.PORT || 3000;
const MAX_PLAYERS_PER_ROOM = 20;
const WEAPONS = {
  Pistolet: { damage: 50, rate: 320, range: 120 },
  Fusil: { damage: 25, rate: 100, range: 120 },
  Blaster: { damage: 80, rate: 700, range: 120 },
  Pompe: { damage: 96, rate: 850, range: 45 },
  Sniper: { damage: 160, rate: 1450, range: 140 },
  'Lance-grenades': { damage: 95, rate: 1000, range: 80 },
  Mitraillette: { damage: 14, rate: 55, range: 120 },
  "Fusil d'assaut": { damage: 32, rate: 90, range: 120 },
  Magnum: { damage: 95, rate: 450, range: 120 },
  'Double Pompe': { damage: 120, rate: 1050, range: 40 },
  'Arbalète': { damage: 120, rate: 800, range: 120 },
  'Lance-flammes': { damage: 72, rate: 60, range: 19 },
  'Canon à glace': { damage: 45, rate: 380, range: 120 },
  'Fusil laser': { damage: 22, rate: 70, range: 120 },
  Minigun: { damage: 11, rate: 35, range: 120 },
  'Canon plasma': { damage: 110, rate: 900, range: 90 },
  'Lance-roquettes': { damage: 150, rate: 1450, range: 110 },
  'Arc explosif': { damage: 90, rate: 700, range: 100 },
  'Sniper lourd': { damage: 260, rate: 2050, range: 160 },
  'Kaboom 972': { damage: 180, rate: 550, range: 110 },
  Grenade: { damage: 85, rate: 500, range: 30 },
  Pouvoir: { damage: 110, rate: 500, range: 35 }
};

function gameFile() {
  for (const candidate of ['index.html', 'app.html', '../index.html']) {
    const full = path.join(__dirname, candidate);
    if (fs.existsSync(full)) return full;
  }
  return null;
}

const server = http.createServer((req, res) => {
  const url = (req.url || '/').split('?')[0];
  if (url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ ok: true, game: 'Battle Island Largny 1.00', creator: 'Willem Leopold', players: io.engine.clientsCount }));
    return;
  }
  if (url === '/' || url === '/index.html') {
    const file = gameFile();
    if (!file) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Battle Island Largny : index.html introuvable à côté de server.js');
      return;
    }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' });
    fs.createReadStream(file).pipe(res);
    return;
  }
  res.writeHead(204);
  res.end();
});

const io = new Server(server, {
  cors: { origin: '*', methods: ['GET', 'POST'] },
  transports: ['websocket', 'polling']
});

const rooms = new Map(); // code -> Map(socketId -> player)

function cleanName(name) {
  return String(name || 'Joueur').replace(/[<>\u0000-\u001f]/g, '').trim().slice(0, 16) || 'Joueur';
}
function cleanRoom(room) {
  return (String(room || 'ILE').toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 12) || 'ILE');
}
function cleanColor(color) {
  const n = Number(color);
  return Number.isFinite(n) ? Math.max(0, Math.min(0xffffff, Math.floor(n))) : 0x36c8ff;
}
function publicPlayer(p) {
  return { id: p.id, name: p.name, x: p.x, y: p.y, z: p.z, ry: p.ry, skin: p.skin, color: p.color, hp: p.hp, alive: p.alive, kills: p.kills, deaths: p.deaths };
}
function roomPlayers(code) {
  const room = rooms.get(code);
  return room ? [...room.values()].map(publicPlayer) : [];
}
function broadcastPlayers(code) {
  io.to(code).emit('players', roomPlayers(code));
}
function spawnPoint() {
  const a = Math.random() * Math.PI * 2;
  const r = 12 + Math.random() * 45;
  return { x: Math.cos(a) * r, z: Math.sin(a) * r };
}

io.on('connection', (socket) => {
  let player = null;

  socket.on('join', (data = {}) => {
    const code = cleanRoom(data.room);
    if (!rooms.has(code)) rooms.set(code, new Map());
    const room = rooms.get(code);
    if (room.size >= MAX_PLAYERS_PER_ROOM && !room.has(socket.id)) {
      socket.emit('joinError', { message: 'Salon complet (20 joueurs maximum). Choisis un autre code.' });
      return;
    }
    if (player && player.room !== code) {
      const old = rooms.get(player.room);
      if (old) { old.delete(socket.id); broadcastPlayers(player.room); }
      socket.leave(player.room);
    }
    const spawn = spawnPoint();
    player = {
      id: socket.id,
      room: code,
      name: cleanName(data.name),
      skin: String(data.skin || 'Explorateur').slice(0, 30),
      color: cleanColor(data.color),
      x: spawn.x, y: 0, z: spawn.z, ry: 0,
      hp: 100, alive: true, kills: player ? player.kills : 0, deaths: player ? player.deaths : 0,
      lastHitAt: 0, lastChatAt: 0, lastMoveAt: Date.now()
    };
    room.set(socket.id, player);
    socket.join(code);
    socket.emit('welcome', { id: socket.id, room: code, count: room.size, players: roomPlayers(code), spawn });
    io.to(code).emit('systemMessage', { text: '👋 ' + player.name + ' a rejoint le salon ' + code });
    broadcastPlayers(code);
  });

  socket.on('move', (data = {}) => {
    if (!player || !player.alive) return;
    const x = Number(data.x), z = Number(data.z), y = Number(data.y || 0);
    if (![x, z, y].every(Number.isFinite)) return;
    const distFromCenter = Math.hypot(x, z);
    if (distFromCenter > 98) return;
    const now = Date.now();
    const dt = Math.max(30, now - player.lastMoveAt) / 1000;
    const moved = Math.hypot(x - player.x, z - player.z);
    if (moved > 38 * dt + 6) return; // anti-téléportation, marge grappin/voiture
    player.x = x; player.z = z; player.y = Math.max(0, Math.min(35, y));
    player.ry = Number.isFinite(Number(data.ry)) ? Number(data.ry) : player.ry;
    if (data.name) player.name = cleanName(data.name);
    if (data.skin) player.skin = String(data.skin).slice(0, 30);
    if (data.color !== undefined) player.color = cleanColor(data.color);
    player.lastMoveAt = now;
    socket.to(player.room).emit('playerMoved', publicPlayer(player));
  });

  function applyDamage(attacker, victim, amount, weaponName) {
    if (!victim || !victim.alive || attacker.id === victim.id) return;
    victim.hp = Math.max(0, victim.hp - amount);
    io.to(victim.id).emit('youDamaged', { amount, attackerName: attacker.name, weapon: weaponName, hp: victim.hp });
    io.to(attacker.room).emit('playerDamaged', { id: victim.id, hp: victim.hp, attackerId: attacker.id });
    if (victim.hp <= 0) {
      victim.alive = false;
      victim.deaths++;
      attacker.kills++;
      io.to(attacker.room).emit('playerKilled', {
        killerId: attacker.id, killerName: attacker.name,
        victimId: victim.id, victimName: victim.name, weapon: weaponName
      });
      broadcastPlayers(attacker.room);
      setTimeout(() => {
        if (!rooms.get(victim.room) || !rooms.get(victim.room).has(victim.id)) return;
        const spawn = spawnPoint();
        victim.x = spawn.x; victim.z = spawn.z; victim.y = 0;
        victim.hp = 100; victim.alive = true;
        io.to(victim.id).emit('respawn', { spawn, hp: 100 });
        broadcastPlayers(victim.room);
      }, 3000);
    }
  }

  socket.on('hit', (data = {}) => {
    if (!player || !player.alive) return;
    const weapon = WEAPONS[data.weapon];
    if (!weapon) return;
    const now = Date.now();
    if (now - player.lastHitAt < weapon.rate) return;
    const room = rooms.get(player.room);
    const victim = room && room.get(String(data.targetId || ''));
    if (!victim || !victim.alive) return;
    const distance = Math.hypot(victim.x - player.x, victim.z - player.z);
    if (distance > weapon.range) return;
    player.lastHitAt = now;
    const requested = Number(data.damage);
    const amount = Math.min(weapon.damage, Number.isFinite(requested) && requested > 0 ? requested : weapon.damage);
    applyDamage(player, victim, Math.round(amount), data.weapon);
  });

  socket.on('areaDamage', (data = {}) => {
    if (!player || !player.alive) return;
    const weapon = WEAPONS[data.kind] || WEAPONS.Grenade;
    const now = Date.now();
    if (now - player.lastHitAt < weapon.rate) return;
    const x = Number(data.x), z = Number(data.z);
    if (!Number.isFinite(x) || !Number.isFinite(z)) return;
    if (Math.hypot(x - player.x, z - player.z) > weapon.range + 20) return;
    player.lastHitAt = now;
    const radius = Math.max(2, Math.min(16, Number(data.radius) || 8));
    const amount = Math.min(weapon.damage, Math.max(1, Number(data.damage) || weapon.damage));
    const room = rooms.get(player.room);
    if (!room) return;
    for (const victim of room.values()) {
      if (victim.id === player.id || !victim.alive) continue;
      if (Math.hypot(victim.x - x, victim.z - z) <= radius) {
        applyDamage(player, victim, Math.round(amount), data.kind || 'Grenade');
      }
    }
    io.to(player.room).emit('explosion', { x, z, radius, byName: player.name });
  });

  socket.on('chat', (data = {}) => {
    if (!player) return;
    const now = Date.now();
    if (now - player.lastChatAt < 700) return;
    const text = String(data.text || '').replace(/[<>\u0000-\u001f]/g, '').trim().slice(0, 160);
    if (!text) return;
    player.lastChatAt = now;
    io.to(player.room).emit('chat', { name: player.name, text });
  });

  socket.on('disconnect', () => {
    if (!player) return;
    const room = rooms.get(player.room);
    if (room) {
      room.delete(socket.id);
      io.to(player.room).emit('systemMessage', { text: '👋 ' + player.name + ' a quitté le salon' });
      broadcastPlayers(player.room);
      if (room.size === 0) rooms.delete(player.room);
    }
    player = null;
  });
});

server.listen(PORT, () => {
  console.log('🏝️ Battle Island Largny 1.00 — serveur multijoueur de Willem Leopold');
  console.log('Écoute sur le port ' + PORT + ' — ouvre http://localhost:' + PORT);
});
