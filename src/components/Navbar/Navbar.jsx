import { useState, useEffect } from "react";
import styles from "./Navbar.module.css";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Tournaments", href: "#tournaments" },
  { label: "Teams", href: "#teams" },
  { label: "Schedule", href: "#schedule" },
  { label: "Stats", href: "#statistics" },
  { label: "Sponsors", href: "#sponsors" },
];

export default function Navbar({ onRegister }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = navLinks.map((l) => l.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActive(sections[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const id = href.slice(1);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
    setActive(id);
  };

  return (
    <>
      <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}>
        <div className={styles.container}>
          <a
            href="#home"
            className={styles.logo}
            onClick={(e) => handleNavClick(e, "#home")}
          >
            <span className={styles.logoIcon}>⚡</span>
            <span className={styles.logoText}>
              ESPORTS<span className={styles.logoAccent}>   ARENA</span>
            </span>
          </a>

          <ul className={`${styles.navLinks} ${menuOpen ? styles.open : ""}`}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`${styles.navLink} ${active === link.href.slice(1) ? styles.navLinkActive : ""}`}
                  onClick={(e) => handleNavClick(e, link.href)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className={styles.mobileRegister}>
              <button
                className={styles.registerBtnMobile}
                onClick={() => {
                  onRegister();
                  setMenuOpen(false);
                }}
              >
                Register Now
              </button>
            </li>
          </ul>

          <div className={styles.navActions}>
            <button className={styles.registerBtn} onClick={onRegister}>
              <span>Register Now</span>
            </button>
            <button
              className={`${styles.hamburger} ${menuOpen ? styles.hamburgerOpen : ""}`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </nav>

      {/* Overlay sits OUTSIDE <nav> so it never competes with nav's stacking context.
          z-index 999 keeps it below nav (1000) but above page content. */}
      {menuOpen && (
        <div className={styles.overlay} onClick={() => setMenuOpen(false)} />
      )}
    </>
  );
}
