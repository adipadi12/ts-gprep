// src/main.ts

const canvas = document.getElementById('gameCanvas') as HTMLCanvasElement;
const ctx = canvas.getContext('2d')!;

canvas.width = 800;
canvas.height = 600;

// --- STATE ---
const player = { x: 400, y: 300, size: 20, speed: 300, color: '#00ff00' };
const bullets: { x: number, y: number, r: number, speed: 500 }[] = [];
const enemies: { x: number, y: number, r: number, speed: 100 }[] = [];
const keys: { [key: string]: boolean } = {};
let lastTime = 0;
let score = 0;
let gameOver = false;
let spawnTimer = 0;

// --- INPUT HANDLER (WASD + Space) ---
window.addEventListener('keydown', e => {
  keys[e.key.toLowerCase()] = true;
  if (e.code === 'Space' && !gameOver) shoot();
  if (e.key === 'r' && gameOver) resetGame();
});
window.addEventListener('keyup', e => keys[e.key.toLowerCase()] = false);

function shoot() {
  bullets.push({ x: player.x, y: player.y, r: 4, speed: 500 });
}

function resetGame() {
  enemies.length = 0;
  bullets.length = 0;
  score = 0;
  gameOver = false;
  player.x = canvas.width / 2;
  player.y = canvas.height / 2;
  lastTime = performance.now();
  requestAnimationFrame(loop);
}

// --- COLLISION (Circle vs Circle) ---
// Simplified for Tiny Game: Treat player/enemies/bullets as circles for math ease
function checkCollision(c1: {x:number, y:number, r:number}, c2: {x:number, y:number, r:number}) {
  const dx = c1.x - c2.x;
  const dy = c1.y - c2.y;
  const distance = Math.sqrt(dx * dx + dy * dy);
  return distance < (c1.r + c2.r);
}

// --- UPDATE ---
function update(dt: number) {
  if (gameOver) return;

  // Player Movement
  if (keys['w'] || keys['arrowup']) player.y -= player.speed * dt;
  if (keys['s'] || keys['arrowdown']) player.y += player.speed * dt;
  if (keys['a'] || keys['arrowleft']) player.x -= player.speed * dt;
  if (keys['d'] || keys['arrowright']) player.x += player.speed * dt;

  // Clamp Player to Screen
  player.x = Math.max(player.size, Math.min(canvas.width - player.size, player.x));
  player.y = Math.max(player.size, Math.min(canvas.height - player.size, player.y));

  // Update Bullets
  for (let i = bullets.length - 1; i >= 0; i--) {
    const b = bullets[i];
    b.y -= b.speed * dt;
    if (b.y < 0) bullets.splice(i, 1);
  }

  // Spawn Enemies
  spawnTimer -= dt;
  if (spawnTimer <= 0) {
    enemies.push({
      x: Math.random() * canvas.width,
      y: -20,
      r: 15,
      speed: 100 + Math.random() * 100
    });
    spawnTimer = 1.0; // Spawn every 1 second
  }

  // Update Enemies & Collision
  for (let i = enemies.length - 1; i >= 0; i--) {
    const e = enemies[i];
    e.y += e.speed * dt;

    // Collision: Bullet vs Enemy
    for (let j = bullets.length - 1; j >= 0; j--) {
      if (checkCollision({x: bullets[j].x, y: bullets[j].y, r: bullets[j].r}, e)) {
        enemies.splice(i, 1);
        bullets.splice(j, 1);
        score += 10;
        break;
      }
    }

    // Collision: Player vs Enemy (Game Over)
    if (!gameOver && checkCollision({x: player.x, y: player.y, r: player.size/1.5}, e)) {
      gameOver = true;
    }

    if (e.y > canvas.height) enemies.splice(i, 1);
  }
}

// --- RENDER ---
function render() {
  // Clear Screen
  ctx.fillStyle = '#1a1a1a';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Draw Score
  ctx.fillStyle = 'white';
  ctx.font = '20px Arial';
  ctx.fillText(`SCORE: ${score}`, 10, 30);

  if (gameOver) {
    ctx.fillStyle = 'red';
    ctx.font = '40px Arial';
    ctx.fillText('GAME OVER', canvas.width/2 - 100, canvas.height/2);
    ctx.font = '20px Arial';
    ctx.fillText('Press "R" to Restart', canvas.width/2 - 80, canvas.height/2 + 40);
    return;
  }

  // Draw Player (Triangle-ish rect)
  ctx.fillStyle = player.color;
  ctx.fillRect(player.x - player.size/2, player.y - player.size/2, player.size, player.size);

  // Draw Bullets
  ctx.fillStyle = 'yellow';
  bullets.forEach(b => {
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
    ctx.fill();
  });

  // Draw Enemies
  ctx.fillStyle = 'red';
  enemies.forEach(e => {
    ctx.beginPath();
    ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
    ctx.fill();
  });
}

// --- GAME LOOP ---
function loop(timestamp: number) {
  const dt = (timestamp - lastTime) / 1000; // Delta time in seconds
  lastTime = timestamp;

  update(dt);
  render();

  if (!gameOver || timestamp - lastTime < 1000) { // Keep rendering game over screen
     requestAnimationFrame(loop);
  }
}

// Start
lastTime = performance.now();
requestAnimationFrame(loop);