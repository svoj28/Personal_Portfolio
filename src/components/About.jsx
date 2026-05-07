import { motion } from "framer-motion";
import { MapPin, Mail, FileText } from "lucide-react";
import { personal } from "../data/portfolio";
import styles from "./About.module.css";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function About() {
  return (
    <section className={styles.section} id="about">
      <div className={styles.inner}>
        {/* Section label */}
        <motion.div className={styles.label} {...fadeUp()}>
          <span className={styles.labelNum}>01</span> About
        </motion.div>

        <div className={styles.grid}>
          {/* Avatar column */}
          <motion.div className={styles.avatarCol} {...fadeUp(0.1)}>
            <div className={styles.avatarFrame}>
              <div className={styles.avatar}>
                <span className={styles.avatarEmoji}>🧑‍💻</span>
              </div>
              <div className={styles.cornerTL} />
              <div className={styles.cornerBR} />
            </div>

            {/* Quick info card */}
            <div className={styles.infoCard}>
              {[
                { icon: <MapPin size={14} />, label: personal.location },
                { icon: <Mail size={14} />, label: personal.email },
              ].map(({ icon, label }) => (
                <div key={label} className={styles.infoRow}>
                  <span className={styles.infoIcon}>{icon}</span>
                  <span>{label}</span>
                </div>
              ))}
              <div className={styles.statusRow}>
                <span className={styles.statusDot} />
                <span className={styles.statusText}>Open to Work</span>
              </div>
            </div>
          </motion.div>

          {/* Text column */}
          <motion.div className={styles.textCol} {...fadeUp(0.15)}>
            <h2 className={styles.heading}>
              The human<br />
              <em>behind the screen</em>
            </h2>

            <p className={styles.para}>{personal.bio}</p>

            <p className={styles.para}>
              When I'm not pushing pixels or writing code, I'm sketching character concepts, playing indie games for research (not procrastination — I promise), or tinkering with game mechanics in Godot. I believe the best work happens at the edges between disciplines.
            </p>

            {/* Info table */}
            <dl className={styles.table}>
              {[
                ["Education", "BS Computer Science"],
                ["Focus", "Front-End · Digital Art · Game Dev"],
                ["Languages", "English, Filipino"],
                ["Experience", "Freelance / Game Jams / Commissions"],
              ].map(([key, val]) => (
                <div key={key} className={styles.tableRow}>
                  <dt>{key}</dt>
                  <dd>{val}</dd>
                </div>
              ))}
            </dl>

            <a href={personal.resumeUrl} className={styles.resumeBtn} target="_blank" rel="noreferrer">
              <FileText size={15} />
              Download Resume
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
