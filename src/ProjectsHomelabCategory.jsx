import React from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import Navbar from './components/Navbar';
import SEO from './components/SEO';
import { useTranslation } from 'react-i18next';
import { homelabCategories } from './homelabData';

export default function ProjectsHomelabCategory() {
  const { t } = useTranslation();
  const { category } = useParams();
  const cat = homelabCategories.find((c) => c.key === category);

  if (!cat) return <Navigate to="/projects/homelab" replace />;

  const title = t(`homelab.categories.${cat.key}.title`);

  return (
    <>
      <SEO
        title={`Homelab - ${title}`}
        description={t(`homelab.categories.${cat.key}.summary`)}
        url={`https://alexis-carbillet.com/projects/homelab/${cat.key}`}
      />
      <Navbar />
      <section className="section" style={{ marginTop: '50px' }}>
        <div className="container" style={{ padding: '2rem' }}>
          <nav className="breadcrumb" aria-label="breadcrumbs">
            <ul>
              <li><Link to="/projects">{t("nav.projects")}</Link></li>
              <li><Link to="/projects/homelab">{t("homelab.header")}</Link></li>
              <li className="is-active"><a aria-current="page">{title}</a></li>
            </ul>
          </nav>
          <h3 className="title is-3">
            {title}
            <span className="tag is-success is-light" style={{ marginLeft: '10px', verticalAlign: 'middle' }}>
              {t("badges.completed")}
            </span>
          </h3>
          <div className="content" style={{ maxWidth: '800px' }}>
            <p>{t(`homelab.categories.${cat.key}.text`)}</p>
          </div>
          <div className="tags">
            {cat.techs.map((tech) => (
              <span className="tag is-info is-light" key={tech}>{tech}</span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
