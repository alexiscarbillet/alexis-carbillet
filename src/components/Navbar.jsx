import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSun, faMoon } from "@fortawesome/free-solid-svg-icons";
import { homelabCategories } from "../homelabData";

function ThemeSwitcher() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "dark";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <div className="navbar-item">
      <button
        type="button"
        onClick={toggleTheme}
        className="button is-small is-rounded"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.4rem",
          cursor: "pointer",
          fontWeight: 600,
          backgroundColor: "rgba(0, 0, 0, 0.12)",
          color: "#1a1a1a",
          border: "1px solid rgba(0, 0, 0, 0.25)",
          padding: "0.25rem 0.75rem"
        }}
        title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
        aria-label="Toggle light/dark theme"
      >
        <FontAwesomeIcon icon={theme === "dark" ? faSun : faMoon} />
        <span>{theme === "dark" ? "Light" : "Dark"}</span>
      </button>
    </div>
  );
}

function LangSwitcher() {
  const { i18n, t } = useTranslation();
  const changeLanguage = (lng) => i18n.changeLanguage(lng);

  return (
    <div className="navbar-item has-dropdown is-hoverable">
      <a className="navbar-link" role="button">{t("nav.language")}</a>
      <div className="navbar-dropdown is-right">
        <a className="navbar-item" role="button" onClick={() => changeLanguage("en")}>EN</a>
        <a className="navbar-item" role="button" onClick={() => changeLanguage("fr")}>FR</a>
        <a className="navbar-item" role="button" onClick={() => changeLanguage("es")}>ES</a>
        <a className="navbar-item" role="button" onClick={() => changeLanguage("it")}>IT</a>
        <a className="navbar-item" role="button" onClick={() => changeLanguage("ru")}>RU</a>
      </div>
    </div>
  );
}

export default function Navbar() {
  const { t } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar is-fixed-top is-primary">
      <div className="navbar-brand">
        <Link className="navbar-item" to="/" onClick={closeMenu}>
          <strong>{t("nav.home")}</strong>
        </Link>
        <a
          role="button"
          className={`navbar-burger ${isMenuOpen ? "is-active" : ""}`}
          aria-label="toggle navigation menu"
          aria-expanded={isMenuOpen}
          onClick={toggleMenu}
        >
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
        </a>
      </div>

      <div className={`navbar-menu ${isMenuOpen ? "is-active" : ""}`}>
        <div className="navbar-start">

          <Link className="navbar-item" to="/resume" onClick={closeMenu}>
            <strong>{t("nav.resume")}</strong>
          </Link>

          <Link className="navbar-item" to="/consulting" onClick={closeMenu}>
            <strong>{t("nav.consulting")}</strong>
          </Link>

          <div className="navbar-item has-dropdown is-hoverable">
            <Link className="navbar-link" to="/teaching" onClick={closeMenu}>{t("nav.teaching")}</Link>
            <div className="navbar-dropdown">
              <div className="navbar-item has-dropdown is-hoverable">
                <Link className="navbar-link" to="/teaching/killercoda" onClick={closeMenu}>{t("nav.killercoda")}</Link>
                <div className="navbar-dropdown navbar-nested-dropdown">
                  <Link className="navbar-item" to="/training/cka" onClick={closeMenu}>CKA</Link>
                  <Link className="navbar-item" to="/training/linux" onClick={closeMenu}>Linux</Link>
                </div>
              </div>
              <div className="navbar-item has-dropdown is-hoverable">
                <Link className="navbar-link" to="/teaching/podcasts" onClick={closeMenu}>{t("nav.podcasts")}</Link>
                <div className="navbar-dropdown navbar-nested-dropdown">
                  <Link className="navbar-item" to="/ai-podcasts" onClick={closeMenu}>{t("nav.podcasts.ai")}</Link>
                  <Link className="navbar-item" to="/cloud-podcasts" onClick={closeMenu}>{t("nav.podcasts.cloud")}</Link>
                </div>
              </div>
            </div>
          </div>

          <div className="navbar-item has-dropdown is-hoverable">
            <Link className="navbar-link" to="/projects" onClick={closeMenu}>{t("nav.projects")}</Link>
            <div className="navbar-dropdown">
              <div className="navbar-item has-dropdown is-hoverable">
                <Link className="navbar-link" to="/projects/ai" onClick={closeMenu}>{t("aiProjects.header")}</Link>
                <div className="navbar-dropdown navbar-nested-dropdown">
                  <Link className="navbar-item" to="/projects/ai-newsletter" onClick={closeMenu}>AI Newsletter</Link>
                  <Link className="navbar-item" to="/projects/invest-tools" onClick={closeMenu}>Invest Tools</Link>
                </div>
              </div>
              <div className="navbar-item has-dropdown is-hoverable">
                <Link className="navbar-link" to="/projects/homelab" onClick={closeMenu}>{t("homelab.header")}</Link>
                <div className="navbar-dropdown navbar-nested-dropdown">
                  {homelabCategories.map((cat) => (
                    <Link key={cat.key} className="navbar-item" to={`/projects/homelab/${cat.key}`} onClick={closeMenu}>
                      {t(`homelab.categories.${cat.key}.title`)}
                    </Link>
                  ))}
                </div>
              </div>
              <div className="navbar-item has-dropdown is-hoverable">
                <Link className="navbar-link" to="/projects/archive" onClick={closeMenu}>{t("archive.header")}</Link>
                <div className="navbar-dropdown navbar-nested-dropdown">
                  <div className="navbar-item has-dropdown is-hoverable">
                    <Link className="navbar-link" to="/websites" onClick={closeMenu}>{t("archive.websites.title")}</Link>
                    <div className="navbar-dropdown navbar-nested-dropdown">
                      <Link className="navbar-item" to="/websites" onClick={closeMenu}>{t("websites.blog.title")}</Link>
                      <Link className="navbar-item" to="/websites" onClick={closeMenu}>{t("websites.cats.title")}</Link>
                      <Link className="navbar-item" to="/websites" onClick={closeMenu}>{t("websites.coding.title")}</Link>
                      <Link className="navbar-item" to="/websites" onClick={closeMenu}>{t("websites.electricity.title")}</Link>
                      <Link className="navbar-item" to="/websites" onClick={closeMenu}>{t("websites.hardware.title")}</Link>
                    </div>
                  </div>
                  <div className="navbar-item has-dropdown is-hoverable">
                    <Link className="navbar-link" to="/projects/devops" onClick={closeMenu}>{t("archive.devops.title")}</Link>
                    <div className="navbar-dropdown navbar-nested-dropdown">
                      <Link className="navbar-item" to="/projects/docker" onClick={closeMenu}>Docker</Link>
                      <Link className="navbar-item" to="/projects/helm" onClick={closeMenu}>Helm</Link>
                      <Link className="navbar-item" to="/projects/firefox" onClick={closeMenu}>Firefox</Link>
                      <Link className="navbar-item" to="/projects/vscode" onClick={closeMenu}>VSCode</Link>
                      <Link className="navbar-item" to="/projects/scripts" onClick={closeMenu}>Scripts</Link>
                    </div>
                  </div>
                  <Link className="navbar-item" to="/projects/android" onClick={closeMenu}>{t("archive.android.title")}</Link>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Theme & Language Switcher on the right */}
        <div className="navbar-end" style={{ alignItems: "center" }}>
          <ThemeSwitcher />
          <LangSwitcher />
        </div>
      </div>
    </nav>
  );
}
