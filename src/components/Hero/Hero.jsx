import { useEffect, useRef } from 'react';
import styles from './Hero.module.css';

const stats = [
  { value: '50K+', label: 'Players' },
  { value: '$2M+', label: 'Prize Pool' },
  { value: '200+', label: 'Tournaments' },
  { value: '180+', label: 'Countries' },
];

export default function Hero({ onRegister }) {
  const matrixRef = useRef(null);

  /* ── Matrix rain (red characters) ── */
  useEffect(() => {
    const canvas = matrixRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*><[]{}\\|/';
    let cols, drops;

    const init = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      const fontSize = 14;
      cols = Math.floor(canvas.width / fontSize);
      drops = Array.from({ length: cols }, () => Math.random() * -50);
    };

    init();
    window.addEventListener('resize', init);

    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const fontSize = 14;
      drops.forEach((y, i) => {
        const char = CHARS[Math.floor(Math.random() * CHARS.length)];
        const bright = Math.random() > 0.94;
        ctx.fillStyle = bright ? '#ffffff' : (Math.random() > 0.5 ? '#ff1a1a' : '#aa0000');
        ctx.font = `${fontSize}px monospace`;
        ctx.fillText(char, i * fontSize, y * fontSize);
        if (y * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i] += 0.5;
      });
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', init); };
  }, []);

  const handleShockwave = (e) => {
    const btn = e.currentTarget;
    const ripple = document.createElement('span');
    ripple.className = styles.ripple;
    const rect = btn.getBoundingClientRect();
    ripple.style.left = `${e.clientX - rect.left}px`;
    ripple.style.top  = `${e.clientY - rect.top}px`;
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 700);
    onRegister();
  };

  return (
    <section className={styles.hero} id="home">
      <canvas ref={matrixRef} className={styles.matrix} />
      <div className={styles.gridOverlay} />
      <div className={styles.scanLine} />
      <div className={styles.orb1} />
      <div className={styles.orb2} />

      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.badge}>
            <span className={styles.badgeDot} />
            Season 2026 &bull; Now Live
          </div>

          <h1 className={styles.title}>
            <span className={styles.titleLine1}>DOMINATE</span>
            <span className={styles.titleLine2}>THE ARENA</span>
          </h1>

          <p className={styles.subtitle}>
            Join the world's most elite esports platform. Compete in tournaments,
            build your team, and rise to legendary status.
          </p>

          <div className={styles.actions}>
            <button className={styles.primaryBtn} onClick={handleShockwave}>
              <span>Register &amp; Play Free</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
            <a
              href="#tournaments"
              className={styles.secondaryBtn}
              onClick={e => { e.preventDefault(); document.getElementById('tournaments')?.scrollIntoView({ behavior: 'smooth' }); }}
            >
              <span className={styles.playIcon}>▶</span>
              View Tournaments
            </a>
          </div>

          <div className={styles.statsRow}>
            {stats.map((s, i) => (
              <div key={i} className={styles.statItem}>
                <span className={styles.statValue}>{s.value}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.heroVisual}>
          <div className={styles.hexRing}>
            <div className={styles.hexInner}>
              <div className={styles.gameIcon}>🎮</div>
              <div className={styles.vsText}>VS</div>
            </div>
            <div className={styles.ring1} />
            <div className={styles.ring2} />
            <div className={styles.ring3} />
            <div className={styles.radarWrap}>
              <div className={styles.radarSweep} />
              <div className={styles.radarPing} />
            </div>
          </div>

          <div className={styles.floatingCard1}>
            <span className={styles.fcIcon}>🏆</span>
            <div>
              <div className={styles.fcLabel}>Grand Prix Finals</div>
              <div className={styles.fcValue}>$500,000 Prize</div>
            </div>
          </div>
          <div className={styles.floatingCard2}>
            <span className={styles.fcIcon}>⚡</span>
            <div>
              <div className={styles.fcLabel}>Live Now</div>
              <div className={styles.fcValue}>12 Matches Active</div>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.scrollHint}>
        <div className={styles.scrollWheel} />
        <span>Scroll to explore</span>
      </div>
    </section>
  );
}
