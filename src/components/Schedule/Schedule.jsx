import styles from './Schedule.module.css';

const matches = [
  {
    id: 1,
    date: 'Jun 12',
    time: '18:00 UTC',
    game: 'Valorant',
    gameIcon: '🎯',
    team1: { name: 'VOID STRIKERS', short: 'VDS', color: '#00f5ff' },
    team2: { name: 'PHANTOM RECON', short: 'PHR', color: '#ff2d55' },
    stage: 'Quarter Final',
    status: 'live',
    score: '12 — 9',
    viewers: '245K',
  },
  {
    id: 2,
    date: 'Jun 12',
    time: '20:00 UTC',
    game: 'CS2',
    gameIcon: '⚔️',
    team1: { name: 'SHADOW WOLVES', short: 'SWF', color: '#7b2fff' },
    team2: { name: 'IRON LEGION', short: 'IRL', color: '#ffb400' },
    stage: 'Semi Final',
    status: 'live',
    score: '7 — 5',
    viewers: '182K',
  },
  {
    id: 3,
    date: 'Jun 13',
    time: '14:00 UTC',
    game: 'Dota 2',
    gameIcon: '🌟',
    team1: { name: 'NEON HAWKS', short: 'NEH', color: '#39ff14' },
    team2: { name: 'CYBER WOLVES', short: 'CYW', color: '#00f5ff' },
    stage: 'Group Stage',
    status: 'upcoming',
    score: 'vs',
    viewers: null,
  },
  {
    id: 4,
    date: 'Jun 13',
    time: '17:00 UTC',
    game: 'Valorant',
    gameIcon: '🎯',
    team1: { name: 'APEX FORCE', short: 'APF', color: '#ff2d55' },
    team2: { name: 'ZERO GRAVITY', short: 'ZRG', color: '#7b2fff' },
    stage: 'Quarter Final',
    status: 'upcoming',
    score: 'vs',
    viewers: null,
  },
  {
    id: 5,
    date: 'Jun 14',
    time: '16:00 UTC',
    game: 'LoL',
    gameIcon: '⚡',
    team1: { name: 'THUNDER GODS', short: 'THG', color: '#ffb400' },
    team2: { name: 'DARK MATTER', short: 'DRM', color: '#7b2fff' },
    stage: 'Semi Final',
    status: 'upcoming',
    score: 'vs',
    viewers: null,
  },
  {
    id: 6,
    date: 'Jun 14',
    time: '19:00 UTC',
    game: 'Fortnite',
    gameIcon: '🚀',
    team1: { name: 'STORM RIDERS', short: 'STR', color: '#00f5ff' },
    team2: { name: 'PIXEL KINGS', short: 'PXK', color: '#ff2d55' },
    stage: 'Finals',
    status: 'upcoming',
    score: 'vs',
    viewers: null,
  },
  {
    id: 7,
    date: 'Jun 15',
    time: '18:00 UTC',
    game: 'CS2',
    gameIcon: '⚔️',
    team1: { name: 'VOID STRIKERS', short: 'VDS', color: '#00f5ff' },
    team2: { name: 'SHADOW WOLVES', short: 'SWF', color: '#7b2fff' },
    stage: 'Grand Final',
    status: 'upcoming',
    score: 'vs',
    viewers: null,
  },
];

export default function Schedule() {
  return (
    <section className={styles.schedule} id="schedule">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.sectionTag}>Match Schedule</span>
          <h2 className={styles.title}>
            Upcoming <span className={styles.titleAccent}>Battles</span>
          </h2>
          <p className={styles.subtitle}>
            Track all live and upcoming matches across every tournament in real time.
          </p>
        </div>

        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Date / Time</th>
                <th>Game</th>
                <th>Match</th>
                <th>Stage</th>
                <th>Score</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {matches.map(m => (
                <tr key={m.id} className={`${styles.row} ${m.status === 'live' ? styles.liveRow : ''}`}>
                  <td>
                    <span className={styles.date}>{m.date}</span>
                    <span className={styles.time}>{m.time}</span>
                  </td>
                  <td>
                    <div className={styles.gameCell}>
                      <span className={styles.gameEmoji}>{m.gameIcon}</span>
                      <span className={styles.gameName}>{m.game}</span>
                    </div>
                  </td>
                  <td>
                    <div className={styles.teamsCell}>
                      <span className={styles.teamBadge} style={{ borderColor: m.team1.color, color: m.team1.color }}>
                        {m.team1.short}
                      </span>
                      <span className={styles.vsLabel}>VS</span>
                      <span className={styles.teamBadge} style={{ borderColor: m.team2.color, color: m.team2.color }}>
                        {m.team2.short}
                      </span>
                    </div>
                  </td>
                  <td><span className={styles.stage}>{m.stage}</span></td>
                  <td>
                    <span className={`${styles.score} ${m.status === 'live' ? styles.scoreActive : ''}`}>
                      {m.score}
                    </span>
                  </td>
                  <td>
                    {m.status === 'live' ? (
                      <div className={styles.liveStatus}>
                        <span className={styles.liveDot} />
                        LIVE
                        {m.viewers && <span className={styles.viewers}>{m.viewers} watching</span>}
                      </div>
                    ) : (
                      <span className={styles.upcomingStatus}>Upcoming</span>
                    )}
                  </td>
                  <td>
                    <a href="#" className={styles.watchBtn} onClick={e => e.preventDefault()}>
                      {m.status === 'live' ? 'Watch' : 'Remind'}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className={styles.mobileCards}>
          {matches.map(m => (
            <div key={m.id} className={`${styles.mobileCard} ${m.status === 'live' ? styles.mobileCardLive : ''}`}>
              <div className={styles.mobileCardTop}>
                <div className={styles.gameCell}>
                  <span className={styles.gameEmoji}>{m.gameIcon}</span>
                  <span className={styles.gameName}>{m.game}</span>
                </div>
                {m.status === 'live' ? (
                  <div className={styles.liveStatus}>
                    <span className={styles.liveDot} />
                    LIVE
                  </div>
                ) : (
                  <span className={styles.upcomingStatus}>Upcoming</span>
                )}
              </div>
              <div className={styles.mobileTeams}>
                <span className={styles.teamBadge} style={{ borderColor: m.team1.color, color: m.team1.color }}>
                  {m.team1.short}
                </span>
                <span className={`${styles.score} ${m.status === 'live' ? styles.scoreActive : ''}`}>
                  {m.score}
                </span>
                <span className={styles.teamBadge} style={{ borderColor: m.team2.color, color: m.team2.color }}>
                  {m.team2.short}
                </span>
              </div>
              <div className={styles.mobileCardBottom}>
                <span className={styles.date}>{m.date}</span>
                <span className={styles.time}>{m.time}</span>
                <span className={styles.stage}>{m.stage}</span>
                <a href="#" className={styles.watchBtn} onClick={e => e.preventDefault()}>
                  {m.status === 'live' ? 'Watch' : 'Remind'}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
