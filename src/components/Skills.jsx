import { skills } from "../data/portfolio";
import { useScrollReveal } from "../hooks/useScrollReveal";
import styles from "./Skills.module.css";

export default function Skills() {
  const gridRef = useScrollReveal();

  return (
    <section id="skills" className={styles.section}>
      <div className={styles.inner}>
        <p className={styles.label}>03 — Skills</p>
        <div ref={gridRef} className={`${styles.grid} stagger`}>
          {skills.map(s => (
            <div key={s.name} className={styles.card}>
              <div className={styles.icon}>{s.icon}</div>
              <h3>{s.name}</h3>
              <p>{s.desc}</p>
              <div className={styles.tags}>
                {s.tags.map(t => <span key={t} className={styles.tag}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
