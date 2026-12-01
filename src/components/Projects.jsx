import { useState, useMemo } from "react";
import { projects } from "../data/portfolio";
import { useScrollReveal } from "../hooks/useScrollReveal";
import styles from "./Projects.module.css";

// Derive unique filter tags from all projects
const ALL = "All";
const filterTags = [ALL, ...Array.from(new Set(projects.flatMap(p => p.tags)))];

export default function Projects() {
  const [active, setActive] = useState(ALL);
  const headerRef = useScrollReveal();
  const gridRef = useScrollReveal();

  const filtered = useMemo(
    () => active === ALL ? projects : projects.filter(p => p.tags.includes(active)),
    [active]
  );

  return (
    <section id="projects" className={styles.section}>
      <div className={styles.inner}>
        <div ref={headerRef} className={`${styles.header} reveal`}>
          <p className={styles.label}>04 — Projects</p>
          <div className={styles.filters} role="group" aria-label="Filter projects">
            {filterTags.map(tag => (
              <button
                key={tag}
                className={`${styles.filterBtn} ${active === tag ? styles.filterActive : ""}`}
                onClick={() => setActive(tag)}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div ref={gridRef} className={`${styles.grid} stagger`}>
          {filtered.map((p, i) => (
            <div key={p.title} className={styles.card}>
              <div className={styles.thumb}>
                <span className={styles.thumbLabel}>Project Preview</span>
                <span className={styles.badge}>{p.badge}</span>
              </div>
              <div className={styles.body}>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <div className={styles.projectTags}>
                  {p.tags.map(t => (
                    <span
                      key={t}
                      className={`${styles.projectTag} ${active === t ? styles.projectTagActive : ""}`}
                      onClick={() => setActive(t)}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className={styles.footer}>
                  <div className={styles.dots}>
                    <span className={styles.dot} />
                    <span className={styles.dot} />
                    <span className={styles.dot} />
                  </div>
                  <div style={{ display: "flex", gap: "1rem" }}>
                    {p.link && (
                      <a href={p.link} className={styles.link} target="_blank" rel="noreferrer">Live demo →</a>
                    )}
                    {p.repo && (
                      <a href={p.repo} className={styles.link} target="_blank" rel="noreferrer">Code →</a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {filtered.length === 0 && (
            <p className={styles.empty}>No projects match this filter.</p>
          )}
        </div>
      </div>
    </section>
  );
}
