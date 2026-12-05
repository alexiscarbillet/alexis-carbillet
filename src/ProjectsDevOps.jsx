import React from "react";
import { Link } from "react-router-dom";
import Navbar from './components/Navbar';
import SEO from './components/SEO';
import { useTranslation } from 'react-i18next';

export default function ProjectsDevOps() {
  const { t } = useTranslation();

  const items = [
    { key: 'docker', title: t('projects.dockerContainers'), description: t('overviews.projects.docker'), url: '/projects/docker' },
    { key: 'helm', title: t('projects.helmCharts'), description: t('overviews.projects.helm'), url: '/projects/helm' },
    { key: 'firefox', title: t('projects.firefoxPlugins'), description: t('overviews.projects.firefox'), url: '/projects/firefox' },
    { key: 'vscode', title: t('projects.vscodeExtensions'), description: t('overviews.projects.vscode'), url: '/projects/vscode' },
    { key: 'scripts', title: t('projects.scripts'), description: t('overviews.projects.scripts'), url: '/projects/scripts' },
  ];

  return (
    <>
      <SEO
        title="DevOps"
        description="Archived DevOps projects: Docker images, Helm charts, Firefox extensions, VSCode extensions and scripts."
        url="https://alexis-carbillet.com/projects/devops"
      />
      <Navbar />
      <section className="section" style={{ marginTop: '50px' }}>
        <div className="container" style={{ padding: '2rem' }}>
          <nav className="breadcrumb" aria-label="breadcrumbs">
            <ul>
              <li><Link to="/projects">{t("nav.projects")}</Link></li>
              <li><Link to="/projects/archive">{t("archive.header")}</Link></li>
              <li className="is-active"><a aria-current="page">{t("archive.devops.title")}</a></li>
            </ul>
          </nav>
          <h3 className="title is-3">{t("archive.devops.title")}</h3>
          <p className="subtitle is-6">{t("archive.devops.description")}</p>
          <div className="columns is-multiline">
            {items.map((item) => (
              <div className="column is-one-third" key={item.key}>
                <div className="card" style={{ height: '100%' }}>
                  <div className="card-content">
                    <p className="title is-4">{item.title}</p>
                    <p className="subtitle is-6">{item.description}</p>
                    <Link className="button is-primary" to={item.url}>{t("buttons.details")}</Link>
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
