import styles from './Footer.module.css';

const links = {
  Platform: [
    { label: 'Tournaments', href: '#tournaments' },
    { label: 'Teams', href: '#teams' },
    { label: 'Schedule', href: '#schedule' },
    { label: 'Statistics', href: '#statistics' },
    { label: 'Leaderboard', href: '#' },
  ],
  Company: [
    { label: 'About Us', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Press', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Contact', href: '#' },
  ],
  Support: [
    { label: 'Help Center', href: '#' },
    { label: 'Community', href: '#' },
    { label: 'API Docs', href: '#' },
    { label: 'Status', href: '#' },
    { label: 'Rules', href: '#' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Cookie Policy', href: '#' },
    { label: 'Refund Policy', href: '#' },
  ],
};

const socials = [
  { name: 'Twitter', icon: '𝕏', href: '#', color: '#1d9bf0' },
  { name: 'Discord', icon: '💬', href: '#', color: '#5865f2' },
  { name: 'YouTube', icon: '▶', href: '#', color: '#ff0000' },
  { name: 'Twitch', icon: '📺', href: '#', color: '#9147ff' },
  { name: 'Instagram', icon: '📷', href: '#', color: '#e1306c' },
  { name: 'TikTok', icon: '🎵', href: '#', color: '#00f2ea' },
];

const games = ['Valorant', 'CS2', 'Dota 2', 'League of Legends', 'Fortnite', 'Street Fighter 6', 'Apex Legends', 'Rocket League'];

const handleScroll = (e, href) => {
  e.preventDefault();
  if (href === '#') return;
  const id = href.slice(1);
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

export default function Footer({ onRegister }) {
  return (
    <footer className={styles.footer}>
      <div className={styles.topBar}>
        <div className={styles.topBarContent}>
          <div className={styles.newsletter}>
            <div>
              <h3>Stay in the Game</h3>
              <p>Get tournament alerts, match updates, and exclusive offers.</p>
            </div>
            <div className={styles.newsletterForm}>
              <input
                type="email"
                placeholder="Enter your email"
                className={styles.emailInput}
                onKeyDown={(e) => e.key === 'Enter' && e.preventDefault()}
              />
              <button className={styles.subscribeBtn}>Subscribe</button>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.main}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <span className={styles.logoIcon}>⚡</span>
            <span className={styles.logoText}>NEXUS<span className={styles.logoAccent}>GG</span></span>
          </div>
          <p className={styles.brandDesc}>
            The world's premier esports platform. Built for competitors, by competitors.
            Join millions of players and compete for glory.
          </p>
          <div className={styles.socials}>
            {socials.map(s => (
              <a
                key={s.name}
                href={s.href}
                className={styles.socialLink}
                style={{ '--social-color': s.color }}
                onClick={(e) => e.preventDefault()}
                aria-label={s.name}
                title={s.name}
              >
                {s.icon}
              </a>
            ))}
          </div>
          <button className={styles.registerBtn} onClick={onRegister}>
            Register Free →
          </button>
        </div>

        <div className={styles.linksGrid}>
          {Object.entries(links).map(([group, items]) => (
            <div key={group} className={styles.linkGroup}>
              <h4 className={styles.linkGroupTitle}>{group}</h4>
              <ul>
                {items.map(item => (
                  <li key={item.label}>
                    <a href={item.href} className={styles.footerLink} onClick={(e) => handleScroll(e, item.href)}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.gamesTicker}>
        <div className={styles.tickerTrack}>
          {[...games, ...games].map((g, i) => (
            <span key={i} className={styles.tickerItem}>
              <span className={styles.tickerDot} />
              {g}
            </span>
          ))}
        </div>
      </div>

      <div className={styles.bottom}>
        <p className={styles.copyright}>
          © 2026 NexusGG. All rights reserved. Built with ❤️ for the gaming community.
        </p>
        <div className={styles.bottomLinks}>
          <a href="#" onClick={e => e.preventDefault()} className={styles.bottomLink}>Privacy</a>
          <a href="#" onClick={e => e.preventDefault()} className={styles.bottomLink}>Terms</a>
          <a href="#" onClick={e => e.preventDefault()} className={styles.bottomLink}>Cookies</a>
        </div>
      </div>
    </footer>
  );
}
