import { meta } from "../data/portfolio";
import { useScrollReveal } from "../hooks/useScrollReveal";
import styles from "./About.module.css";

export default function About() {
  const imgRef = useScrollReveal();
  const bodyRef = useScrollReveal();

  return (
    <section id="about" className={styles.about}>
      <div className={styles.inner}>
        <p className={styles.label}>01 — About me</p>
        <div className={styles.grid}>
          <div ref={imgRef} className={`${styles.imgWrap} reveal-left`}>
            <img src="/amaan.png" alt="Amaan" className={styles.photo} />
            <div className={styles.tag}>
              <p>Open to full-time &amp; freelance</p>
              <small>Remote · Hybrid · On-site</small>
            </div>
          </div>
          <div ref={bodyRef} className={`${styles.body} reveal`}>
            <h2>Building things that work, beautifully.</h2>
            {meta.bio.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <div className={styles.chips}>
              {meta.techChips.map((c) => (
                <span key={c} className={styles.chip}>
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
