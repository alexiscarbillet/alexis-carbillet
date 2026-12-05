import React from "react";
import { Link } from "react-router-dom";
import Navbar from './components/Navbar';
import SEO from './components/SEO';
import { useTranslation } from 'react-i18next';

export default function ProjectsArchive() {
  const { t } = useTranslation();

  const sections = [
    { key: 'websites', url: '/websites' },
    { key: 'devops', url: '/projects/devops' },
    { key: 'android', url: '/projects/android' },
  ];

  return (
    <>
      <SEO
        title="Archive"
        description="Archived projects: websites, DevOps tooling and Android apps."
        url="https://alexis-carbillet.com/projects/archive"
      />
      <Navbar />
      <section className="section" style={{ marginTop: '50px' }}>
        <div className="container" style={{ padding: '2rem' }}>
          <h3 className="title is-3">{t("archive.header")}</h3>
          <p className="subtitle is-6">{t("archive.description")}</p>
          <div className="columns is-multiline">
            {sections.map((s) => (
              <div className="column is-one-third" key={s.key}>
                <div className="card" style={{ height: '100%' }}>
                  <div className="card-content">
                    <p className="title is-4">
                      {t(`archive.${s.key}.title`)}
                      <span className="tag is-warning is-light" style={{ marginLeft: '10px', verticalAlign: 'middle' }}>
                        {t("badges.archived")}
                      </span>
                    </p>
                    <p className="subtitle is-6">{t(`archive.${s.key}.description`)}</p>
                    <Link className="button is-primary" to={s.url}>{t("buttons.details")}</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
