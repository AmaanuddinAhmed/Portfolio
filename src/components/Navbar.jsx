import { useState, useEffect } from "react";
import { meta } from "../data/portfolio";
import styles from "./Navbar.module.css";

const links = ["About", "Experience", "Skills", "Projects", "Contact"];

export default function Navbar({ theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleResumeDownload = () => {
    // Place your resume PDF at /public/resume.pdf
    const link = document.createElement("a");
    link.href = "/resume.pdf";
    link.download = `${meta.name.replace(" ", "_")}_Resume.pdf`;
    link.click();
  };

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.inner}>
        <a href="#hero" className={styles.logo}>{meta.name}</a>

        <ul className={styles.links}>
          {links.map(l => (
            <li key={l}>
              <a href={`#${l.toLowerCase()}`}>{l}</a>
            </li>
          ))}
        </ul>

        <div className={styles.actions}>
          <button
            className={styles.resumeBtn}
            onClick={handleResumeDownload}
            title="Download Resume"
          >
            Resume ↓
          </button>

          <button
            className={styles.themeBtn}
            onClick={onToggleTheme}
            aria-label="Toggle dark mode"
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? "☀" : "☾"}
          </button>
        </div>
      </div>
    </nav>
  );
}
