import { motion } from "framer-motion";
import { ArrowDown, Mail } from "lucide-react";
import { personal } from "../data/portfolio";
import styles from "./Hero.module.css";

const ROLES = ["React JS Front-End Developer", "Digital Artist", "Game Developer"];

const TECH = [
  "React","TypeScript","Godot","Figma",
  "Clip Studio Paint","GDScript","Vite",
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className={styles.hero} id="hero">
      {/* Background grid */}
      <div className={styles.grid} aria-hidden />

      {/* Noise texture overlay */}
      <div className={styles.noise} aria-hidden />

      {/* Accent blobs */}
      <div className={`${styles.blob} ${styles.blob1}`} aria-hidden />
      <div className={`${styles.blob} ${styles.blob2}`} aria-hidden />

      <div className={styles.inner}>
        <motion.div
          className={styles.content}
          variants={container}
          initial="hidden"
          animate="show"
        >
          {/* Status badge */}
          <motion.div className={styles.badge} variants={item}>
            <span className={styles.dot} />
            Available for opportunities
          </motion.div>

          {/* Headline */}
          <motion.h1 className={styles.headline} variants={item}>
            <span className={styles.greeting}>Hello, I'm</span>
            <span className={styles.name}>{personal.name}</span>
            <span className={styles.tagline}>
              {personal.tagline.split("\n").map((line, i) => (
                <span key={i}>
                  {i === 0 ? line : <><br /><em>{line}</em></>}
                </span>
              ))}
            </span>
          </motion.h1>

          {/* Role pills */}
          <motion.div className={styles.roles} variants={item}>
            {ROLES.map((role, i) => (
              <span key={role} className={`${styles.role} ${styles[`role${i}`]}`}>
                {role}
              </span>
            ))}
          </motion.div>

          {/* Bio */}
          <motion.p className={styles.bio} variants={item}>
            {personal.bio}
          </motion.p>

          {/* CTAs */}
          <motion.div className={styles.ctas} variants={item}>
            <button
              className={styles.btnPrimary}
              onClick={() => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" })}
            >
              View My Work
            </button>
            <a href={`mailto:${personal.email}`} className={styles.btnOutline}>
              <Mail size={15} />
              Get In Touch
            </a>
          </motion.div>

          {/* Tech ticker */}
          <motion.div className={styles.tickerWrap} variants={item} aria-hidden>
            <div className={styles.ticker}>
              {[...TECH, ...TECH].map((t, i) => (
                <span key={i} className={styles.tickerItem}>
                  {t} <span className={styles.tickerDot}>·</span>
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Stats sidebar */}
        <motion.aside
          className={styles.stats}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {[
            { num: "12+", label: "Projects shipped", color: "var(--red)" },
            { num: "3", label: "Disciplines", color: "var(--amber)" },
            { num: "30+", label: "Art commissions", color: "var(--teal)" },
            { num: "3", label: "Games published", color: "var(--violet)" },
          ].map(({ num, label, color }) => (
            <div key={label} className={styles.statCard}>
              <span className={styles.statNum} style={{ color }}>{num}</span>
              <span className={styles.statLabel}>{label}</span>
            </div>
          ))}
        </motion.aside>
      </div>

      {/* Scroll cue */}
      <motion.button
        className={styles.scrollCue}
        onClick={scrollToAbout}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        aria-label="Scroll to about"
      >
        <ArrowDown size={16} />
      </motion.button>
    </section>
  );
}
