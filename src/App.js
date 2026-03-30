import React, { useState, useRef, useEffect } from 'react';
import './App.css';

function App() {
  const canvasRef = useRef(null);
  const [lanterns, setLanterns] = useState([]);
  const [showLetter, setShowLetter] = useState(false);

  // ============================
  // YOUR PERSONAL LETTER (Updated with your text)
  // ============================
  const letterText = `Hey Adhu 💖,

Happy Birthday to the most wonderful person. 🌙✨

Sometimes I don’t even know how to put into words what you mean to me, but I’ll try.

Thank you for always being there, for your patience, and for tolerating me.
I know I’m not always easy, but you still chose to stay, to understand, and to care and that means more than anything.

You are truly special ✨

I’m really grateful for you, for your love, your presence and for all the little moments we’ve shared.
You make life brighter just by being in it.

No matter where life takes you, I hope you always stay the same beautiful soul that you are.

Happy Birthday Love. OML 🎂💖`;

  // Canvas - Improved Fireworks + Slow Shooting Stars
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', { alpha: true });
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resizeCanvas = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    let fireworks = [];
    let particles = [];
    let shootingStars = [];
    let lastFirework = Date.now();

    class Particle {
      constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.radius = Math.random() * 3.5 + 1.5;
        this.vx = Math.random() * 6 - 3;
        this.vy = Math.random() * 6 - 5;
        this.alpha = 1;
        this.friction = 0.965;
        this.gravity = 0.065;
      }
      update() {
        this.vx *= this.friction;
        this.vy *= this.friction;
        this.vy += this.gravity;
        this.x += this.vx;
        this.y += this.vy;
        this.alpha -= 0.018;
        this.radius *= 0.985;
      }
      draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 15;
        ctx.shadowColor = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    class Firework {
      constructor() {
        this.x = Math.random() * width * 0.8 + width * 0.1;
        this.y = height + 10;
        this.vx = Math.random() * 2.5 - 1.25;
        this.vy = -(Math.random() * 11 + 13);
        this.color = `hsl(${Math.random() * 360}, 95%, 68%)`;
        this.trail = [];
        this.exploded = false;
      }
      update() {
        this.trail.push({ x: this.x, y: this.y });
        if (this.trail.length > 12) this.trail.shift();

        this.x += this.vx;
        this.y += this.vy;
        this.vy += 0.085;

        if (this.vy >= -1.5 || this.y < height * 0.38) {
          this.exploded = true;
          for (let i = 0; i < 55; i++) {
            particles.push(new Particle(this.x, this.y, this.color));
          }
        }
      }
      draw() {
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 18;
        ctx.shadowColor = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 4.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    class ShootingStar {
      constructor() {
        this.x = Math.random() * width * 0.7;
        this.y = Math.random() * height * 0.35;
        this.length = 90 + Math.random() * 50;
        this.speed = 6.5 + Math.random() * 5;
        this.angle = Math.PI / 3.8 + Math.random() * 0.7;
        this.opacity = 0.95;
      }
      update() {
        this.x += Math.cos(this.angle) * this.speed;
        this.y += Math.sin(this.angle) * this.speed;
        this.opacity -= 0.022;
      }
      draw() {
        ctx.strokeStyle = `rgba(255, 245, 220, ${this.opacity})`;
        ctx.lineWidth = 3.5;
        ctx.shadowBlur = 12;
        ctx.shadowColor = '#fff';
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(
          this.x - Math.cos(this.angle) * this.length,
          this.y - Math.sin(this.angle) * this.length
        );
        ctx.stroke();
        ctx.shadowBlur = 0;

        ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 2.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const animate = () => {
      ctx.fillStyle = 'rgba(8, 12, 35, 0.18)';
      ctx.fillRect(0, 0, width, height);

      for (let i = fireworks.length - 1; i >= 0; i--) {
        fireworks[i].update();
        fireworks[i].draw();
        if (fireworks[i].exploded) fireworks.splice(i, 1);
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        particles[i].update();
        particles[i].draw();
        if (particles[i].alpha <= 0) particles.splice(i, 1);
      }

      for (let i = shootingStars.length - 1; i >= 0; i--) {
        shootingStars[i].update();
        shootingStars[i].draw();
        if (shootingStars[i].opacity <= 0 || shootingStars[i].x > width + 100) {
          shootingStars.splice(i, 1);
        }
      }

      if (Date.now() - lastFirework > 1600) {
        fireworks.push(new Firework());
        lastFirework = Date.now();
      }

      if (Math.random() < 0.018) {
        shootingStars.push(new ShootingStar());
      }

      requestAnimationFrame(animate);
    };

    animate();

    return () => window.removeEventListener('resize', resizeCanvas);
  }, []);

  // 13 Gentle Sky Lanterns
  useEffect(() => {
    const createInitialLanterns = () => {
      const arr = [];
      for (let i = 0; i < 13; i++) {
        arr.push({
          id: i,
          x: Math.random() * 98 + 1,
          y: Math.random() * 110 + 20,
        });
      }
      return arr;
    };

    setLanterns(createInitialLanterns());

    let raf;
    const animateLanterns = () => {
      setLanterns(prev =>
        prev.map(lantern => {
          let newY = lantern.y - (0.12 + Math.random() * 0.08);
          if (newY < -25) {
            return {
              ...lantern,
              y: 125,
              x: Math.random() * 98 + 1,
            };
          }
          return { ...lantern, y: newY };
        })
      );
      raf = requestAnimationFrame(animateLanterns);
    };

    raf = requestAnimationFrame(animateLanterns);
    return () => cancelAnimationFrame(raf);
  }, []);

  const openLetter = () => {
    setShowLetter(true);
  };

  return (
    <div className="app">
      <div 
        className="background"
        style={{ backgroundImage: `url(/images/images.jpg)` }}
      >
        {/* Canvas for fireworks & shooting stars */}
        <canvas ref={canvasRef} className="canvas" />

        {/* 13 Sky Lanterns - Click any lantern to open letter */}
        <div className="lanterns">
          {lanterns.map(lantern => (
            <div
              key={lantern.id}
              className="lantern-wrapper"
              style={{
                left: `${lantern.x}%`,
                top: `${lantern.y}%`,
                animation: 'lantern-float 4s ease-in-out infinite alternate',
              }}
              onClick={openLetter}
            >
              <svg
                width="52"
                height="78"
                viewBox="0 0 52 78"
                style={{ cursor: 'pointer', filter: 'drop-shadow(0 0 15px #ffeb3b)' }}
              >
                <defs>
                  <linearGradient id="glow" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FFEB3B" />
                    <stop offset="100%" stopColor="#FF9800" />
                  </linearGradient>
                </defs>
                <path
                  d="M8 18 Q4 38 8 58 Q26 68 44 58 Q48 38 44 18 Q26 10 8 18"
                  fill="url(#glow)"
                  stroke="#263238"
                  strokeWidth="4"
                />
                <polygon points="8,18 20,8 32,8 44,18" fill="#FF9800" stroke="#263238" strokeWidth="4" />
                <rect x="19" y="63" width="14" height="10" rx="3" fill="#FF9800" stroke="#263238" strokeWidth="4" />
                <line x1="18" y1="23" x2="18" y2="55" stroke="#263238" strokeWidth="2" opacity="0.25" />
                <line x1="34" y1="23" x2="34" y2="55" stroke="#263238" strokeWidth="2" opacity="0.25" />
                <circle cx="26" cy="41" r="7" fill="#FFF176" opacity="0.8" />
              </svg>
            </div>
          ))}
        </div>

        {/* Happy Birthday Text */}
        <div className="text-container">
          <h1 className="birthday-text">Happy</h1>
          <h1 className="birthday-text birthday-second">Birthday</h1>
        </div>

        {/* Vintage Letter Modal */}
        {showLetter && (
          <div className="modal" onClick={() => setShowLetter(false)}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
              <button className="close-btn" onClick={() => setShowLetter(false)}>×</button>
              <div className="vintage-paper">
                <h2 style={{ textAlign: 'center', marginBottom: '30px', fontSize: '2.2rem', color: '#3c2f1f' }}>
                  Happy Birthday 💖
                </h2>
                <p style={{ whiteSpace: 'pre-line', fontSize: '1.35rem', lineHeight: '1.75' }}>
                  {letterText}
                </p>
                <div className="signature" style={{ marginTop: '35px' }}>
                  <br />
                   
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;