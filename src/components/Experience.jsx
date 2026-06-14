import { experience } from "../data/portfolio";
import { useScrollReveal } from "../hooks/useScrollReveal";
import styles from "./Experience.module.css";

export default function Experience() {
  const listRef = useScrollReveal();

  return (
    <section id="experience" className={styles.section}>
      <div className={styles.inner}>
        <p className={styles.label}>02 — Experience</p>
        <div ref={listRef} className={`${styles.list} stagger`}>
          {experience.map((e, i) => (
            <div key={i} className={styles.item}>
              <div className={styles.period}>{e.period}</div>
              <div className={styles.content}>
                <h3>{e.role}</h3>
                <p className={styles.company}><strong>{e.company}</strong> · {e.type}</p>
                <p>{e.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
