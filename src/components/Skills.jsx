import { motion } from "framer-motion";
import { skills } from "../data/portfolio";
import styles from "./Skills.module.css";

const COLOR_MAP = {
  red: { text: "var(--red)", bg: "rgba(230,57,70,0.08)", border: "rgba(230,57,70,0.2)" },
  amber: { text: "var(--amber)", bg: "rgba(244,162,97,0.08)", border: "rgba(244,162,97,0.2)" },
  teal: { text: "var(--teal)", bg: "rgba(46,196,182,0.08)", border: "rgba(46,196,182,0.2)" },
};

export default function Skills() {
  return (
    <section className={styles.section} id="skills">
      <div className={styles.inner}>
        <motion.div
          className={styles.label}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className={styles.labelNum}>02</span> Skills
        </motion.div>

        <motion.h2
          className={styles.heading}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.05 }}
        >
          What I bring<br />
          <em>to the table</em>
        </motion.h2>

        <div className={styles.grid}>
          {skills.map((skill, i) => {
            const c = COLOR_MAP[skill.color];
            return (
              <motion.div
                key={skill.id}
                className={styles.card}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <div
                  className={styles.icon}
                  style={{ background: c.bg, border: `1px solid ${c.border}` }}
                >
                  <span className={styles.iconEmoji}>{skill.icon}</span>
                </div>

                <div className={styles.cardBody}>
                  <h3 className={styles.cardTitle} style={{ color: c.text }}>
                    {skill.title}
                  </h3>
                  <p className={styles.cardDesc}>{skill.description}</p>
                  <div className={styles.tags}>
                    {skill.tags.map((tag) => (
                      <span key={tag} className={styles.tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
