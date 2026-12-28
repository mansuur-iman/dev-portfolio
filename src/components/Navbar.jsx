import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import styles from "./Navbar.module.css";

const NAV_ITEMS = [
  { label: "Projects", href: "/#projects", sectionId: "projects" },
  { label: "Skills", href: "/#skills", sectionId: "skills" },
  { label: "Background", href: "/#background", sectionId: "background" },
  { label: "Contact", href: "/#contact", sectionId: "contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionClick = (e, item) => {
    setMenuOpen(false);
    e.preventDefault();
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const el = document.getElementById(item.sectionId);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 60);
      return;
    }

    const el = document.getElementById(item.sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link
          to="/"
          className={styles.brand}
          onClick={() => {
            setMenuOpen(false);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <span className={styles.brandMark}>M</span>
          <span className={styles.brandName}>Mansur Iman</span>
        </Link>

        <nav aria-label="Primary navigation" className={styles.navDesktop}>
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleSectionClick(e, item)}
              className={styles.navLink}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className={styles.actions}>
          <a
            href="https://github.com/mansuur-iman"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.btnSecondary}
          >
            <span>GitHub</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <a
            href="/#contact"
            onClick={(e) => handleSectionClick(e, { sectionId: "contact" })}
            className={styles.btnPrimary}
          >
            Contact
          </a>
          <button
            type="button"
            className={styles.menuButton}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav aria-label="Mobile navigation" className={styles.navMobile}>
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={styles.mobileLink}
              onClick={(e) => handleSectionClick(e, item)}
            >
              {item.label}
            </a>
          ))}
          <div className={styles.mobileActions}>
            <a
              href="https://github.com/mansuur-iman"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.btnSecondary}
            >
              <span>GitHub</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a
              href="/#contact"
              onClick={(e) => handleSectionClick(e, { sectionId: "contact" })}
              className={styles.btnPrimary}
            >
              Contact
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
