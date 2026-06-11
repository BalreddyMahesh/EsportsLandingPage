import styles from './Tournaments.module.css';

const tournaments = [
  {
    id: 1,
    tag: 'FEATURED',
    tagColor: 'gold',
    icon: '🏆',
    title: 'World Championship 2026',
    game: 'Valorant',
    prize: '$1,000,000',
    date: 'Jul 15 – Aug 5, 2026',
    teams: '128 Teams',
    status: 'Registration Open',
    statusColor: 'green',
    bg: 'linear-gradient(135deg, rgba(255, 180, 0, 0.12), rgba(255, 45, 85, 0.08))',
    border: 'rgba(255, 180, 0, 0.3)',
  },
  {
    id: 2,
    tag: 'LIVE',
    tagColor: 'red',
    icon: '⚔️',
    title: 'Grand Prix Series',
    game: 'CS2',
    prize: '$500,000',
    date: 'Jun 10 – Jun 30, 2026',
    teams: '64 Teams',
    status: 'Live Now',
    statusColor: 'red',
    bg: 'linear-gradient(135deg, rgba(255, 45, 85, 0.12), rgba(123, 47, 255, 0.08))',
    border: 'rgba(255, 45, 85, 0.3)',
  },
  {
    id: 3,
    tag: 'UPCOMING',
    tagColor: 'blue',
    icon: '🎯',
    title: 'Pro League Season 8',
    game: 'League of Legends',
    prize: '$250,000',
    date: 'Sep 1 – Oct 20, 2026',
    teams: '32 Teams',
    status: 'Coming Soon',
    statusColor: 'blue',
    bg: 'linear-gradient(135deg, rgba(0, 245, 255, 0.1), rgba(123, 47, 255, 0.06))',
    border: 'rgba(0, 245, 255, 0.25)',
  },
  {
    id: 4,
    tag: 'OPEN',
    tagColor: 'green',
    icon: '🚀',
    title: 'Rookie Invitational',
    game: 'Fortnite',
    prize: '$100,000',
    date: 'Jul 1 – Jul 10, 2026',
    teams: '256 Teams',
    status: 'Registration Open',
    statusColor: 'green',
    bg: 'linear-gradient(135deg, rgba(57, 255, 20, 0.08), rgba(0, 245, 255, 0.06))',
    border: 'rgba(57, 255, 20, 0.25)',
  },
  {
    id: 5,
    tag: 'UPCOMING',
    tagColor: 'blue',
    icon: '🌟',
    title: 'Legends Cup 2026',
    game: 'Dota 2',
    prize: '$750,000',
    date: 'Nov 1 – Nov 25, 2026',
    teams: '16 Teams',
    status: 'Invite Only',
    statusColor: 'purple',
    bg: 'linear-gradient(135deg, rgba(123, 47, 255, 0.12), rgba(0, 245, 255, 0.06))',
    border: 'rgba(123, 47, 255, 0.3)',
  },
  {
    id: 6,
    tag: 'OPEN',
    tagColor: 'green',
    icon: '🎮',
    title: 'Street Fighter Open',
    game: 'Street Fighter 6',
    prize: '$50,000',
    date: 'Jun 20 – Jun 22, 2026',
    teams: '512 Players',
    status: 'Registration Open',
    statusColor: 'green',
    bg: 'linear-gradient(135deg, rgba(255, 140, 0, 0.1), rgba(255, 45, 85, 0.06))',
    border: 'rgba(255, 140, 0, 0.25)',
  },
];

const tagColors = {
  gold: { bg: 'rgba(255,180,0,0.15)', color: '#ffb400' },
  red: { bg: 'rgba(255,45,85,0.15)', color: '#ff2d55' },
  blue: { bg: 'rgba(0,245,255,0.12)', color: '#00f5ff' },
  green: { bg: 'rgba(57,255,20,0.12)', color: '#39ff14' },
  purple: { bg: 'rgba(123,47,255,0.15)', color: '#9b59ff' },
};

const statusDot = {
  green: '#39ff14',
  red: '#ff2d55',
  blue: '#00f5ff',
  purple: '#9b59ff',
};

export default function Tournaments({ onRegister }) {
  return (
    <section className={styles.tournaments} id="tournaments">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.sectionTag}>Tournaments</span>
          <h2 className={styles.title}>
            Compete for<br />
            <span className={styles.titleAccent}>Glory & Prizes</span>
          </h2>
          <p className={styles.subtitle}>
            From grassroots competitions to world-class championship events,
            find the tournament that matches your skill level.
          </p>
        </div>

        <div className={styles.grid}>
          {tournaments.map(t => (
            <div
              key={t.id}
              className={`${styles.card} ${t.tag === 'FEATURED' ? styles.featured : ''}`}
              style={{ background: t.bg, borderColor: t.border }}
            >
              <div className={styles.cardTop}>
                <span
                  className={styles.tag}
                  style={{ background: tagColors[t.tagColor].bg, color: tagColors[t.tagColor].color }}
                >
                  {t.tag}
                </span>
                <span className={styles.gameIcon}>{t.icon}</span>
              </div>

              <div className={styles.cardBody}>
                <p className={styles.gameName}>{t.game}</p>
                <h3 className={styles.cardTitle}>{t.title}</h3>

                <div className={styles.prizeRow}>
                  <span className={styles.prizeLabel}>Prize Pool</span>
                  <span className={styles.prize}>{t.prize}</span>
                </div>

                <div className={styles.infoGrid}>
                  <div className={styles.infoItem}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    {t.date}
                  </div>
                  <div className={styles.infoItem}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 00-3-3.87" /><path d="M16 3.13a4 4 0 010 7.75" />
                    </svg>
                    {t.teams}
                  </div>
                </div>
              </div>

              <div className={styles.cardFooter}>
                <div className={styles.status}>
                  <span className={styles.statusDot} style={{ background: statusDot[t.statusColor], boxShadow: `0 0 6px ${statusDot[t.statusColor]}` }} />
                  {t.status}
                </div>
                <button className={styles.joinBtn} onClick={onRegister}>
                  {t.status === 'Live Now' ? 'Watch Live' : 'Join Now'}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.viewAll}>
          <button className={styles.viewAllBtn} onClick={onRegister}>
            View All Tournaments
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
