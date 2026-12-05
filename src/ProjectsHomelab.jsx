import React from "react";
import { Link } from "react-router-dom";
import Navbar from './components/Navbar';
import SEO from './components/SEO';
import { useTranslation } from 'react-i18next';
import { homelabCategories } from './homelabData';

export default function ProjectsHomelab() {
  const { t } = useTranslation();

  return (
    <>
      <SEO
        title="Homelab"
        description="My homelab: Raspberry Pi cluster, networking, virtualization, observability, security, storage, automation and self-hosted services."
        url="https://alexis-carbillet.com/projects/homelab"
      />
      <Navbar />
      <section className="section" style={{ marginTop: '50px' }}>
        <div className="container" style={{ padding: '2rem' }}>
          <h3 className="title is-3">{t("homelab.header")}</h3>
          <p className="subtitle is-6">{t("homelab.description")}</p>
          <div className="columns is-multiline">
            {homelabCategories.map((cat) => (
              <div className="column is-one-third" key={cat.key}>
                <div className="card" style={{ height: '100%' }}>
                  <div className="card-content">
                    <p className="title is-4">{t(`homelab.categories.${cat.key}.title`)}</p>
                    <p className="subtitle is-6">{t(`homelab.categories.${cat.key}.summary`)}</p>
                    <div className="tags">
                      {cat.techs.map((tech) => (
                        <span className="tag is-info is-light" key={tech}>{tech}</span>
                      ))}
                    </div>
                    <Link className="button is-primary" to={`/projects/homelab/${cat.key}`}>
                      {t("buttons.details")}
                    </Link>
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
