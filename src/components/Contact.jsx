import { motion } from "framer-motion";
import { Mail, GitBranch, Link, Gamepad2, Palette } from "lucide-react";
import { personal } from "../data/portfolio";
import styles from "./Contact.module.css";

const LINKS = [
  { icon: <Mail size={18} />, label: "Email", href: `mailto:${personal.email}`, value: personal.email, primary: true },
  { icon: <Link size={18} />, label: "LinkedIn", href: personal.links.linkedin, value: "linkedin.com/in/alexrivera" },
  { icon: <GitBranch size={18} />, label: "GitHub", href: personal.links.github, value: "github.com/alexrivera" },
  { icon: <Palette size={18} />, label: "Dribbble", href: personal.links.dribbble, value: "dribbble.com/alexrivera" },
  { icon: <Gamepad2 size={18} />, label: "Itch.io", href: personal.links.itchio, value: "alexrivera.itch.io" },
];

export default function Contact() {
  return (
    <section className={styles.section} id="contact">
      <div className={styles.inner}>
        <motion.div
          className={styles.label}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className={styles.labelNum}>05</span> Contact
        </motion.div>

        <div className={styles.grid}>
          {/* Left — message */}
          <motion.div
            className={styles.left}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className={styles.heading}>
              Let's build something<br />
              <em>together</em>
            </h2>
            <p className={styles.body}>
              I'm currently open to junior opportunities in front-end development, UI/UX design, or game studios. Whether you have a project in mind, want to collaborate, or just want to talk about games and code — I'd love to hear from you.
            </p>
            <p className={styles.body}>
              Response time is usually within 24 hours. I'm available for remote work and open to relocation.
            </p>
            <a href={`mailto:${personal.email}`} className={styles.emailBtn}>
              <Mail size={16} /> Say Hello
            </a>
          </motion.div>

          {/* Right — link cards */}
          <motion.div
            className={styles.right}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {LINKS.map(({ icon, label, href, value, primary }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel="noreferrer"
                className={`${styles.linkCard} ${primary ? styles.linkCardPrimary : ""}`}
              >
                <span className={styles.linkIcon}>{icon}</span>
                <span className={styles.linkText}>
                  <span className={styles.linkLabel}>{label}</span>
                  <span className={styles.linkValue}>{value}</span>
                </span>
                <span className={styles.linkArrow}>↗</span>
              </a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
