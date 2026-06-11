import styles from './CTA.module.css';

const perks = [
  { icon: '🎮', title: 'Free to Play', desc: 'Join any open tournament at no cost' },
  { icon: '💰', title: 'Win Real Prizes', desc: 'Cash rewards up to $1,000,000' },
  { icon: '🌍', title: 'Global Community', desc: 'Play with gamers from 186 countries' },
  { icon: '📊', title: 'Track Progress', desc: 'Advanced stats and performance metrics' },
];

export default function CTA({ onRegister }) {
  return (
    <section className={styles.cta}>
      <div className={styles.bgEffects}>
        <div className={styles.bgOrb1} />
        <div className={styles.bgOrb2} />
        <div className={styles.bgGrid} />
      </div>

      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.badge}>
            <span className={styles.badgeDot} />
            Limited spots available
          </div>

          <h2 className={styles.title}>
            Ready to Become a<br />
            <span className={styles.titleAccent}>Legend?</span>
          </h2>

          <p className={styles.subtitle}>
            Register today and get immediate access to exclusive tournaments,
            pro coaching, and the most competitive gaming community on the planet.
          </p>

          <div className={styles.perks}>
            {perks.map((p, i) => (
              <div key={i} className={styles.perk}>
                <span className={styles.perkIcon}>{p.icon}</span>
                <div>
                  <div className={styles.perkTitle}>{p.title}</div>
                  <div className={styles.perkDesc}>{p.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.actions}>
            <button className={styles.primaryBtn} onClick={onRegister}>
              Create Free Account
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
            <a href="#tournaments" className={styles.secondaryBtn} onClick={(e) => {
              e.preventDefault();
              document.getElementById('tournaments')?.scrollIntoView({ behavior: 'smooth' });
            }}>
              Browse Tournaments
            </a>
          </div>

          <p className={styles.disclaimer}>
            No credit card required • Free forever • Cancel anytime
          </p>
        </div>

        <div className={styles.visual}>
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <span className={styles.cardDot} style={{ background: '#ff5f57' }} />
              <span className={styles.cardDot} style={{ background: '#febc2e' }} />
              <span className={styles.cardDot} style={{ background: '#28c840' }} />
              <span className={styles.cardTitle}>NexusGG Profile</span>
            </div>
            <div className={styles.cardBody}>
              <div className={styles.avatar}>⚡</div>
              <div className={styles.profileName}>Your Username</div>
              <div className={styles.profileRank}>🏆 Rank: Unranked</div>
              <div className={styles.profileStats}>
                <div className={styles.profileStat}>
                  <span>0</span>
                  <small>Wins</small>
                </div>
                <div className={styles.profileStat}>
                  <span>—</span>
                  <small>KDA</small>
                </div>
                <div className={styles.profileStat}>
                  <span>$0</span>
                  <small>Earned</small>
                </div>
              </div>
              <button className={styles.cardBtn} onClick={onRegister}>Start Your Journey →</button>
            </div>
          </div>

          <div className={styles.floatBadge1}>
            <span>🏅</span> 124 Players joined today
          </div>
          <div className={styles.floatBadge2}>
            <span>🔥</span> Next tourney in 2h 14m
          </div>
        </div>
      </div>
    </section>
  );
}
