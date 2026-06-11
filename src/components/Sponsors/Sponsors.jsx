import styles from './Sponsors.module.css';

const tierOne = [
  { name: 'RAZER', tagline: 'For Gamers. By Gamers.', color: '#39ff14', letter: 'R' },
  { name: 'NVIDIA', tagline: 'The Way It\'s Meant to Be Played', color: '#76b900', letter: 'N' },
  { name: 'INTEL', tagline: 'Experience What\'s Inside', color: '#0071c5', letter: 'I' },
];

const tierTwo = [
  { name: 'LOGITECH G', tagline: 'Play Advanced', color: '#00f5ff', letter: 'L' },
  { name: 'CORSAIR', tagline: 'Dominate With Confidence', color: '#ffd700', letter: 'C' },
  { name: 'ASUS ROG', tagline: 'Republic of Gamers', color: '#ff2d55', letter: 'A' },
  { name: 'STEELSERIES', tagline: 'Craft Your Setup', color: '#ff8c00', letter: 'S' },
];

const tierThree = [
  { name: 'HyperX', color: '#e60b0b', letter: 'H' },
  { name: 'BenQ', color: '#00a9e0', letter: 'B' },
  { name: 'Secretlab', color: '#c8a96e', letter: 'S' },
  { name: 'Monster Energy', color: '#a8e63d', letter: 'M' },
  { name: 'Red Bull', color: '#cc1e3c', letter: 'R' },
  { name: 'Discord', color: '#5865f2', letter: 'D' },
];

function SponsorCard({ sponsor, size = 'md' }) {
  return (
    <div className={`${styles.sponsorCard} ${styles[`size_${size}`]}`}>
      <div className={styles.sponsorLogo} style={{ borderColor: `${sponsor.color}40`, background: `${sponsor.color}10` }}>
        <span style={{ color: sponsor.color, textShadow: `0 0 12px ${sponsor.color}60` }}>{sponsor.letter}</span>
      </div>
      <div className={styles.sponsorName} style={{ color: sponsor.color }}>{sponsor.name}</div>
      {sponsor.tagline && <div className={styles.sponsorTagline}>{sponsor.tagline}</div>}
    </div>
  );
}

export default function Sponsors() {
  return (
    <section className={styles.sponsors} id="sponsors">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.sectionTag}>Sponsors & Partners</span>
          <h2 className={styles.title}>
            Backed by the <span className={styles.titleAccent}>Industry Leaders</span>
          </h2>
          <p className={styles.subtitle}>
            Partnering with the world's most trusted gaming and technology brands.
          </p>
        </div>

        <div className={styles.tierWrapper}>
          <div className={styles.tierLabel}>
            <span className={styles.tierBadge} style={{ background: 'rgba(255,215,0,0.1)', color: '#ffd700', borderColor: 'rgba(255,215,0,0.3)' }}>
              ⭐ Platinum Partners
            </span>
          </div>
          <div className={styles.tierOne}>
            {tierOne.map((s, i) => <SponsorCard key={i} sponsor={s} size="lg" />)}
          </div>
        </div>

        <div className={styles.tierWrapper}>
          <div className={styles.tierLabel}>
            <span className={styles.tierBadge} style={{ background: 'rgba(192,192,192,0.1)', color: '#c0c0c0', borderColor: 'rgba(192,192,192,0.3)' }}>
              🥈 Gold Partners
            </span>
          </div>
          <div className={styles.tierTwo}>
            {tierTwo.map((s, i) => <SponsorCard key={i} sponsor={s} size="md" />)}
          </div>
        </div>

        <div className={styles.tierWrapper}>
          <div className={styles.tierLabel}>
            <span className={styles.tierBadge} style={{ background: 'rgba(205,127,50,0.1)', color: '#cd7f32', borderColor: 'rgba(205,127,50,0.3)' }}>
              🥉 Community Partners
            </span>
          </div>
          <div className={styles.tierThree}>
            {tierThree.map((s, i) => <SponsorCard key={i} sponsor={s} size="sm" />)}
          </div>
        </div>

        <div className={styles.partnerCta}>
          <div className={styles.partnerCtaContent}>
            <h3>Become a Sponsor</h3>
            <p>Join our ecosystem and reach millions of passionate gamers worldwide.</p>
          </div>
          <a href="mailto:sponsors@nexusgg.gg" className={styles.partnerBtn}>
            Contact Us
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
