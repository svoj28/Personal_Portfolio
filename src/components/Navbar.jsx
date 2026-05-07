import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { personal } from "../data/portfolio";
import { useScrollSpy } from "../hooks/useScrollSpy";
import styles from "./Navbar.module.css";

const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const SECTION_IDS = ["hero", "about", "skills", "work", "experience", "contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useScrollSpy(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.header
        className={`${styles.nav} ${scrolled ? styles.scrolled : ""}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className={styles.inner}>
          {/* Logo */}
          <a href="#hero" className={styles.logo} onClick={() => handleNav("#hero")}>
            <span className={styles.logoBracket}>[</span>
            AJS
            <span className={styles.logoBracket}>]</span>
          </a>

          {/* Desktop nav */}
          <nav className={styles.links}>
            {NAV_ITEMS.map(({ label, href }) => {
              const id = href.replace("#", "");
              return (
                <button
                  key={label}
                  className={`${styles.link} ${active === id ? styles.linkActive : ""}`}
                  onClick={() => handleNav(href)}
                >
                  {label}
                </button>
              );
            })}
          </nav>

          <div className={styles.right}>
            <a href={personal.resumeUrl} target="_blank" rel="noreferrer" className={styles.resumeBtn}>
              Resume ↗
            </a>
            <button className={styles.menuBtn} onClick={() => setMenuOpen((v) => !v)} aria-label="Toggle menu">
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className={styles.mobileMenu}
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2 }}
          >
            {NAV_ITEMS.map(({ label, href }) => (
              <button key={label} className={styles.mobileLink} onClick={() => handleNav(href)}>
                {label}
              </button>
            ))}
            <a href={personal.resumeUrl} className={styles.mobileResume} target="_blank" rel="noreferrer">
              Download Resume ↗
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
