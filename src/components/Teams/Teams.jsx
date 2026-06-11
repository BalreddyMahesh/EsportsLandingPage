import { useState } from 'react';
import styles from './Teams.module.css';

const teams = [
  {
    id: 1,
    name: 'VOID STRIKERS',
    tag: 'VDS',
    rank: '#1',
    wins: 124,
    losses: 18,
    winRate: '87%',
    color: '#00f5ff',
    initials: 'VS',
    region: 'NA',
    speciality: 'Valorant',
    players: [
      { name: 'NightHawk', role: 'Duelist', kills: '28.4', avatar: 'N', color: '#ff2d55' },
      { name: 'SilentBlade', role: 'Controller', kills: '22.1', avatar: 'S', color: '#7b2fff' },
      { name: 'IronWill', role: 'Initiator', kills: '19.8', avatar: 'I', color: '#00f5ff' },
      { name: 'GhostLine', role: 'Sentinel', kills: '16.5', avatar: 'G', color: '#39ff14' },
      { name: 'RedPulse', role: 'Duelist', kills: '24.7', avatar: 'R', color: '#ffb400' },
    ],
  },
  {
    id: 2,
    name: 'SHADOW WOLVES',
    tag: 'SWF',
    rank: '#2',
    wins: 108,
    losses: 26,
    winRate: '81%',
    color: '#7b2fff',
    initials: 'SW',
    region: 'EU',
    speciality: 'CS2',
    players: [
      { name: 'CryptoKing', role: 'AWPer', kills: '31.2', avatar: 'C', color: '#7b2fff' },
      { name: 'StormRider', role: 'Rifler', kills: '26.8', avatar: 'S', color: '#00f5ff' },
      { name: 'VoidWalker', role: 'IGL', kills: '20.3', avatar: 'V', color: '#ff2d55' },
      { name: 'FlashPoint', role: 'Rifler', kills: '23.9', avatar: 'F', color: '#39ff14' },
      { name: 'NeonEdge', role: 'Support', kills: '18.6', avatar: 'N', color: '#ffb400' },
    ],
  },
  {
    id: 3,
    name: 'PHANTOM RECON',
    tag: 'PHR',
    rank: '#3',
    wins: 95,
    losses: 32,
    winRate: '75%',
    color: '#ff2d55',
    initials: 'PR',
    region: 'APAC',
    speciality: 'Dota 2',
    players: [
      { name: 'DragonFire', role: 'Carry', kills: '18.9', avatar: 'D', color: '#ff2d55' },
      { name: 'LunarTide', role: 'Mid', kills: '22.4', avatar: 'L', color: '#7b2fff' },
      { name: 'StarForge', role: 'Support', kills: '12.1', avatar: 'S', color: '#00f5ff' },
      { name: 'TitanRush', role: 'Offlane', kills: '16.7', avatar: 'T', color: '#39ff14' },
      { name: 'PixelKing', role: 'Hard Support', kills: '9.3', avatar: 'P', color: '#ffb400' },
    ],
  },
];

export default function Teams() {
  const [activeTeam, setActiveTeam] = useState(0);
  const team = teams[activeTeam];

  return (
    <section className={styles.teams} id="teams">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.sectionTag}>Team Showcase</span>
          <h2 className={styles.title}>
            Meet the <span className={styles.titleAccent}>Elite Players</span>
          </h2>
          <p className={styles.subtitle}>
            The world's best competitive teams, each with their own legacy of victories.
          </p>
        </div>

        <div className={styles.teamTabs}>
          {teams.map((t, i) => (
            <button
              key={t.id}
              className={`${styles.teamTab} ${activeTeam === i ? styles.teamTabActive : ''}`}
              style={activeTeam === i ? { borderColor: t.color, color: t.color } : {}}
              onClick={() => setActiveTeam(i)}
            >
              <span className={styles.tabInitials} style={{ background: activeTeam === i ? t.color : undefined }}>
                {t.initials}
              </span>
              <span className={styles.tabName}>{t.name}</span>
              <span className={styles.tabRank}>{t.rank}</span>
            </button>
          ))}
        </div>

        <div className={styles.teamDetail} style={{ '--team-color': team.color }}>
          <div className={styles.teamInfo}>
            <div className={styles.teamLogo} style={{ borderColor: team.color, boxShadow: `0 0 30px ${team.color}40` }}>
              <span style={{ color: team.color, textShadow: `0 0 20px ${team.color}` }}>{team.initials}</span>
            </div>
            <div>
              <div className={styles.teamMeta}>
                <span className={styles.teamRegion}>{team.region}</span>
                <span className={styles.teamSpec}>{team.speciality}</span>
              </div>
              <h3 className={styles.teamName}>{team.name}</h3>
              <div className={styles.teamStats}>
                <div className={styles.tStat}>
                  <span className={styles.tStatVal} style={{ color: team.color }}>{team.wins}</span>
                  <span className={styles.tStatLbl}>Wins</span>
                </div>
                <div className={styles.tStat}>
                  <span className={styles.tStatVal}>{team.losses}</span>
                  <span className={styles.tStatLbl}>Losses</span>
                </div>
                <div className={styles.tStat}>
                  <span className={styles.tStatVal} style={{ color: '#39ff14' }}>{team.winRate}</span>
                  <span className={styles.tStatLbl}>Win Rate</span>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.winBar}>
            <div className={styles.winBarFill} style={{ width: team.winRate, background: team.color }} />
          </div>

          <div className={styles.roster}>
            <h4 className={styles.rosterTitle}>Active Roster</h4>
            <div className={styles.playerGrid}>
              {team.players.map((p, i) => (
                <div key={i} className={styles.playerCard}>
                  <div className={styles.playerAvatar} style={{ background: `${p.color}20`, borderColor: `${p.color}60` }}>
                    <span style={{ color: p.color }}>{p.avatar}</span>
                  </div>
                  <div className={styles.playerInfo}>
                    <span className={styles.playerName}>{p.name}</span>
                    <span className={styles.playerRole}>{p.role}</span>
                  </div>
                  <div className={styles.playerKda}>
                    <span className={styles.kdaVal}>{p.kills}</span>
                    <span className={styles.kdaLbl}>Avg K</span>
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
