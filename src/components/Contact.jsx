import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { meta } from "../data/portfolio";
import { useScrollReveal } from "../hooks/useScrollReveal";
import styles from "./Contact.module.css";

// ← Put your IDs here
const SERVICE_ID  = "service_xxxxxxx";
const TEMPLATE_ID = "template_xxxxxxx";
const PUBLIC_KEY  = "your_public_key";

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const formRef = useRef(null);
  const ref = useScrollReveal();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, {
        publicKey: PUBLIC_KEY,
      });
      setStatus("sent");
      formRef.current.reset();
      setTimeout(() => setStatus("idle"), 4000);
    } catch (err) {
      console.error("EmailJS error:", err);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  const btnLabel = {
    idle:    "Send message",
    sending: "Sending…",
    sent:    "Message sent ✓",
    error:   "Failed — try again",
  }[status];

  return (
    <section id="contact" className={styles.section}>
      <div className={styles.inner}>
        <p className={styles.label}>05 — Contact</p>
        <div ref={ref} className={`${styles.wrap} reveal`}>
          <div className={styles.left}>
            <h2>Let's build something together.</h2>
            <p>Have a project in mind or just want to say hello? My inbox is always open.</p>
            <div className={styles.contactLinks}>
              <a href={`mailto:${meta.email}`} className={styles.contactLink}>
                <span className={styles.icon}>@</span>{meta.email}
              </a>
              <a href={`https://${meta.linkedin}`} className={styles.contactLink} target="_blank" rel="noreferrer">
                <span className={styles.icon}>in</span>{meta.linkedin}
              </a>
              <a href={`https://${meta.github}`} className={styles.contactLink} target="_blank" rel="noreferrer">
                <span className={styles.icon}>gh</span>{meta.github}
              </a>
            </div>
          </div>

          <form ref={formRef} onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.group}>
              <label htmlFor="name">Name</label>
              {/* name attr must match the template variable: {{from_name}} */}
              <input type="text" id="name" name="from_name" placeholder="Your name" required />
            </div>
            <div className={styles.group}>
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="from_email" placeholder="your@email.com" required />
            </div>
            <div className={styles.group}>
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" placeholder="Tell me about your project…" required />
            </div>
            <button
              type="submit"
              disabled={status === "sending"}
              className={`${styles.submit} ${styles[status]}`}
            >
              {btnLabel}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}