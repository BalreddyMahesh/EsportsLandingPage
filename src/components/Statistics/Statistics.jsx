import { useEffect, useRef, useState } from 'react';
import styles from './Statistics.module.css';

const stats = [
  { icon: '🏆', value: 2847, suffix: '',   label: 'Tournaments Hosted', color: '#ffd700', desc: 'Since 2019' },
  { icon: '👥', value: 1.2,  suffix: 'M+', label: 'Registered Players', color: '#ff1a1a', desc: 'Worldwide' },
  { icon: '💰', value: 15,   suffix: 'M+', label: 'Total Prize Money',   prefix: '$', color: '#39ff14', desc: 'Distributed' },
  { icon: '🌍', value: 186,  suffix: '',   label: 'Countries Reached',   color: '#ff4d00', desc: 'Global Presence' },
  { icon: '📺', value: 98,   suffix: 'M',  label: 'Total Viewers',       color: '#cc0000', desc: 'Last Year' },
  { icon: '⚡', value: 99.9, suffix: '%',  label: 'Platform Uptime',     color: '#ff1a1a', desc: 'Reliability' },
];

const achievements = [
  { year: '2019', title: 'Founded NexusGG', desc: 'Started with 500 players and 3 games' },
  { year: '2020', title: 'First Major Tournament', desc: 'Grand Prix Series reaches 1M viewers' },
  { year: '2021', title: 'Global Expansion', desc: 'Expanded to 50+ countries' },
  { year: '2022', title: '$5M Prize Pool Milestone', desc: 'Broke records with landmark event' },
  { year: '2023', title: 'Mobile Platform Launch', desc: '2M mobile players join within 6 months' },
  { year: '2026', title: 'World Championship', desc: 'Largest ever $1M single-event prize pool' },
];

function useCountUp(target, duration = 2000, isVisible) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!isVisible) return;
    let start = 0;
    const startTime = Date.now();
    const tick = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = start + (target - start) * eased;
      setCount(current);
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [target, duration, isVisible]);
  return count;
}

function StatCard({ stat }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const count = useCountUp(stat.value, 2000, visible);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const displayValue = count % 1 === 0 || stat.value < 10
    ? count.toFixed(stat.value < 10 ? 1 : 0)
    : count.toFixed(1);

  return (
    <div ref={ref} className={styles.statCard} style={{ '--card-color': stat.color }}>
      <div className={styles.statIcon}>{stat.icon}</div>
      <div className={styles.statNumber}>
        {stat.prefix}<span>{displayValue}</span>{stat.suffix}
      </div>
      <div className={styles.statLabel}>{stat.label}</div>
      <div className={styles.statDesc}>{stat.desc}</div>
      <div className={styles.statGlow} style={{ background: `radial-gradient(circle, ${stat.color}20 0%, transparent 70%)` }} />
    </div>
  );
}

export default function Statistics() {
  return (
    <section className={styles.statistics} id="statistics">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.sectionTag}>Statistics & Achievements</span>
          <h2 className={styles.title}>
            Numbers That<br />
            <span className={styles.titleAccent}>Define Greatness</span>
          </h2>
          <p className={styles.subtitle}>
            Seven years of building the world's premier esports ecosystem.
          </p>
        </div>

        {/* Radar widget */}
        <div className={styles.radarWidget}>
          <div className={styles.radarCircle} />
          <div className={styles.radarCircle} />
          <div className={styles.radarCircle} />
          <div className={styles.radarSweepEl} />
        </div>

        <div className={styles.statsGrid}>
          {stats.map((s, i) => <StatCard key={i} stat={s} />)}
        </div>

        <div className={styles.timeline}>
          <h3 className={styles.timelineTitle}>Our Journey</h3>
          <div className={styles.timelineTrack}>
            {achievements.map((a, i) => (
              <div key={i} className={`${styles.timelineItem} ${i % 2 === 0 ? styles.timelineTop : styles.timelineBottom}`}>
                <div className={styles.timelineContent}>
                  <span className={styles.timelineYear}>{a.year}</span>
                  <h4 className={styles.timelineItemTitle}>{a.title}</h4>
                  <p className={styles.timelineDesc}>{a.desc}</p>
                </div>
                <div className={styles.timelineDot} />
              </div>
            ))}
            <div className={styles.timelineLine} />
          </div>
        </div>
      </div>
    </section>
  );
}
