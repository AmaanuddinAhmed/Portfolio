import { meta } from "../data/portfolio";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.inner}>
        <p className={`${styles.eyebrow} fadeUp fadeUp-1`}>
          {meta.availability} · Based in {meta.location}
        </p>
        <h1 className={`${styles.name} fadeUp fadeUp-2`}>
          Software<br /><em>Developer</em>
        </h1>
        <p className={`${styles.sub} fadeUp fadeUp-3`}>
          I build thoughtful, performant web applications — turning complex problems into clean, maintainable code.
        </p>
        <div className={`${styles.actions} fadeUp fadeUp-4`}>
          <a className={`${styles.btn} ${styles.primary}`} href="#projects">View Projects</a>
          <a className={`${styles.btn} ${styles.outline}`} href="#contact">Get in Touch</a>
        </div>
        <div className={`${styles.stats} fadeUp fadeUp-5`}>
          {meta.stats.map(s => (
            <div key={s.label} className={styles.stat}>
              <span>{s.value}</span>
              <small>{s.label}</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
