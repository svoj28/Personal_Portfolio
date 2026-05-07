import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, GitBranch } from "lucide-react";
import { projects } from "../data/portfolio";
import styles from "./Work.module.css";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "frontend", label: "Front-End" },
  { key: "game", label: "Game Dev" },
  { key: "art", label: "Digital Art" },
];

const TYPE_COLORS = {
  frontend: { text: "var(--blue)", bg: "rgba(59,130,246,0.1)", border: "rgba(59,130,246,0.22)" },
  game: { text: "var(--teal)", bg: "rgba(46,196,182,0.08)", border: "rgba(46,196,182,0.2)" },
  art: { text: "var(--amber)", bg: "rgba(244,162,97,0.08)", border: "rgba(244,162,97,0.2)" },
};

const BG_MAP = {
  frontend: "linear-gradient(135deg,#0d1326 0%,#112250 100%)",
  game: "linear-gradient(135deg,#091a14 0%,#0a2e1f 100%)",
  art: "linear-gradient(135deg,#1a100a 0%,#2c1500 100%)",
};

export default function Work() {
  const [active, setActive] = useState("all");

  const filtered = active === "all" ? projects : projects.filter((p) => p.type === active);

  return (
    <section className={styles.section} id="work">
      <div className={styles.inner}>
        <motion.div
          className={styles.label}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className={styles.labelNum}>03</span> Work
        </motion.div>

        <div className={styles.topRow}>
          <motion.h2
            className={styles.heading}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.05 }}
          >
            Projects I'm<br />
            <em>proud of</em>
          </motion.h2>

          {/* Filter tabs */}
          <motion.div
            className={styles.filters}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
          >
            {FILTERS.map(({ key, label }) => (
              <button
                key={key}
                className={`${styles.filter} ${active === key ? styles.filterActive : ""}`}
                onClick={() => setActive(key)}
              >
                {label}
              </button>
            ))}
          </motion.div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            className={styles.grid}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {filtered.map((project, i) => {
              const c = TYPE_COLORS[project.type];
              return (
                <motion.article
                  key={project.id}
                  className={styles.card}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* Thumb */}
                  <div
                    className={styles.thumb}
                    style={{ background: BG_MAP[project.type] }}
                  >
                    <span className={styles.thumbEmoji}>{project.emoji}</span>
                    <span
                      className={styles.typeBadge}
                      style={{ color: c.text, background: c.bg, border: `1px solid ${c.border}` }}
                    >
                      {project.typeLabel}
                    </span>
                    {project.featured && (
                      <span className={styles.featuredBadge}>Featured</span>
                    )}
                  </div>

                  {/* Body */}
                  <div className={styles.body}>
                    <div>
                      <h3 className={styles.title}>{project.title}</h3>
                      <p className={styles.subtitle}>{project.subtitle}</p>
                    </div>
                    <p className={styles.desc}>{project.description}</p>

                    <div className={styles.stack}>
                      {project.tags.map((tag) => (
                        <span key={tag} className={styles.tag}>{tag}</span>
                      ))}
                    </div>

                    <div className={styles.links}>
                      <a href={project.liveUrl} className={styles.linkLive} target="_blank" rel="noreferrer">
                        <ExternalLink size={13} />
                        {project.type === "art" ? "View" : project.type === "game" ? "Play" : "Live Demo"}
                      </a>
                      {project.codeUrl && (
                        <a href={project.codeUrl} className={styles.linkCode} target="_blank" rel="noreferrer">
                          <GitBranch size={13} />
                          Code
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
