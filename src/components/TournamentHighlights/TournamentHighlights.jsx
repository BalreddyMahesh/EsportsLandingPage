import { useEffect, useRef, useState } from 'react';
import styles from './TournamentHighlights.module.css';

const champion = {
  title: 'GRAND PRIX WORLD SERIES',
  subtitle: 'Season 2026 — Grand Final',
  date: 'June 8, 2026',
  winner: 'VOID STRIKERS',
  winnerTag: 'VDS',
  runner: 'SHADOW WOLVES',
  runnerTag: 'SWF',
  score: '16 — 9',
  prize: '$500,000',
  viewers: '3.2M',
  game: 'CS2',
  gameIcon: '⚔️',
};

const results = [
  { id: 1, t1: 'VDS', t2: 'PHR', s1: 16, s2:  8, game: 'CS2',      stage: 'Semi Final',    date: 'Jun 7', winner: 1 },
  { id: 2, t1: 'SWF', t2: 'IRL', s1: 13, s2: 11, game: 'Valorant',  stage: 'Semi Final',    date: 'Jun 7', winner: 1 },
  { id: 3, t1: 'NEH', t2: 'APF', s1:  2, s2:  0, game: 'Dota 2',    stage: 'Quarter Final', date: 'Jun 6', winner: 1 },
  { id: 4, t1: 'ZRG', t2: 'DRM', s1:  3, s2:  1, game: 'LoL',       stage: 'Quarter Final', date: 'Jun 6', winner: 1 },
  { id: 5, t1: 'STR', t2: 'CYW', s1: 11, s2: 14, game: 'CS2',       stage: 'Group B',       date: 'Jun 5', winner: 2 },
  { id: 6, t1: 'THG', t2: 'PXK', s1:  2, s2:  2, game: 'Dota 2',    stage: 'Group A',       date: 'Jun 5', winner: 0 },
];

const mvps = [
  {
    rank: 1, icon: '🥇', color: '#ffd700',
    name: 'NightHawk',  team: 'VOID STRIKERS',  role: 'Duelist',
    kills: 312, deaths: 65,  assists: 108,
    kda: '4.8', rating: '1.42', hs: '68%', maps: 14,
  },
  {
    rank: 2, icon: '🥈', color: '#c0c0c0',
    name: 'CryptoKing', team: 'SHADOW WOLVES',  role: 'AWPer',
    kills: 287, deaths: 68,  assists:  94,
    kda: '4.2', rating: '1.31', hs: '55%', maps: 14,
  },
  {
    rank: 3, icon: '🥉', color: '#cd7f32',
    name: 'DragonFire', team: 'PHANTOM RECON',  role: 'Carry',
    kills: 261, deaths: 67,  assists: 120,
    kda: '3.9', rating: '1.24', hs: '44%', maps: 12,
  },
];

const ticker = [
  '⚡ VDS defeat SWF 16-9 in Grand Final',
  '🏆 NightHawk wins MVP with 1.42 rating',
  '💰 $500,000 distributed to top 8 teams',
  '🔥 3.2M peak viewers — new record',
  '📅 Season 2026 Playoffs begin July 15',
  '🎯 Registrations open for Rookie Invitational',
];

