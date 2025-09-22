const canvas = document.getElementById('fuegosCanvas');
const ctx = canvas.getContext('2d');
let W, H;

function resize() {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

let fireworks = [];

class Firework {
  constructor(x, y, color) {
    this.x = x; this.y = y;
    this.color = color;
    this.particles = [];
    for (let i = 0; i < 80; i++) {
      const angle = Math.random() * 2 * Math.PI;
      const speed = Math.random() * 5 + 2;
      this.particles.push({
        x: x, y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1
      });
    }
  }
  update() {
    this.particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.05;
      p.vx *= 0.98;
      p.vy *= 0.98;
      p.alpha -= 0.01;
    });
  }
  draw() {
    this.particles.forEach(p => {
      if (p.alpha > 0) {
        ctx.fillStyle = `rgba(${this.color},${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI*2);
        ctx.fill();
      }
    });
  }
}

function animate() {
  // <-- Cambié esto: en vez de pintar un rect negro semi-transparente,
  // limpiamos el canvas para que el fondo siga siendo visible.
  ctx.clearRect(0, 0, W, H);

  fireworks.forEach((f,i) => {
    f.update(); f.draw();
    if (f.particles.every(p => p.alpha <= 0)) {
      fireworks.splice(i,1);
    }
  });

  requestAnimationFrame(animate);
}
animate();

function launchFirework() {
  const x = Math.random()*W*0.8 + W*0.1;
  const y = Math.random()*H*0.5 + H*0.1;
  const color = `${Math.floor(Math.random()*255)},${Math.floor(Math.random()*255)},${Math.floor(Math.random()*255)}`;
  fireworks.push(new Firework(x,y,color));
}
setInterval(launchFirework, 1500);

canvas.addEventListener("click", e=>{
  fireworks.push(new Firework(e.clientX,e.clientY,"255,200,0"));
});

// Música
const music = document.getElementById("bgMusic");
const btn = document.getElementById("musicBtn");
btn.addEventListener("click", () => {
  if (music.paused) {
    music.play();
    btn.textContent = "🔊 Música";
  } else {
    music.pause();
    btn.textContent = "🔇 Silencio";
  }
});