export default function TournamentHighlights() {
  const matrixRef = useRef(null);
  const [tickIdx, setTickIdx] = useState(0);

  /* Matrix rain background */
  useEffect(() => {
    const canvas = matrixRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    const CHARS = '01BATTLEKILLWINGAMEZONE!><#$';
    let cols, drops;

    const init = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      const fs = 13;
      cols  = Math.floor(canvas.width / fs);
      drops = Array.from({ length: cols }, () => Math.random() * -60);
    };
    init();
    window.addEventListener('resize', init);

    const draw = () => {
      ctx.fillStyle = 'rgba(0,0,0,0.065)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      const fs = 13;
      drops.forEach((y, i) => {
        const char = CHARS[Math.floor(Math.random() * CHARS.length)];
        ctx.fillStyle = Math.random() > 0.96 ? '#fff' : '#6b0000';
        ctx.font = `${fs}px monospace`;
        ctx.fillText(char, i * fs, y * fs);
        if (y * fs > canvas.height && Math.random() > 0.978) drops[i] = 0;
        drops[i] += 0.4;
      });
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', init); };
  }, []);

  /* Ticker rotation */
  useEffect(() => {
    const iv = setInterval(() => setTickIdx(i => (i + 1) % ticker.length), 3500);
    return () => clearInterval(iv);
  }, []);

  return (
    <section className={styles.section} id="highlights">
      <canvas ref={matrixRef} className={styles.matrix} />
      <div className={styles.scanLine} />

      {/* Live ticker */}
      <div className={styles.ticker}>
        <span className={styles.tickerLive}>
          <span className={styles.liveDot} /> LIVE UPDATES
        </span>
        <div className={styles.tickerMsg} key={tickIdx}>{ticker[tickIdx]}</div>
      </div>

      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.sectionTag}>Tournament Highlights</span>
          <h2 className={styles.title}>
            Latest <span className={styles.titleAccent}>Battle Results</span>
          </h2>
          <p className={styles.subtitle}>
            Champions crowned, records shattered, legends made. Relive the action.
          </p>
        </div>

        {/* ── Champion spotlight ── */}
        <div className={styles.spotlight}>
          <div className={styles.spotlightGlow} />
          <div className={styles.spotlightBadge}>🏆 TOURNAMENT CHAMPION</div>

          <div className={styles.spotlightTop}>
            <div className={styles.spotlightMeta}>
              <span className={styles.spotlightGame}>{champion.gameIcon} {champion.game}</span>
              <span className={styles.spotlightDate}>{champion.date}</span>
            </div>
            <h3 className={styles.spotlightTitle}>{champion.title}</h3>
            <p className={styles.spotlightSub}>{champion.subtitle}</p>
          </div>

          <div className={styles.scoreboard}>
            <div className={`${styles.teamSide} ${styles.winnerSide}`}>
              <div className={styles.teamTag} style={{ color: '#ff1a1a', borderColor: '#ff1a1a' }}>{champion.winnerTag}</div>
              <div className={styles.teamFull}>{champion.winner}</div>
              <div className={styles.winLabel}>CHAMPION</div>
            </div>

            <div className={styles.scoreCenter}>
              <div className={styles.scoreNum}>{champion.score}</div>
              <div className={styles.scoreLabel}>FINAL</div>
              <div className={styles.fireEmoji}>🔥</div>
            </div>

            <div className={styles.teamSide}>
              <div className={styles.teamTag} style={{ color: '#888', borderColor: '#444' }}>{champion.runnerTag}</div>
              <div className={styles.teamFull} style={{ color: 'var(--text-secondary)' }}>{champion.runner}</div>
              <div className={styles.runnerLabel}>RUNNER UP</div>
            </div>
          </div>

          <div className={styles.spotlightStats}>
            <div className={styles.sStat}>
              <span className={styles.sStatVal}>{champion.prize}</span>
              <span className={styles.sStatLbl}>Prize Pool</span>
            </div>
            <div className={styles.sDivider} />
            <div className={styles.sStat}>
              <span className={styles.sStatVal}>{champion.viewers}</span>
              <span className={styles.sStatLbl}>Peak Viewers</span>
            </div>
            <div className={styles.sDivider} />
            <div className={styles.sStat}>
              <span className={styles.sStatVal}>5</span>
              <span className={styles.sStatLbl}>Maps Played</span>
            </div>
          </div>
        </div>

        {/* ── Bottom grid: results + mvp ── */}
        <div className={styles.bottomGrid}>

          {/* Recent results */}
          <div className={styles.resultsPanel}>
            <h4 className={styles.panelTitle}>
              <span className={styles.panelDot} />
              Recent Results
            </h4>
            <div className={styles.resultsList}>
              {results.map((r, i) => (
                <div
                  key={r.id}
                  className={styles.resultRow}
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className={styles.resultGame}>{r.game}</div>

                  <div className={styles.resultTeams}>
                    <span className={r.winner === 1 ? styles.resultWinner : styles.resultLoser}>
                      {r.t1}
                    </span>
                    <div className={styles.resultScore}>
                      <span className={r.winner === 1 ? styles.scoreWin : r.winner === 0 ? styles.scoreDraw : styles.scoreLose}>
                        {r.s1}
                      </span>
                      <span className={styles.scoreDash}>—</span>
                      <span className={r.winner === 2 ? styles.scoreWin : r.winner === 0 ? styles.scoreDraw : styles.scoreLose}>
                        {r.s2}
                      </span>
                    </div>
                    <span className={r.winner === 2 ? styles.resultWinner : styles.resultLoser}>
                      {r.t2}
                    </span>
                  </div>

                  <div className={styles.resultMeta}>
                    <span className={styles.resultStage}>{r.stage}</span>
                    <span className={styles.resultDate}>{r.date}</span>
                  </div>

                  <div className={styles.resultIndicator}
                    style={{
                      background: r.winner === 0 ? '#ffd700' : r.winner === 1 ? 'var(--primary)' : '#555',
                      boxShadow: r.winner === 0 ? '0 0 6px #ffd700' : r.winner === 1 ? '0 0 6px var(--primary)' : 'none',
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Top performers */}
          <div className={styles.mvpPanel}>
            <h4 className={styles.panelTitle}>
              <span className={styles.panelDot} />
              Top Performers
            </h4>
            <div className={styles.mvpList}>
              {mvps.map((m, i) => (
                <div
                  key={i}
                  className={styles.mvpCard}
                  style={{ animationDelay: `${i * 0.15}s` }}
                >
                  {/* Header row */}
                  <div className={styles.mvpHeader}>
                    <span className={styles.mvpRank}>{m.icon}</span>
                    <div className={styles.mvpInfo}>
                      <span className={styles.mvpName}>{m.name}</span>
                      <span className={styles.mvpMeta}>{m.team}</span>
                    </div>
                    <span className={styles.mvpRole}>{m.role}</span>
                  </div>

                  {/* Stats row */}
                  <div className={styles.mvpStats}>
                    <div className={styles.mvpStat}>
                      <span style={{ color: m.color }}>{m.rating}</span>
                      <small>Rating</small>
                    </div>
                    <div className={styles.mvpStat}>
                      <span>{m.kda}</span>
                      <small>KDA</small>
                    </div>
                    <div className={styles.mvpStat}>
                      <span>{m.kills}</span>
                      <small>Kills</small>
                    </div>
                    <div className={styles.mvpStat}>
                      <span>{m.hs}</span>
                      <small>HS%</small>
                    </div>
                  </div>

                  {/* Rating bar */}
                  <div className={styles.mvpBarWrap}>
                    <div className={styles.mvpBarTrack}>
                      <div
                        className={styles.mvpBarFill}
                        style={{ width: `${(parseFloat(m.rating) / 1.5) * 100}%`, background: m.color }}
                      />
                    </div>
                    <span className={styles.mvpBarLabel} style={{ color: m.color }}>{m.rating} / 1.50</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
